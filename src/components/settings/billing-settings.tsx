"use client";
import React from "react";
import { Section } from "../section-label";
import { Card, CardDescription } from "../ui/card";
import { CheckCircle2, Plus } from "lucide-react";
import { pricingCards } from "@/constants/landing-page";
import Modal from "../modal";
import SubscriptionForm from "../settings/subscription-form";
import Image from "next/image";

interface BillingSettingsProps {
  plan: "STANDARD" | "PRO" | "ULTIMATE";
}

const BillingSettings = ({ plan }: BillingSettingsProps) => {
  const planFeatures = pricingCards.find(
    (card) => card.title.toUpperCase() === plan.toUpperCase()
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full">
      <div className="flex flex-col justify-start">
        <Section
          label="Billing settings"
          message="Add payment information, upgrade and modify your plan."
        />
      </div>

      <div className="flex justify-center items-center">
        <Modal
          title="Choose A Plan"
          description="Tell us about yourself! What do you do? Let's tailor your experience so it best suits you."
          trigger={
            plan === "STANDARD" ? (
              <Card className="border-dashed bg-cream border-gray-400 w-full max-w-[400px] cursor-pointer h-[270px] flex flex-col justify-center items-center gap-2">
                <div className="border p-1 rounded-full">
                  <Plus className="text-gray" />
                </div>
                <CardDescription className="font-semibold">
                  Upgrade Plan
                </CardDescription>
              </Card>
            ) : (
              <div className="w-full max-w-[400px]">
                <Image
                  src="https://i.pinimg.com/1200x/c9/24/51/c924515e051ad119badaee9b0d5bb49d.jpg"
                  width={400}
                  height={400}
                  alt="Current plan illustration"
                  className="rounded-lg object-cover w-full h-auto"
                />
              </div>
            )
          }
        >
          <SubscriptionForm plan={plan} />
        </Modal>
      </div>

      <div className="">
        <h3 className="text-xl font-semibold mb-2">Current Plan</h3>
        <p className="text-sm font-semibold text-green-500 mb-4">{plan}</p>
        <div className="flex flex-col gap-3">
          {planFeatures?.features.map((feature: string) => (
            <div key={feature} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <p className="text-muted-foreground">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BillingSettings;