
import { analyticsFee } from "../data/pricing";

export function calculatePricing({
  monthlyVolume,
  transactions,
  plan,
  includeAnalytics,
}) {
  const volume = Math.max(0, Number(monthlyVolume) || 0);
  const quantity = Math.max(0, Number(transactions) || 0);

  // Calculate in pence to avoid floating-point rounding issues.

  const processingPence = Math.round(
    volume * plan.rate
  );

  const transactionPence = Math.round(
    quantity * plan.transactionFee * 100
  );

  const subscriptionPence = Math.round(
    plan.monthlyFee * 100
  );

  const analyticsPence = includeAnalytics
    ? analyticsFee * 100
    : 0;

  const totalPence =
    processingPence +
    transactionPence +
    subscriptionPence +
    analyticsPence;

  return {
    processingCost: processingPence / 100,
    transactionCost: transactionPence / 100,
    subscriptionCost: subscriptionPence / 100,
    analyticsCost: analyticsPence / 100,
    total: totalPence / 100,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}
