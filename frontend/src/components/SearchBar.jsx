const SearchBar = ({ ticker, onTickerChange, onSearch, loading }) => {
  return (
    <form
      className="flex flex-col gap-3 rounded-2xl border border-indigo-200/60 bg-white/70 p-3 shadow-sm backdrop-blur-xl sm:flex-row dark:border-slate-700 dark:bg-slate-900/60"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <input
        value={ticker}
        onChange={(event) => onTickerChange(event.target.value.toUpperCase())}
        className="w-full rounded-xl border border-indigo-200 bg-white/80 px-4 py-3 font-medium tracking-wide text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100"
        placeholder="Search ticker (AAPL, TSLA, NVDA...)"
      />
      <button
        disabled={loading}
        className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>
    </form>
  );
};

export default SearchBar;
