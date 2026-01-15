import { onBookNewAppointment, saveAnswers } from "@/actions/appointment"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

export const usePortal =(
    customerId : string, 
    domainId: string,
    email: string
)=>{
    const {
      register,
      handleSubmit,
      setValue,
      formState: { errors },
      trigger,
      
    } = useForm();

    const [step, setStep]=useState<number>(1)
    const [date , setDate]=useState< Date | undefined>(new Date())
    const [selectedSlot, setSelectedSlot]=useState<string | undefined>('')
    const [loading , setLoading ]=useState<boolean>(false)

    useEffect(() => {
     if (date) {
       setValue("date", date);
     }
    }, [date, setValue]);

    const onNext =()=> setStep((prev)=> prev+1)
    const onPrev =()=>setStep((prev)=>prev-1)


    const onBookAppointment=handleSubmit(async (values)=>{
        try {
            setLoading(true)
              const questions = Object.keys(values)
                .filter((key) => key.startsWith("question"))
                .reduce((obj: any, key) => {
                  const questionId = key.split("question-")[1];
                  obj[questionId] = values[key]; 
                  return obj;
                }, {});

                
                const savedAnswers = await saveAnswers(questions, customerId)

                if (savedAnswers && savedAnswers.status === 200) {
                  const booked = await onBookNewAppointment(
                    domainId,
                    customerId,
                    values.slot,
                    values.date as Date,
                    email
                  );
                    
 
                  if (booked && booked.status == 200) {
                    setLoading(false);
                    toast.success(booked.message);
                    setStep(3);
                  }else {
                    setLoading(false);
                    toast.error(booked?.message || "Error during booking");
                  }



                }
           
           
           
           
          
        } catch (error) {
            console.log(error)
        }
    })
const onSelectedTimeSlot=(slot: string )=>setSelectedSlot(slot)

return {
  step,
  onNext,
  onPrev,
  register,
  errors,
  date,
  setDate,
  onBookAppointment,
  onSelectedTimeSlot,
  selectedSlot,
  loading,
  trigger,
};
}