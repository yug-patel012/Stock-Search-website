const Watchlist = ({ symbols, onSelect, onRemove }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <h3 className="mb-3 text-lg font-semibold">Watchlist</h3>
      {symbols.length === 0 ? (
        <p className="text-sm text-slate-500">No symbols added yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {symbols.map((symbol) => (
            <div key={symbol} className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-700">
              <button className="font-medium" onClick={() => onSelect(symbol)}>
                {symbol}
              </button>
              <button className="text-red-500" onClick={() => onRemove(symbol)}>
                x
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
