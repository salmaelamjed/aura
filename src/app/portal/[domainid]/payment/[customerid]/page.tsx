import { onDomainCustomerResponses } from '@/actions/appointment';
import {  onGetDomainProdutsAndConnectedAccountId } from '@/actions/payment';
import PortalForm from '@/components/portal/portal-form';
import React from 'react'

type Props={
    params: {domainid: string ; customerid: string }
}
const CustomerPaymentPage = async ({ params }: Props) => {
  const customerData = await onDomainCustomerResponses(params.customerid);
  const domainData = await onGetDomainProdutsAndConnectedAccountId(params.domainid);

  if (!customerData) {
    return <div>Customer not found</div>;
  }

  const questions = customerData.questions ?? [];
  const products = domainData?.products ?? []
       const amount = domainData.amount ?? 0;
    const stripeId = domainData.stripeId;

    console.log("🔍 DEBUG - Page Data:", {
        products,
        amount,
        stripeId,
        productsCount: products.length
    });

  return (
    <PortalForm
      products={products}
      email={customerData.email!}
      domainid={params.domainid}
      customerId={params.customerid}
      questions={questions} 
      type='Payment'
      amount={amount} 
      stripeId={stripeId || undefined} 
    />
  );
}

export default CustomerPaymentPage
