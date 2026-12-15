
import { TrendingDown } from "lucide-react";

export default function ReportPreview() {
  // Illustrative values, not actual customer data
  const currentCost = 2400;
  const optimizedCost = 960;

  const monthlySavings = currentCost - optimizedCost;
  const annualSavings = monthlySavings * 12;

  const savingsPercentage =
    (monthlySavings / currentCost) * 100;

  const optimizedPercentage =
    (optimizedCost / currentCost) * 100;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  const metrics = [
    {
      label: "Current monthly",
      value: currentCost,
      highlight: false,
    },
    {
      label: "Optimized monthly",
      value: optimizedCost,
      highlight: false,
    },
    {
      label: "Annual savings",
      value: annualSavings,
      highlight: true,
    },
  ];

  return (
    <section
      aria-label="Illustrative optimization report"
      className="mx-auto w-full max-w-5xl px-6 pb-20"
    >
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xl sm:p-8">

        {/* Report header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">
              Optimization overview
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Illustrative savings report
            </p>
          </div>

          <span className="rounded-lg bg-success/10 px-3 py-2 text-sm font-medium text-success">
            {savingsPercentage.toFixed(0)}% savings
          </span>
        </div>

        {/* Key metrics */}
        <div className="grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-secondary p-5"
            >
              <p className="text-sm text-muted-foreground">
                {metric.label}
              </p>

              <p
                className={`mt-3 text-3xl font-semibold tracking-tight ${
                  metric.highlight
                    ? "text-success"
                    : "text-foreground"
                }`}
              >
                {formatCurrency(metric.value)}
              </p>
            </div>
          ))}
        </div>

        {/* Cost comparison */}
        <div className="mt-8 space-y-6 border-t border-border pt-8">

          <div>
            <div className="mb-3 flex justify-between gap-2 text-sm">
              <span className="text-muted-foreground">
                Current spending
              </span>

              <span>{formatCurrency(currentCost)}</span>
            </div>

            <div
              aria-hidden="true"
              className="h-4 w-full rounded-md bg-brand-blue"
            />
          </div>

          <div>
            <div className="mb-3 flex justify-between gap-2 text-sm">
              <span className="text-muted-foreground">
                Optimized spending
              </span>

              <span className="text-success">
                {formatCurrency(optimizedCost)}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="h-4 w-full overflow-hidden rounded-md bg-secondary"
            >
              <div
                className="h-full rounded-md bg-success"
                style={{
                  width: `${optimizedPercentage}%`,
                }}
              />
            </div>
          </div>

        </div>

        {/* Monthly savings */}
        <div className="mt-8 flex items-center gap-3 border-t border-border pt-6 text-success">
          <TrendingDown size={20} aria-hidden="true" />

          <p className="text-sm font-medium">
            Potential monthly savings of{" "}
            {formatCurrency(monthlySavings)}
          </p>
        </div>

      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Illustrative example. Actual savings depend on
        your workload.
      </p>
    </section>
  );
}
