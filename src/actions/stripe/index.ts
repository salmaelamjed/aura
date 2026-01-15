'use server'
import { client } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs';
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!,{
    typescript: true,
    apiVersion:'2025-12-15.clover' 

})
export const onCreateCustomerPaymentIntentSecret = async (
  amount: number,
  stripeId: string
) => {

  console.log("🔍 DEBUG - Stripe action called with:", {
    amount,
    stripeId,
  });
 
  try {
        
    const paymentIntent = await stripe.paymentIntents.create(
      {
        currency: "usd",
        amount: Math.round(amount * 100),
        automatic_payment_methods: {
          enabled: true,
        },
      },
      {
        stripeAccount: stripeId,
      }
    );

            console.log(
              "🔍 DEBUG - Stripe paymentIntent created:",
              paymentIntent
            );

      if(paymentIntent){
        return{
            secret:paymentIntent.client_secret
        }
      }
  } catch (error) {
    console.log(error);
  }
};

export const onUpdateSubscription =async (plan: "STANDARD" | "PRO" | "ULTIMATE") => {

  try {
      const user =await currentUser()
      if (!user) return

      const update = await client.user.update({
        where:{
          clerkId: user.id,
        },
        data:{
          subscription:{
            update:{
              data:{
                plan,
                credits: plan == "PRO" ? 400 : plan =="ULTIMATE" ? 1000 : 10,
              }
            }
          }
        },
        select:{
          subscription:{
            select:{
              plan: true
            }
          }
        }

      })

      if(update){
        return{
          status : 200, 
          message : "Subscription updated", 
          plan:update.subscription?.plan
        }
      }
  } catch (error) {
    console.log(error)
  }
};


const setPlanAmount = (item: "STANDARD" | "PRO" | "ULTIMATE") => {
  if(item== 'PRO'){
    return 40000
  }

  if(item == 'ULTIMATE'){
    return 100000
  }
  return 0
};
export const onGetStripeClientSecret=async (item :'STANDARD' | 'PRO' | 'ULTIMATE')=>{

  try {
    
    const amount = setPlanAmount(item)
    const paymentIntent = await stripe.paymentIntents.create({
         currency:'usd',
         amount: amount, 
         automatic_payment_methods:{
          enabled: true ,
         }
    })

    if(paymentIntent){
      return {secret: paymentIntent.client_secret}
    }
  } catch (error) {
    console.log(error)
  }

}