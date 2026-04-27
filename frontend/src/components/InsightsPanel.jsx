const InsightsPanel = ({ insights }) => {
  if (!insights || insights.length === 0) return null;
  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/60">
      <h3 className="mb-3 text-lg font-semibold">Analyst Notes</h3>
      <ul className="space-y-2">
        {insights.map((insight) => (
          <li key={insight} className="rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-cyan-50 px-3 py-2 text-sm dark:border-indigo-900/40 dark:from-indigo-900/20 dark:to-cyan-900/20">
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InsightsPanel;
