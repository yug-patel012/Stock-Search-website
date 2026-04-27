const signalStyles = {
  positive: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300",
  negative: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300",
  neutral: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
};

const KeyInsightsPanel = ({ keyInsights }) => {
  if (!keyInsights?.length) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-800/90">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Portfolio highlight</p>
        <h2 className="text-xl font-bold">Key Insights</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Business-style interpretation of recent market behavior for fast decision support.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {keyInsights.map((insight) => (
          <article key={insight.title} className={`rounded-xl border p-4 ${signalStyles[insight.signal]}`}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-semibold">{insight.title}</h3>
              <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-medium uppercase dark:bg-slate-900/50">
                {insight.confidence}
              </span>
            </div>
            <p className="mb-2 text-sm">{insight.explanation}</p>
            <p className="text-xs font-medium opacity-90">Business impact: {insight.business_impact}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default KeyInsightsPanel;
