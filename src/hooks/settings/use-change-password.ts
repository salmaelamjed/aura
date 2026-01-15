"use client";
import { onUpdatePassword } from "@/actions/settings";
import {
  type ChangePasswordProps,
  ChangePasswordSchema,
} from "@/schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export const useChangePassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordProps>({
    resolver: zodResolver(ChangePasswordSchema),
    mode: "onChange",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const onChangePassword = handleSubmit(async (values) => {
    try {
      setLoading(true);
      const updated = await onUpdatePassword(values.password);
      if (updated) {
        reset();
        setLoading(false);
        toast.success(updated.message);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error("Failed to update password");
    }
  });

  return {
    register,
    errors,
    onChangePassword,
    loading,
  };
};
