'use client'
import React from 'react'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { Loader } from '../loader'
import { useStripeElements } from '@/hooks/billing/use-billing'
import PaymentForm from './payment-form'


type Props={
    payment: "STANDARD" | "PRO" | "ULTIMATE"
}

const StripeElements = ({payment}:Props) => {
    
    const StripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
    const {stripeSecret, loadForm}=useStripeElements(payment)
  return (
    stripeSecret && 
    StripePromise &&
    (payment == "PRO" || payment == "ULTIMATE") && 
    (<Loader loading={loadForm}>
        <Elements 
        stripe={StripePromise}
        options={{ 
            clientSecret: stripeSecret
         }}
         >
            <PaymentForm plan={payment}/>
         </Elements>
    </Loader>)
  )
}

export default StripeElements
