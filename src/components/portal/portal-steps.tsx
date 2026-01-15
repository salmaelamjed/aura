import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import QuestionsForm from './questions'
import BookAppointmentDate from './booking-date'
import { CheckCircle2 } from "lucide-react";
import PaymentCheckout from './product-checkout';
type Props={
    questions :{
        id : string 
        question : string 
        answered: string | null 
    }[]
    type: 'Appointment' | 'Payment'
    register: UseFormRegister<FieldValues>
    error: FieldErrors<FieldValues>
    onNext(): void
    step: number
    date : Date | undefined
    onBooking : React.Dispatch<React.SetStateAction<Date | undefined>>
    onBack():void
    onSlot(slot : string ): void
    slot?: string 
    loading : boolean
    bookings?:
    |{
        date : Date
        slot : string 

    }[]
    |undefined
    products?: 
    |{
        name: string 
        image : string 
        price : number 
    }[]
    |undefined
    amount?: number
    stripeId?: string  
}
const PortalSteps = ({
    questions,
    type,
    register,
    error,
    onNext,
    step,
    onBooking,
    date,
    onBack,
    onSlot,
    loading,
    slot,
    products,
    bookings,
    amount,
    stripeId
}:Props) => {

   if (step == 1) {
        return (
            <QuestionsForm
                register={register}
                error={error}
                onNext={onNext}
                questions={questions}
            />
        )
    }

    if(step == 2 && type == 'Appointment'){
       return (
        <BookAppointmentDate 
        date={date}
        bookings={bookings}
        currentSlot={slot}
        register={register}
        onBack={onBack}
        onBooking={onBooking}
        onSlot={onSlot}
        loading={loading}
        />
       )
    }

    if ( step== 2 && type=='Payment'){
        return (
            <PaymentCheckout
            products={products}
            stripeId={stripeId}
            onBack={onBack}
            onNext={onNext}
            amount={Number(amount ?? 0)}
            />

        )
    }
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-success-light via-background to-background">
      <div className="w-full">
        <div className="text-center space-y-8">
          {/* Icon */}
          <div className="flex justify-center animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-violet-400 rounded-full blur-2xl animate-pulse" />
              <div className="relative bg-violet-100 p-6 rounded-full border-2 ">
                <CheckCircle2 className="w-16 h-16 text-violet-400" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-foreground via-foreground to-violet-400 bg-clip-text text-transparent">
                Thank You
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium">
              Thank you for taking the time to fill in this form. 
              We look forward to speaking to you soon.
            </p>
          </div>

          {/* Decorative Elements */}
          <div 
            className="flex justify-center gap-2 pt-4 animate-fade-in-up" 
            style={{ animationDelay: "0.4s", animationFillMode: "both" }}
          >
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" style={{ animationDelay: "0s" }} />
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortalSteps
