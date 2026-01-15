import { onAddCustomersToEmail, onBulkMailer, onCreateMarketingCampain, onGetAllCustomerResponses, onGetEmailTemplate, onSaveEmailTemplate } from "@/actions/mail";
import { EmailMarketingBodySchema, EmailMarketingSchema } from "@/schema/marketing.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form";
import { toast } from "sonner";


export const useEmailMarketing =  () => {
  const [isSelected, setIsSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [campaignId, setCampaignId] = useState<string | undefined>();
const [processing, setProcessing] = useState<boolean>(false);  const [isId, setIsId] = useState<string | undefined>(undefined);
  const [editing, setEditing] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(EmailMarketingSchema),
  });
  const {
    register: registerEmail,
    formState: { errors: emailErrors },
    handleSubmit: SubmitEmail,
    setValue,
  } = useForm({
    resolver: zodResolver(EmailMarketingBodySchema),
  });

  const router = useRouter();

  const onCreateCampain = handleSubmit(async (values) => {
    try {
      setLoading(true);
      const campain = await onCreateMarketingCampain(values.name);
      if (campain) {
        reset();
        toast.success(campain.message);
        setLoading(false);
        router.refresh();
      }
    } catch (error) {
      console.log(error);
    }
  });

  const onCreateEmailTemplate = SubmitEmail(async (values) => {
    console.log("onCreateEmailTemplate déclenché ! campaignId =", campaignId);
    console.log("Valeur du template à sauvegarder :", values.description);
    try {
      setEditing(true);

      const emailTemplate = await onSaveEmailTemplate(values.description, campaignId!);
      if (emailTemplate) {
        toast.success(emailTemplate.message);
        setEditing(false);
        router.refresh(); 
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to save template");
    }
  });

  const onSelectCampain = (id: string) => setCampaignId(id);

  const onAddCustomersToCampain = async () => {
    try {
      setProcessing(true);
      const customersAdd = await onAddCustomersToEmail(isSelected, campaignId!);
      if (customersAdd) {
        toast.success(customersAdd.message);
        setProcessing(false);
        setCampaignId(undefined);
        setIsSelected([]); 
        router.refresh();
      }
    } catch (error) {
      console.log(error);
      setProcessing(false);
    }
  };

  const onSelectedEmails = (email: string) => {
    const duplicate = isSelected.find((e) => e == email);
    if (duplicate) {
      setIsSelected(isSelected.filter((e) => e !== email));
    } else {
      setIsSelected((prev) => [...prev, email]);
    }
  };

 const onBulkEmail = async (emails: string[], campainId: string) => {
   try {
     const mails = await onBulkMailer(emails, campainId);
     if (mails) {
       toast.success(mails.message);
       router.refresh();
     }
   } catch (error) {
     console.error("Error sending emails:", error);
     toast.error("Failed to send emails. Check console for details.");
   }
 };

  const onSetAnswersId = (id: string) => setIsId(id);

  return {
    onSelectedEmails,
    isSelected,
    onCreateCampain,
    register,
    errors,
    loading,
    onSelectCampain,
    processing,
    onAddCustomersToCampain,
    campaignId,
    onBulkEmail,
    onSetAnswersId,
    isId,
    registerEmail,
    onCreateEmailTemplate,
    editing,
    setValue,
    emailErrors,
  };
};


export const useAnswers=(id : string )=>{

    const [answers, setAnswers] = useState<{
      customer: {
        questions: { question: string; answered: string | null }[];
      }[];
    }[]
    >([]);
    const [loading , setLoading]=useState<boolean>(false)

    const onGetCustomerAnswers= async()=>{
        try {
             setLoading(true)
             const answer= await onGetAllCustomerResponses(id)
             setLoading(false)
             if(answer){
                setAnswers(answer)

             }  
        } catch (error) {
            console.log(error)
        }
    useEffect(()=>{
        onGetCustomerAnswers()
    },[id])
    }
return { answers, loading };
}

export const useEditEmail = (id : string)=>{
  const [loading , setLoading]=useState<boolean>(false)
  const [template , setTemplate]=useState<string>('')

  const onGetTemplate=async (id : string)=>{
    try {
        setLoading(true)
        const email = await onGetEmailTemplate(id)
        if(email){
          setTemplate(email)
        }
        setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false);

    }
  }

  useEffect(()=>{
    onGetTemplate(id)
  },[id])

  return {loading, template}
}