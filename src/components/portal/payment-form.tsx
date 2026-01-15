'use client'
import { Button } from '@/components/ui/button'
import { useCompleteCustomerPayment } from '@/hooks/billing/use-billing'
import { PaymentElement } from '@stripe/react-stripe-js'
import React from 'react'

type Props ={
    onNext() : void
}
const CustomerPaymentForm = ({onNext}:Props) => {
    const {processing , onMakePayment}=useCompleteCustomerPayment(onNext)
  return (
    <div className='flex flex-col'>
        <PaymentElement />
        <Button
        type='submit'
        className='w-full mt-5 bg-purple hover:bg-purple-600'
        onClick={onMakePayment}
        >
            {processing ? 'Proccessing...' : 'Make Payment'}
        </Button>
      
    </div>
  )
}

export default CustomerPaymentForm
