"use client";
import { UploadClient } from "@uploadcare/upload-client";
import {
  onChatBotImageUpdate,
  onCreateFilterQuestions,
  onCreateHelpDeskQuestion,
  onCreateNewDomainProduct,
  onDeleteUserDomain,
  onGetAllFilterQuestions,
  onGetAllHelpDeskQuestions,
  onUpdateDomain,
  onUpdateWelcomeMessage,
} from "@/actions/settings";
import {
  AddProductProps,
  AddProductSchema,
  DomainSettingsProps,
  DomainSettingsSchema,
  FilterQuestionsProps,
  FilterQuestionsSchema,
  HelpDeskQuestionsProps,
  HelpDeskQuestionsSchema,
} from "@/schema/settings.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const upload = new UploadClient({
  publicKey: process.env.NEXT_PUBLIC_UPLOAD_CARE_KEY as string,
});
export const useSettings = (id: string) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DomainSettingsProps>({
    resolver: zodResolver(DomainSettingsSchema),
  });

  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);

  const onUpdateSettings = handleSubmit(async (values) => {
    setLoading(true);
    if (values.domain) {
      const domain = await onUpdateDomain(id, values.domain);
      if (domain) {
        toast.success(domain.message);
      }
    }

    if (values.image[0]) {
      const uploaded = await upload.uploadFile(values.image[0]);
      const image = await onChatBotImageUpdate(id, uploaded.uuid);
      if (image) {
        if (image.status === 200) {
          toast.success(image.message);
        } else {
          toast.error(image.message);
        }
        setLoading(false);
      }
    }

    if (values.welcomeMessage) {
      const message = await onUpdateWelcomeMessage(id, values.welcomeMessage);
      if (message) {
        toast.success(message.message);
      }
    }

    reset()
    router.refresh()
    setLoading(false)
  });

const onDeleteDomain= async ()=>{
    setDeleting(true)
    const deleted = await onDeleteUserDomain(id)
    if(deleted){
        toast.success(deleted.message)
        setLoading(false)
        router.push('/dashboard')
    }
}

return {
  register,
  onUpdateSettings,
  errors,
  loading,
  onDeleteDomain,
  deleting,
};
};


export const useHelpDesk = (id: string) => {
  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<HelpDeskQuestionsProps>({
    resolver: zodResolver(HelpDeskQuestionsSchema),
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false); // Nouvel état pour la soumission
  const [isQuestions, setIsQuestions] = useState<
    {
      id: string;
      question: string;
      answer: string;
    }[]
  >([]);

  const onSubmitQuestion = handleSubmit(async (values) => {
    setSubmitting(true); // Utiliser submitting au lieu de loading

    const question = await onCreateHelpDeskQuestion(
      id,
      values.question,
      values.answer
    );
    if (question) {
      setIsQuestions(question.questions!);
      if (question.status == 200) {
        toast.success(question.message);
      } else {
        toast.error(question.message);
      }
      setSubmitting(false);
      reset();
    }
  });

  const onGetQuestions = async () => {
    setLoading(true);
    const questions = await onGetAllHelpDeskQuestions(id);
    if (questions) {
      setIsQuestions(questions.questions);
      setLoading(false);
    }
  };

  useEffect(() => {
    onGetQuestions();
  }, []);

  return {
    register,
    loading, // Pour le chargement initial des questions
    submitting, // Pour la soumission du formulaire
    errors,
    isQuestions,
    onSubmitQuestion,
  };
};

export const useFilterQuetions = (id: string) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FilterQuestionsProps>({
    resolver: zodResolver(FilterQuestionsSchema),
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false); 
  const [isQuestions, setIsQuestions] = useState<
    {
      id: string;
      question: string;
    }[]
  >([]);

  const OnAddFilterQuestions = handleSubmit(async (values) => {
    setSubmitting(true); 
    const questions = await onCreateFilterQuestions(id, values.question);
    if (questions) {
      setIsQuestions(questions.questions!);
      if (questions.status == 200) {
        toast.success(questions.message);
      } else {
        toast.error(questions.message);
      }
      reset();
      setSubmitting(false); // Mettre à jour submitting
    }
  });

  const onGetQuestions = async () => {
    setLoading(true); // Utiliser loading pour le chargement initial
    const questions = await onGetAllFilterQuestions(id);
    if (questions) {
      setIsQuestions(questions.questions);
      setLoading(false);
    }
  };

  useEffect(() => {
    onGetQuestions();
  }, []);

  return {
    loading, // Pour le chargement initial
    submitting, // Pour la soumission du formulaire
    errors,
    isQuestions,
    OnAddFilterQuestions,
    register,
  };
};

export const useProducts = (domainId: string ) =>{

  const [loading , setLoading ]=useState<boolean>(false)
  const {
      register, 
      handleSubmit, 
      reset,
      formState:{errors},
    }=useForm<AddProductProps>({
      resolver: zodResolver(AddProductSchema),
    })

   const onCreateNewProduct = handleSubmit(async (values) => {
     try {
       setLoading(true);

       // Ensure file exists
       if (!values.image || values.image.length === 0) {
         toast.error("Please upload a product image");
         setLoading(false);
         return;
       }

       const file = values.image[0]; // FileList → first file

       const uploaded = await upload.uploadFile(file);

       if (!uploaded?.uuid) {
         toast.error("Failed to upload image");
         setLoading(false);
         return;
       }

       const product = await onCreateNewDomainProduct(
         domainId,
         values.name,
         uploaded.uuid,
         Number(values.price) // ensure price is number
       );

       if (product) {
         reset();
         toast.success(product.message || "Product created successfully!");
       }
     } catch (error) {
       console.error(error);
       toast.error("Failed to create product");
     } finally {
       setLoading(false);
     }
   });
  return{
    onCreateNewProduct, register, errors, loading
  }
}

