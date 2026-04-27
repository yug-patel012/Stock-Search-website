const InsightsPanel = ({ insights }) => {
  if (!insights || insights.length === 0) return null;
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="mb-3 text-lg font-semibold">Insights Engine</h3>
      <ul className="space-y-2">
        {insights.map((insight) => (
          <li key={insight} className="rounded-md bg-indigo-50 px-3 py-2 text-sm dark:bg-indigo-900/30">
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InsightsPanel;
