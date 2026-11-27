import { ASSETS } from "@/lib/assets";

export interface PricingFeature {
  label: string;
  included: boolean;
}

export interface PricingPlanRecord {
  id: string;
  name: string;
  description: string;
  priceDisplay: string;
  amount: number;
  currency: string;
  billingLabel: string;
  features: PricingFeature[];
  iconAsset: string;
  surfaceVariant: "premium" | "enterprise";
  buttonVariant: "purple" | "cream";
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_PLANS: PricingPlanRecord[] = [
  {
    id: "premium",
    name: "Premium",
    description: "Perfect For Loyal Listeners",
    priceDisplay: "$9.00",
    amount: 9,
    currency: "USD",
    billingLabel: "/ Per Month",
    iconAsset: ASSETS.pricingSparkle,
    surfaceVariant: "premium",
    buttonVariant: "purple",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    features: [
      { label: "Ad-Free Episodes", included: true },
      { label: "Early Access To New Episodes", included: true },
      { label: "Exclusive Bonus Episodes", included: true },
      { label: "Monthly Members-Only Q&A", included: true },
      { label: "Downloadable Episode Notes", included: true },
      { label: "Host-Read Sponsor Shoutouts", included: false },
      { label: "Dedicated Sponsored Segment", included: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Tailored For Brands And Sponsors",
    priceDisplay: "$320.00",
    amount: 320,
    currency: "USD",
    billingLabel: "/ Per Month",
    iconAsset: ASSETS.pricingSparkle,
    surfaceVariant: "enterprise",
    buttonVariant: "cream",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    features: [
      { label: "Host-Read Ad In Every Episode", included: true },
      { label: "Logo Placement In Show Notes", included: true },
      { label: "One Dedicated Sponsored Segment", included: true },
      { label: "Social Media Shoutouts", included: true },
      { label: "Newsletter Feature Placement", included: true },
      { label: "Monthly Listener Performance Report", included: true },
      { label: "Priority Guest Collaboration", included: true },
    ],
  },
];
