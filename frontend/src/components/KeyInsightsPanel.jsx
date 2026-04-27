const signalStyles = {
  positive: "border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-white text-emerald-900 dark:border-emerald-900 dark:from-emerald-950/40 dark:to-slate-900 dark:text-emerald-200",
  negative: "border-rose-200/80 bg-gradient-to-br from-rose-50 to-white text-rose-900 dark:border-rose-900 dark:from-rose-950/40 dark:to-slate-900 dark:text-rose-200",
  neutral: "border-cyan-200/80 bg-gradient-to-br from-cyan-50 to-white text-cyan-900 dark:border-cyan-900 dark:from-cyan-950/40 dark:to-slate-900 dark:text-cyan-200",
};

const KeyInsightsPanel = ({ keyInsights }) => {
  if (!keyInsights?.length) return null;

  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-xl shadow-indigo-500/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Signal room</p>
        <h2 className="text-xl font-bold md:text-2xl">Key Insights</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Business-style interpretation of recent market behavior for fast decision support.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {keyInsights.map((insight) => (
          <article key={insight.title} className={`rounded-xl border p-4 ${signalStyles[insight.signal]}`}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-semibold">{insight.title}</h3>
              <span className="rounded-full border border-current/20 bg-white/70 px-2 py-0.5 text-xs font-medium uppercase dark:bg-slate-900/50">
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
