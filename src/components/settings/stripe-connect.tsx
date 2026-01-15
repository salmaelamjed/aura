'use client'
import React from 'react'
import { Button } from '../ui/button'
import { Loader } from '../loader'
import { useStripe } from '@/hooks/billing/use-billing'

type Props={
    connected: boolean
}
const StripeConnect = ({connected}:Props) => {

    const {onStripeConnect , onStripeAccountPending}=useStripe()
  return (
    <Button
    className='bg-purple hover:bg-purple-600'
    disabled={connected}
    onClick={onStripeConnect}
    >
        <Loader loading={onStripeAccountPending}>
            {connected ? 'Connected' : 'Connect To stripe'}
        </Loader>
    </Button>
  )
}

export default StripeConnect
