const MetricsPanel = ({ metrics }) => {
  if (!metrics) return null;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <Metric label="Avg Daily Return" value={`${metrics.daily_return_mean.toFixed(2)}%`} />
      <Metric label="Volatility" value={`${metrics.volatility.toFixed(2)}%`} />
      <Metric label="MA(20)" value={metrics.moving_average_20 ?? "N/A"} />
      <Metric label="MA(50)" value={metrics.moving_average_50 ?? "N/A"} />
      <Metric label="Predicted Next Close" value={metrics.prediction_next_close ?? "N/A"} />
    </div>
  );
};

const Metric = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
    <p className="text-xs uppercase text-slate-500">{label}</p>
    <p className="text-lg font-semibold">{value}</p>
  </div>
);

export default MetricsPanel;
