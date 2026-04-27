const SearchBar = ({ ticker, onTickerChange, onSearch, loading }) => {
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <input
        value={ticker}
        onChange={(event) => onTickerChange(event.target.value.toUpperCase())}
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        placeholder="Search ticker (AAPL, TSLA, NVDA...)"
      />
      <button
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Loading..." : "Analyze"}
      </button>
    </form>
  );
};

export default SearchBar;
