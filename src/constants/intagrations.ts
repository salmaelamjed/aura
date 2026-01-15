export type IntegrationsListItemProps = {
  id: string;
  name: string;
  logo: string;
  description: string;
  title: string;
  modalDescription: string;
};

export const INTEGRATION_LIST_ITEMS: IntegrationsListItemProps[] = [
  {
    id: "1",
    name: "stripe",
    logo: "https://i.pinimg.com/1200x/9b/aa/57/9baa570450cd8ad79ff954ac81b582da.jpg", 
    description:
      "Stripe is the fastest and easiest way to integrate payments and financial services into your software platform or marketplace.",
    title: "Connect Stripe Account",
    modalDescription:
      "The world’s most successful platforms and marketplaces, including Shopify and DoorDash, use Stripe Connect.",
  },
  // Tu peux ajouter les autres intégrations plus tard ici
  // {
  //   id: '2',
  //   name: 'paypal',
  //   ...
  // },
];
