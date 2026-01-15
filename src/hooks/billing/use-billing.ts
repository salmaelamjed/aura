import {
  onCreateCustomerPaymentIntentSecret,
  onGetStripeClientSecret,
  onUpdateSubscription,
} from "@/actions/stripe";
import {
  useElements,
  useStripe as useStripeHook,
} from "@stripe/react-stripe-js";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";

export const useStripe = () => {
  const [onStripeAccountPending, setOnStripeAccountPending] =
    useState<boolean>(false);

  const onStripeConnect = async () => {
    try {
      setOnStripeAccountPending(true);
      const account = await axios.get(`/api/stripe/connect`);
      if (account) {
        setOnStripeAccountPending(false);
        if (account) {
          window.location.href = account.data.url;
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return { onStripeConnect, onStripeAccountPending };
};

export const useStripeCustomer = (amount: number, stripeId: string) => {
  const [stripeSecret, setStripeSecret] = useState<string>("");
  const [loadForm, setLoadForm] = useState<boolean>(false);

  // Déplacer la fonction dans un useCallback pour éviter l'erreur ESLint
  const onGetCustomerIntent = useCallback(
    async (amount: number) => {
      try {
        console.log("🔍 DEBUG - useStripeCustomer called with:", {
          amount,
          stripeId,
        });

        // Validation cruciale du amount
        if (!amount || isNaN(amount) || amount <= 0) {
          console.error("Invalid amount provided:", amount);
          toast.error("Montant de paiement invalide");
          setLoadForm(false);
          return;
        }

        // Validation de stripeId
        if (!stripeId) {
          console.error("Stripe ID is required");
          toast.error("ID Stripe manquant");
          setLoadForm(false);
          return;
        }

        setLoadForm(true);
        const intent = await onCreateCustomerPaymentIntentSecret(
          amount,
          stripeId
        );

        console.log("🔍 DEBUG - Stripe intent response:", intent);

        if (intent) {
          setLoadForm(false);
          setStripeSecret(intent.secret!);
        }
      } catch (error) {
        console.log(error);
        setLoadForm(false);
      }
    },
    [stripeId]
  ); // Dépendances

  useEffect(() => {
    console.log("🔍 DEBUG - useStripeCustomer useEffect triggered", {
      amount,
      stripeId,
    });
    if (amount > 0 && stripeId) {
      onGetCustomerIntent(amount);
    }
  }, [amount, stripeId, onGetCustomerIntent]); // Ajouter la dépendance

  return { stripeSecret, loadForm };
};

export const useCompleteCustomerPayment = (onNext: () => void) => {
  const [processing, setProcessing] = useState<boolean>(false);
  const stripe = useStripeHook();
  const elements = useElements();

  const onMakePayment = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return null;
    }

    console.log("no reload");

    try {
      setProcessing(true);
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          // return_url:`${window.location.origin}/settings/billing`,
        },
        redirect: "if_required",
      });
      if (error) {
        console.log(error);
        toast.error(error.message || "Erreur de paiement");
      }
      if (paymentIntent?.status === "succeeded") {
        toast.success("Payment complete");
        onNext();
      }
      setProcessing(false);
    } catch (error) {
      console.log(error);
      toast.error("Erreur lors du paiement");
      setProcessing(false);
    }
  };
  return { processing, onMakePayment };
};

export const useSubscriptions = (plan: "STANDARD" | "PRO" | "ULTIMATE") => {
  const [loading, setLoading] = useState<boolean>(false);
  const [payment, setPayment] = useState<"STANDARD" | "PRO" | "ULTIMATE">(plan);
  const router = useRouter();

  // Réinitialiser la sélection quand le plan change
  useEffect(() => {
    setPayment(plan);
  }, [plan]);

  const onUpdateToFreeTier = async () => {
    try {
      setLoading(true);

      const free = await onUpdateSubscription("STANDARD");

      if (free) {
        setLoading(false);
        toast.success(free.message);
        router.refresh();
      }
    } catch (error) {
      console.log(error);
      toast.error("Erreur lors de la mise à jour du plan");
      setLoading(false);
    }
  };

  const onSetPayment = (payment: "STANDARD" | "PRO" | "ULTIMATE") => {
    // Ne pas permettre de sélectionner le plan actuel
    if (payment === plan) {
      toast.info(`Vous êtes déjà sur le plan ${plan}`);
      return;
    }
    setPayment(payment);
  };

  return {
    loading,
    onSetPayment,
    payment,
    onUpdateToFreeTier,
  };
};

export const useStripeElements = (payment: "STANDARD" | "PRO" | "ULTIMATE") => {
  const [stripeSecret, setStripeSecret] = useState<string>("");
  const [loadForm, setLoadForm] = useState<boolean>(false);

  const onGetBillingIntent = useCallback(
    async (plans: "STANDARD" | "PRO" | "ULTIMATE") => {
      try {
        setLoadForm(true);
        const intent = await onGetStripeClientSecret(plans);
        if (intent) {
          setLoadForm(false);
          setStripeSecret(intent.secret!);
        }
      } catch (error) {
        console.log(error);
        setLoadForm(false);
      }
    },
    []
  ); // Pas de dépendances

  useEffect(() => {
    // Ne récupérer le secret Stripe que si c'est un plan payant ET différent du plan actuel
    if (payment !== "STANDARD") {
      onGetBillingIntent(payment);
    } else {
      setStripeSecret("");
    }
  }, [payment, onGetBillingIntent]);

  return { stripeSecret, loadForm };
};

export const useCompletePayment = (
  payment: "STANDARD" | "PRO" | "ULTIMATE"
) => {
  const [processing, setProcessing] = useState<boolean>(false);
  const router = useRouter();
  const stripe = useStripeHook();
  const elements = useElements();

  const onMakePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return null;
    }

    try {
      setProcessing(true);
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: "http://localhost:3000/settings",
        },
        redirect: "if_required",
      });

      if (error) {
        console.log(error);
        toast.error(error.message || "Erreur de paiement");
      }

      if (paymentIntent?.status === "succeeded") {
        const plan = await onUpdateSubscription(payment);
        if (plan) {
          toast.success(plan.message);
          // Réinitialiser après paiement réussi
          router.refresh();
        }
      }
      setProcessing(false);
    } catch (error) {
      console.log(error);
      toast.error("Erreur lors du paiement");
      setProcessing(false);
    }
  };
  return { processing, onMakePayment };
};
