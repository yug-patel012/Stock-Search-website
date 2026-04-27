const Watchlist = ({ symbols, onSelect, onRemove }) => {
  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/60">
      <h3 className="mb-3 text-lg font-semibold">Watchlist</h3>
      {symbols.length === 0 ? (
        <p className="text-sm text-slate-500">No symbols added yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {symbols.map((symbol) => (
            <div key={symbol} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-700 dark:bg-slate-800">
              <button className="font-semibold tracking-wide" onClick={() => onSelect(symbol)}>
                {symbol}
              </button>
              <button className="text-rose-500" onClick={() => onRemove(symbol)}>
                -
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
