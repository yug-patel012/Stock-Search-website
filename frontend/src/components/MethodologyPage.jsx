const MethodologyPage = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <h2 className="text-2xl font-bold">Methodology</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        This dashboard is designed for practical equity analysis. It combines market data with interpretable metrics
        so analysts can quickly assess trend strength, risk, and decision context.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card title="Data assumptions">
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>Market data sourced from Yahoo Finance via `yfinance`.</li>
            <li>Historical intervals vary by filter (`1D` to `1Y`) to balance granularity and performance.</li>
            <li>Analytics rely on available close prices; sparse symbols may produce limited signals.</li>
            <li>Prediction output is directional context, not investment advice.</li>
          </ul>
        </Card>

        <Card title="KPI definitions">
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li><strong>Avg Daily Return:</strong> Mean of daily percentage close-to-close returns.</li>
            <li><strong>Volatility:</strong> Standard deviation of daily returns (%), a short-term risk proxy.</li>
            <li><strong>MA(20) / MA(50):</strong> Rolling average of close prices over 20/50 sessions.</li>
            <li><strong>Trend:</strong> Direction inferred from 20-session price change threshold logic.</li>
            <li><strong>Predicted Next Close:</strong> Linear regression estimate from recent close trajectory.</li>
          </ul>
        </Card>
      </div>

      <Card className="mt-4" title="Interpretation guide">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Use momentum indicators (trend + MA position) with volatility to avoid one-dimensional decisions.</li>
          <li>Treat high-confidence key insight cards as stronger signals when supported by volume participation.</li>
          <li>Combine this dashboard with fundamental research and risk policy before execution.</li>
        </ul>
      </Card>
    </section>
  );
};

const Card = ({ title, children, className = "" }) => (
  <article className={`rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50 ${className}`}>
    <h3 className="mb-2 font-semibold">{title}</h3>
    {children}
  </article>
);

export default MethodologyPage;
