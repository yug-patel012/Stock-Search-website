const ComparePanel = ({ compareData }) => {
  if (!compareData.length) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <h3 className="mb-3 text-lg font-semibold">Quick Compare</h3>
      <div className="space-y-2">
        {compareData.map((stock) => (
          <div key={stock.summary.ticker} className="flex items-center justify-between rounded-md bg-slate-100 px-3 py-2 dark:bg-slate-700/40">
            <span className="font-medium">{stock.summary.ticker}</span>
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
