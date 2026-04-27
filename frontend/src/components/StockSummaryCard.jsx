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
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{summary.ticker}</p>
          <h2 className="text-2xl font-bold">{summary.company_name}</h2>
          <p className="text-3xl font-semibold">${summary.current_price.toFixed(2)}</p>
        </div>
        <div className={`text-lg font-semibold ${positive ? "text-emerald-600" : "text-red-500"}`}>
          {positive ? "+" : ""}
          {summary.price_change.toFixed(2)} ({summary.percent_change.toFixed(2)}%)
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Metric label="Market Cap" value={formatLargeNumber(summary.market_cap)} />
        <Metric label="Volume" value={formatLargeNumber(summary.volume)} />
        <Metric label="P/E Ratio" value={summary.pe_ratio ? summary.pe_ratio.toFixed(2) : "N/A"} />
      </div>
    </div>
  );
};

const Metric = ({ label, value }) => (
  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-700/30">
    <p className="text-xs uppercase text-slate-500">{label}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

export default StockSummaryCard;
