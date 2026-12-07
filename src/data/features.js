
import {
  CreditCard,
  Smartphone,
  Receipt,
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  TrendingUp,
  ChartNoAxesCombined,
  LayoutDashboard,
  ShoppingBag,
  CodeXml,
  Repeat,
} from "lucide-react";

export const categories = [
  "All",
  "Payments",
  "Security",
  "Analytics",
  "Integrations",
];

export const features = [
  {
    id: 1,
    title: "Online payments",
    category: "Payments",
    icon: CreditCard,
    description:
      "Accept secure payments directly through your website and provide a seamless checkout experience.",
  },
  {
    id: 2,
    title: "In-person payments",
    category: "Payments",
    icon: Smartphone,
    description:
      "Get paid wherever your business takes you with flexible and convenient payment solutions.",
  },
  {
    id: 3,
    title: "Digital invoices",
    category: "Payments",
    icon: Receipt,
    description:
      "Create professional invoices and simplify the way you request and manage payments.",
  },
  {
    id: 4,
    title: "Fraud prevention",
    category: "Security",
    icon: ShieldCheck,
    description:
      "Protect your business against suspicious transactions with intelligent security tools.",
  },
  {
    id: 5,
    title: "Data protection",
    category: "Security",
    icon: LockKeyhole,
    description:
      "Keep sensitive customer and payment information protected with modern encryption.",
  },
  {
    id: 6,
    title: "Secure authentication",
    category: "Security",
    icon: Fingerprint,
    description:
      "Add an extra layer of protection to your business account and payment activities.",
  },
  {
    id: 7,
    title: "Revenue insights",
    category: "Analytics",
    icon: TrendingUp,
    description:
      "Understand your revenue trends and make informed decisions with meaningful insights.",
  },
  {
    id: 8,
    title: "Transaction reports",
    category: "Analytics",
    icon: ChartNoAxesCombined,
    description:
      "Explore detailed transaction reports and keep track of your payment activity.",
  },
  {
    id: 9,
    title: "Business dashboard",
    category: "Analytics",
    icon: LayoutDashboard,
    description:
      "View your financial performance and important business metrics in one place.",
  },
  {
    id: 10,
    title: "E-commerce integration",
    category: "Integrations",
    icon: ShoppingBag,
    description:
      "Connect your payment tools to your online store and simplify the customer journey.",
  },
  {
    id: 11,
    title: "Developer API",
    category: "Integrations",
    icon: CodeXml,
    description:
      "Build flexible payment experiences that fit your existing business applications.",
  },
  {
    id: 12,
    title: "Recurring billing",
    category: "Integrations",
    icon: Repeat,
    description:
      "Simplify subscriptions and manage recurring customer payments with greater flexibility.",
  },
];
