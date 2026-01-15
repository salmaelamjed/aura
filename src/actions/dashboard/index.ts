"use server";

import Stripe from "stripe";
import { client } from "../../lib/prisma";
import { currentUser } from "@clerk/nextjs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
});
export const getUserClients = async () => {
  try {
    const user = await currentUser();
    if (user) {
      const clients = await client.customer.count({
        where: {
          domain: {
            user: {
              clerkId: user.id,
            },
          },
        },
      });

      if (clients) {
        return clients;
      }
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUserBalance = async () => {
  try {
    const user = await currentUser();
    if (user) {
      const connectedStripe = await client.user.findUnique({
        where: {
          clerkId: user.id,
        },
        select: {
          stripeId: true,
        },
      });

      if (connectedStripe) {
        const transactions = await stripe.balance.retrieve({
          stripeAccount: connectedStripe.stripeId!,
        });

        if (transactions) {
          const sales = transactions.pending.reduce(
            (total, next) => total + next.amount,
            0
          );
          return sales / 100;
        }
      }
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUserPlanInfo = async () => {
  try {
    const user = await currentUser();
    if (user) {
      const plan = await client.user.findUnique({
        where: {
          clerkId: user.id,
        },
        select: {
          _count: {
            select: {
              domains: true,
            },
          },
          subscription: {
            select: {
              plan: true,
              credits: true,
            },
          },
        },
      });
      if (plan) {
        return {
          plan: plan.subscription?.plan,
          credits: plan.subscription?.credits,
          domains: plan._count.domains,
        };
      }
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUserTotalProductPrices = async () => {
  try {
    const user = await currentUser();
    if (user) {
      const products = await client.product.findMany({
        where: {
          domain: {
            user: {
              clerkId: user.id,
            },
          },
        },
        select: {
          price: true,
        },
      });

      if (products) {
        const total = products.reduce(
          (current, next) => current + next.price,
          0
        );
        return total;
      }
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUserTransactions = async () => {
  try {
    const user = await currentUser();

    if (user) {
      const connectedStripe = await client.user.findUnique({
        where: {
          clerkId: user.id,
        },
        select: {
          stripeId: true,
        },
      });
            console.log('Connected Stripe:', connectedStripe)


      if (connectedStripe) {
        const transactions = await stripe.charges.list({
          stripeAccount: connectedStripe.stripeId!,
        });
        if (transactions) {
          return transactions;
        }
      }
    }
  } catch (error) {
    console.error("Erreur lors de la récupération des transactions :", error);
  }
};
