'use client'
import { Loader } from '@/components/loader'
import StripeElements from './stripe-elements'
import SubscriptionCard from './subscription-card'
import { Button } from '@/components/ui/button'
import { useSubscriptions } from '@/hooks/billing/use-billing'
import React from 'react'

type Props = {
  plan: 'STANDARD' | 'PRO' | 'ULTIMATE'
}

const SubscriptionForm = ({ plan }: Props) => {
  const { loading, onSetPayment, payment, onUpdateToFreeTier } = useSubscriptions(plan)

  return (
    <Loader loading={loading}>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <SubscriptionCard 
            title="STANDARD"
            description="Perfect if you're just getting started with AuraSales AI"
            price="0"
            onPayment={onSetPayment}
            payment={payment}
            id="STANDARD"
          />

          <SubscriptionCard 
            title="PRO"
            description="For fast-growing teams"
            price="400"
            onPayment={onSetPayment}
            payment={payment}
            id="PRO"
          />
          
          <SubscriptionCard
            title="ULTIMATE"
            description="Full access to all advanced features"
            price="1000"
            onPayment={onSetPayment}
            payment={payment}
            id="ULTIMATE"
          />
        </div>
        
        {payment !== "STANDARD" && payment !== plan && (
          <StripeElements payment={payment}/>
        )}
        
        {/* Si l'utilisateur sélectionne le plan standard et n'est pas déjà dessus */}
        {payment === "STANDARD" && plan !== "STANDARD" && (
          <Button
            onClick={onUpdateToFreeTier}
            className='bg-purple hover:bg-purple/90'
          >
            Switch to Free Plan
          </Button>
        )}
        
        {/* Si l'utilisateur sélectionne son plan actuel */}
        {payment === plan && (
          <div className="text-center p-4 border rounded-lg bg-blue-50">
            <p className="text-blue-700 font-medium">
              You are already on the map {plan}
            </p>
            <p className="text-sm text-blue-600 mt-1">
              Select another plan to change your subscription 
            </p>
          </div>
        )}
        
        {/* Si l'utilisateur sélectionne un plan payant qu'il a déjà */}
        {payment !== "STANDARD" && payment === plan && (
          <div className="text-center p-4 border rounded-lg bg-green-50">
            <p className="text-green-700 font-medium">
              ✓ You already have the plan {plan}
            </p>
          </div>
        )}
      </div>
    </Loader>
  )
}

export default SubscriptionForm