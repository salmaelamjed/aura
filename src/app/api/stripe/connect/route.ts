//aserc/app/api/stripe/connect/route.ts
import { client } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs';
import { NextResponse } from 'next/server';
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
  apiVersion: '2025-12-15.clover',
});

export async function GET(){

    try {
      const user = await currentUser();
      if (!user) return new NextResponse("User not authenticated",{ status: 401 });

      // Create the Stripe Connect account
      const account = await stripe.accounts.create({
        country: "CA",
        type: 'custom',
        business_type: "company",
        capabilities: {
          card_payments: {
            requested: true,
          },
          transfers: {
            requested: true,
          },
        },
        
        tos_acceptance: {
          date: Math.floor(Date.now() / 1000), // Current timestamp
          ip: "172.18.80.19", // Should be the actual user's IP
        },
      });

      if (account) {
        // Update account with business profile
        const approve = await stripe.accounts.update(account.id, {
          business_profile: {
            mcc: "5045", // Computers, Software Stores
            url: "https://bestcookieco.com",
          },
          company: {
            address: {
              city: "Victoria",
              line1: "123 State St",
              postal_code: "V8P 1A1",
              state: "BC",
            },
            tax_id: "000000000", // Use actual tax ID in production
            name: "The Best Cookie Co",
            phone: "8888675309",
          },
        });
        if (approve) {
          // Create first person (representative)
          const person = await stripe.accounts.createPerson(account.id, {
            first_name: "Jenny",
            last_name: "Rosen",
            relationship: {
              representative: true,
              title: "CEO",
            },
          });

          if (person) {
            const approvePerson = await stripe.accounts.updatePerson(
              account.id,
              person.id,
              {
                address: {
                  city: "Victoria",
                  line1: "123 State St",
                  postal_code: "V8P 1A1",
                  state: "BC",
                },
                dob: {
                  day: 10,
                  month: 11,
                  year: 1980,
                },
                ssn_last_4: "0000", // Use actual SSN last 4 in production
                phone: "8888675309",
                email: "jenny@bestcookieco.com",
                relationship: {
                  executive: true,
                },
              }
            );

            if (approvePerson) {
              // Create owner
              const owner = await stripe.accounts.createPerson(account.id, {
                first_name: "Kathleen",
                last_name: "Banks",
                email: "kathleen@bestcookieco.com",
                address: {
                  city: "Victoria",
                  line1: "123 State St",
                  postal_code: "V8P 1A1",
                  state: "BC",
                },
                dob: {
                  day: 10,
                  month: 11,
                  year: 1980,
                },
                phone: "8888675309",
                relationship: {
                  owner: true,
                  percent_ownership: 80,
                },
              });
              if (owner) {
                const complete = await stripe.accounts.update(account.id, {
                  company: {
                    owners_provided: true,
                  },
                });

                if (complete) {
                  // Save Stripe account ID to user in database
                  const saveAccountId = await client.user.update({
                    where: {
                      clerkId: user.id,
                    },
                    data: {
                      stripeId: account.id,
                    },
                  });
                  if(saveAccountId){
                    const accountLink = await stripe.accountLinks.create({
                        account: account.id,
                        refresh_url: 'http://localhost:3000/callback/stripe/refresh',
                        return_url:'http://localhost:3000/callback/stripe/success',
                        type: 'account_onboarding',
                        collection_options:{
                            fields:'eventually_due',
                        }
                    })

                    return NextResponse.json({
                        url:accountLink.url
                    })
                  }
                }
              }
            }
          }
        }
      }
    } catch (error:any) {
  console.error("Erreur détaillée:", {
    message: error.message,
    type: error.type,
    code: error.code,
    param: error.param,
  });}
   return NextResponse.json(
      { error: "Erreur serveur lors de la connexion Stripe", },
      { status: 500 }
   );
}

// Ajoutez cette fonction à votre route ou testez-la séparément
export async function diagnoseStripeAccount() {
  try {
    const user = await currentUser();
    if (!user) return;
    
    // Récupérez l'ID Stripe depuis votre base de données
    const dbUser = await client.user.findUnique({
      where: { clerkId: user.id },
      select: { stripeId: true }
    });
    
    if (!dbUser?.stripeId) {
      console.log('❌ Aucun stripeId trouvé pour cet utilisateur');
      return;
    }
    
    const account = await stripe.accounts.retrieve(dbUser.stripeId);
    
    console.log('=== DIAGNOSTIC STRIPE ACCOUNT ===');
    console.log('Account ID:', account.id);
    console.log('✅ Charges enabled:', account.charges_enabled);
    console.log('✅ Details submitted:', account.details_submitted);
    console.log('✅ Payouts enabled:', account.payouts_enabled);
    console.log('🔍 Requirements disabled_reason:', account.requirements?.disabled_reason);
    console.log('📋 Currently due:', account.requirements?.currently_due);
    console.log('📋 Past due:', account.requirements?.past_due);
    console.log('📋 Eventually due:', account.requirements?.eventually_due);
    console.log('=============================');
    
    return account;
  } catch (error) {
    console.error('Erreur diagnostic:', error);
  }
}