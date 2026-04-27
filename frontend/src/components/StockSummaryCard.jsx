const formatLargeNumber = (value) => {
  if (value === null || value === undefined) return "N/A";
  if (value >= 1_000_000_000_000) return `${(value / 1_000_000_000_000).toFixed(2)}T`;
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  return value.toLocaleString();
};

const StockSummaryCard = ({ summary }) => {
  if (!summary) return null;
  const positive = summary.price_change >= 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-200/50 bg-gradient-to-br from-white/95 via-white/90 to-emerald-50/60 p-6 shadow-xl shadow-emerald-500/10 dark:border-emerald-900/50 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-emerald-950/20">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-300/20 blur-2xl dark:bg-emerald-500/20" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{summary.ticker}</p>
          <h2 className="text-2xl font-bold md:text-3xl">{summary.company_name}</h2>
          <p className="text-4xl font-black tracking-tight">${summary.current_price.toFixed(2)}</p>
        </div>
        <div className={`rounded-2xl border px-4 py-2 text-lg font-bold ${positive ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300" : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"}`}>
          {positive ? "+" : ""}
          {summary.price_change.toFixed(2)} ({summary.percent_change.toFixed(2)}%)
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Metric label="Market Cap" value={formatLargeNumber(summary.market_cap)} />
        <Metric label="Volume" value={formatLargeNumber(summary.volume)} />
        <Metric label="P/E Ratio" value={summary.pe_ratio ? summary.pe_ratio.toFixed(2) : "N/A"} />
      </div>
    </div>
  );
};

const Metric = ({ label, value }) => (
  <div className="rounded-xl border border-slate-200/70 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-800/70">
    <p className="text-[11px] uppercase tracking-widest text-slate-600 dark:text-slate-300">{label}</p>
    <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{value}</p>
  </div>
);

export default StockSummaryCard;
