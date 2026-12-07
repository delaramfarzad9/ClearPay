
export const plans = [
  {
    id: "starter",
    name: "Starter",
    monthlyFee: 0,
    rate: 1.5,
    transactionFee: 0.2,
    description: "Everything you need to start accepting payments.",
    popular: false,
    features: [
      "Online payments",
      "In-person payments",
      "Basic reporting",
      "Fraud protection",
      "Standard support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthlyFee: 19,
    rate: 1,
    transactionFee: 0.2,
    description: "Powerful tools for businesses ready to grow.",
    popular: true,
    features: [
      "Everything in Starter",
      "Recurring billing",
      "Digital invoices",
      "Developer API access",
      "Enhanced reporting",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    monthlyFee: 49,
    rate: 0.7,
    transactionFee: 0.2,
    description: "Greater flexibility for established businesses.",
    popular: false,
    features: [
      "Everything in Growth",
      "Advanced integrations",
      "Priority support",
      "Custom reporting",
      "Dedicated onboarding",
    ],
  },
];

export const analyticsFee = 5;

export const comparisonFeatures = [
  {
    name: "Online payments",
    starter: true,
    growth: true,
    scale: true,
  },
  {
    name: "In-person payments",
    starter: true,
    growth: true,
    scale: true,
  },
  {
    name: "Fraud protection",
    starter: true,
    growth: true,
    scale: true,
  },
  {
    name: "Basic reporting",
    starter: true,
    growth: true,
    scale: true,
  },
  {
    name: "Recurring billing",
    starter: false,
    growth: true,
    scale: true,
  },
  {
    name: "Digital invoices",
    starter: false,
    growth: true,
    scale: true,
  },
  {
    name: "Developer API",
    starter: false,
    growth: true,
    scale: true,
  },
  {
    name: "Enhanced reporting",
    starter: false,
    growth: true,
    scale: true,
  },
  {
    name: "Advanced integrations",
    starter: false,
    growth: false,
    scale: true,
  },
  {
    name: "Priority support",
    starter: false,
    growth: false,
    scale: true,
  },
];
