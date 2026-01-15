'use client';

import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useStripeCustomer } from '@/hooks/billing/use-billing';
import Image from 'next/image';
import CustomerPaymentForm from './payment-form';
import { Card, CardContent } from '@/components/ui/card';

type Props = {
  onBack(): void;
  onNext(): void;
  products?: {
    name: string;
    image: string;
    price: number;
  }[];
  amount?: number;
  stripeId?: string;
};

const PaymentCheckout = ({
  onNext,
  amount,
  products,
  stripeId,
}: Props) => {
  const safeAmount = amount && !isNaN(amount) ? amount : 0;

  const { stripeSecret } = useStripeCustomer(safeAmount, stripeId!);

  // Prix en DH (tu peux aussi passer subtotal en prop si différent)
  const subtotal = safeAmount;
  const shipping = 25;     // exemple - à adapter
  const tax = Math.round(subtotal * 0.09); // exemple 9% - à adapter
  const total = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Paiement</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="order-2 lg:order-1">
          <Card className="border shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>

              {/* Produit(s) */}
              {products && products.length > 0 ? (
                <div className="space-y-6">
                  {products.map((product, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <Image
                          src={`https://5u0kesvn9y.ucarecd.net/${product.image}/`}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-medium text-lg">{product.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Quantité : 1
                        </p>
                        <p className="font-bold mt-2 text-lg">
                          {product.price.toLocaleString('fr-MA')} DH
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  Aucun produit dans le panier
                </div>
              )}

              {/* Séparateur */}
              <div className="my-6 border-t" />

              {/* Calculs */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{subtotal.toLocaleString('fr-MA')} DH</span>
                </div>

                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span className="text-xl">{total.toLocaleString('fr-MA')} DH</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* COLONNE DROITE - FORMULAIRE DE PAIEMENT */}
        <div className="order-1 lg:order-2">
          {stripeSecret && stripeId ? (
            <Elements
              stripe={loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!, {
                stripeAccount: stripeId,
              })}
              options={{
                clientSecret: stripeSecret,
              }}
            >
              <CustomerPaymentForm onNext={onNext} />
            </Elements>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-lg text-muted-foreground">
                  Chargement du formulaire de paiement...
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentCheckout;