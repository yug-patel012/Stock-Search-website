const ComparePanel = ({ compareData }) => {
  if (!compareData.length) return null;

  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/60">
      <h3 className="mb-3 text-lg font-semibold">Quick Compare</h3>
      <div className="space-y-2">
        {compareData.map((stock) => (
          <div key={stock.summary.ticker} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">
            <span className="font-semibold tracking-wide">{stock.summary.ticker}</span>
            <span>${stock.summary.current_price.toFixed(2)}</span>
            <span className={stock.summary.percent_change >= 0 ? "text-emerald-600" : "text-red-500"}>
              {stock.summary.percent_change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComparePanel;
