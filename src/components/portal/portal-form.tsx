'use client'
import { usePortal } from '@/hooks/portal/use-portal'
import PortalSteps from './portal-steps'
import { toast } from 'sonner'

type PortalFormProps={
    questions:{
        id : string 
        question: string 
        answered : string | null
    }[]
    type: 'Appointment' | 'Payment'
    customerId : string 
    domainid : string 
    email : string 
    bookings?: { date: Date; slot: string }[] | undefined;
    products?:
    |{
        name : string 
        image : string 
        price : number
    }[]
    | undefined
    amount?: number
    stripeId?: string 
}
const PortalForm = ({
     questions, 
     type,
     customerId,
     domainid,
     bookings,
     products,
     email,
     amount,
     stripeId
}:PortalFormProps) => {
   
    const {
        step, 
        onNext , 
        onPrev , 
        register,
        errors,
        date,
        setDate,
        onBookAppointment,
        onSelectedTimeSlot,
        selectedSlot,
        loading,
        trigger
    } = usePortal(customerId, domainid, email)

    // useEffect(()=>{
    //   if(questions.every((question)=> question.answered)){
    //     onNext()
    //   }
    // },[])

    const canSubmitAppointment = () => {
        if (type === 'Appointment') {
            const allQuestionsAnswered = questions.every((q) => q.answered);
            const hasDateAndSlot = date && selectedSlot && selectedSlot.trim() !== '';
            return allQuestionsAnswered && hasDateAndSlot;
        } else if (type === 'Payment') {
            return questions.every((q) => q.answered);
        }
        return false;
    }

    return (
        <form
            className='w-full flex flex-col gap-10 justify-center mx-auto py-10 '
            onSubmit={onBookAppointment}
        >
            <PortalSteps
                loading={loading}
                slot={selectedSlot}
                bookings={bookings}
                date={date}
                onBooking={setDate}
                step={step}
                questions={questions}
                error={errors} 
                register={register}
                onNext={async () => {
    if (step === 1) {
        const isValid = await trigger(); 

        if (!isValid) {
            toast.error("Veuillez répondre à toutes les questions avant de continuer");
            return;
        }
    }
    onNext();
}}
                products={products}
                onBack={onPrev}
                amount={amount}
                stripeId={stripeId}
                type={type}                    
                onSlot={onSelectedTimeSlot}
            />

           
        </form>
    )
}

export default PortalForm
