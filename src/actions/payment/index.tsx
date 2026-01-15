'use server'
import { client } from "@/lib/prisma"

export const onGetDomainProdutsAndConnectedAccountId = async (id : string )=>{
    try {
      const connectedAccount = await client.domain.findUnique({
        where: {
          id,
        },
        select: {
          user: {
            select: {
              stripeId: true,
            },
          },
        },
      });

      console.log("🔍 DEBUG - Domain trouvé:", connectedAccount); // ← Ajoute ça
      console.log("🔍 DEBUG - User associé:", connectedAccount?.user); // ← Ajoute ça
      console.log(
        "🔍 DEBUG - Stripe ID final:",
        connectedAccount?.user?.stripeId
      ); // ← Ajoute ça

      const products = await client.product.findMany({
        where: {
          domainId: id,
        },
        select: {
          price: true,
          name: true,
          image: true,
        },
      });
      if (products.length > 0) {
        const totalAmount = products.reduce(
          (current, next) => current + next.price,
          0
        );
        console.log("products:", products);
        console.log("total amount :", totalAmount);
        console.log("stripe id :", connectedAccount?.user?.stripeId);

        return {
          products: products,
          amount: totalAmount,
          stripeId: connectedAccount?.user?.stripeId?.toString(),
        };
      } else {
        console.log("❌ DEBUG - Aucun produit trouvé pour ce domaine");
        return { products: [], amount: 0, stripeId: null };
      }
    } catch (error) {
        console.error(
          "❌ ERREUR dans onGetDomainProdutsAndConnectedAccountId:",
          error
        );
        return { products: [], amount: 0, stripeId: null };
    }
}