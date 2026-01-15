import { 
   onDomainCustomerResponses,
   onGetAllDomainBookings 
} from '@/actions/appointment';
import PortalForm from '@/components/portal/portal-form';

type Props={
    params: {domainid: string ; customerid: string }
}
const CustomerSignUpForm = async ({ params }: Props) => {
  const customerData = await onDomainCustomerResponses(params.customerid);
  const bookings = await onGetAllDomainBookings(params.domainid);

  if (!customerData) {
    return <div>Customer not found</div>;
  }

  const questions = customerData.questions ?? [];
  


  return (
    <PortalForm
      bookings={bookings}
      email={customerData.email!}
      domainid={params.domainid}
      customerId={params.customerid}
      questions={questions} 
      type='Appointment'
    />
  );
}

export default CustomerSignUpForm
