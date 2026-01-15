"use client";

import { UserLoginProps, UserLoginSchema } from "@/schema/auth.schema";
import { useSignIn } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export const useSignInForm = () => {
  const { isLoaded, setActive, signIn } = useSignIn();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const methods = useForm<UserLoginProps>({
    resolver: zodResolver(UserLoginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onHandleSubmit = methods.handleSubmit(async (values) => {
    if (!isLoaded || !signIn) return;

    try {
      setLoading(true);

      const result = await signIn.create({
        identifier: values.email,
        password: values.password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId! });
        toast.success("Bienvenue !");
        router.push("/dashboard");
        router.refresh();
      } else {
        // Si Clerk demande un 2FA, on informe l'utilisateur (mais on ne gère pas le code)
        if (result.status === "needs_second_factor") {
          toast.error(
            "Ce compte nécessite une vérification en deux étapes. Utilisez l'application Clerk pour vous connecter."
          );
        } else {
          toast.error("Échec de la connexion. Vérifiez vos identifiants.");
        }
      }
    } catch (error: any) {
      console.error("Erreur de connexion :", error);

      const clerkError = error.errors?.[0];

      if (clerkError?.code === "form_password_incorrect") {
        toast.error("Email ou mot de passe incorrect");
      } else if (clerkError?.code === "form_identifier_not_found") {
        toast.error("Aucun compte trouvé avec cet email");
      } else {
        toast.error(clerkError?.longMessage || "Une erreur est survenue");
      }
    } finally {
      setLoading(false);
    }
  });

  return {
    methods,
    onHandleSubmit,
    loading,
  };
};
