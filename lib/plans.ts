export type Plan = { id: "free"|"essentials"|"business"; name: string; blurb: string; price: string; period: string; link: string|null; credits: number; features: string[] };
export const plans: Plan[] = [
  { id: "free", name: "Free", blurb: "Validate the platform on your first market topics.", price: "$0", period: "/month", link: null, credits: 20,
    features: ["20 AI credits per month","Discover, Track, Write and Monitor","Coverage grade","CSV and Markdown export"] },
  { id: "essentials", name: "Essentials", blurb: "For teams building a repeatable AI visibility program.", price: "$47", period: "/month",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_ESSENTIALS ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", credits: 300,
    features: ["300 AI credits per month","Room for about 60 AI drafts","Everything in Free"] },
  { id: "business", name: "Business", blurb: "Higher AI capacity for high-output content operations.", price: "$97", period: "/month",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", credits: 1500,
    features: ["1,500 AI credits per month","Room for about 300 AI drafts","Everything in Essentials"] },
];
export const planById = (id: string) => plans.find(p => p.id === id) ?? plans[0];
