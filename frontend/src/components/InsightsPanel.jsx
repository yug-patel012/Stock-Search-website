const InsightsPanel = ({ insights }) => {
  if (!insights || insights.length === 0) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <h3 className="mb-3 text-lg font-semibold">Analyst Notes</h3>
      <ul className="space-y-2">
        {insights.map((insight) => (
          <li key={insight} className="rounded-md border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm dark:border-indigo-900/40 dark:bg-indigo-900/20">
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InsightsPanel;
