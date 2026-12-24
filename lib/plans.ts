export type Plan = { id: "free"|"essentials"|"business"; name: string; blurb: string; price: string; period: string; link: string|null; credits: number; features: string[] };
export const plans: Plan[] = [
  { id: "free", name: "Free", blurb: "Try the full workflow on a small scale.", price: "$0", period: "/month", link: null, credits: 20,
    features: ["20 AI credits per month","1 workspace","Topic discovery (5 runs)","Visibility tracking for 3 prompts","1 draft per month"] },
  { id: "essentials", name: "Essentials", blurb: "Everything you need to start publishing with confidence.", price: "$47", period: "/month",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_ESSENTIALS ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", credits: 300,
    features: ["300 AI credits per month","Unlimited topic discovery","Visibility tracking for 50 prompts","25 drafts per month","Page monitoring for 25 URLs","CSV export"] },
  { id: "business", name: "Business", blurb: "Advanced capacity for productive content teams.", price: "$97", period: "/month",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", credits: 1500,
    features: ["1,500 AI credits per month","Unlimited prompts and drafts","Page monitoring for 250 URLs","Team seats","Priority support"] },
];
export const planById = (id: string) => plans.find(p => p.id === id) ?? plans[0];
