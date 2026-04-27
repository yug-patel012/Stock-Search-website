import { useEffect, useMemo, useState } from "react";
import ComparePanel from "./components/ComparePanel";
import InsightsPanel from "./components/InsightsPanel";
import MetricsPanel from "./components/MetricsPanel";
import PriceChart from "./components/PriceChart";
import SearchBar from "./components/SearchBar";
import StockSummaryCard from "./components/StockSummaryCard";
import Watchlist from "./components/Watchlist";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { getStockAnalysis } from "./services/api";

const periods = ["1D", "5D", "1M", "6M", "1Y"];

function App() {
  const [ticker, setTicker] = useState("AAPL");
  const [period, setPeriod] = useState("1M");
  const [stockData, setStockData] = useState(null);
  const [compareData, setCompareData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [watchlist, setWatchlist] = useLocalStorage("watchlist", ["AAPL", "MSFT"]);
  const [darkMode, setDarkMode] = useLocalStorage("dark_mode", false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const fetchStock = async (symbol = ticker) => {
    if (!symbol?.trim()) return;
    setLoading(true);
    setError("");
    try {
      const data = await getStockAnalysis(symbol.trim(), period);
      setStockData(data);
      setTicker(symbol.trim().toUpperCase());
    } catch (fetchError) {
      setError(fetchError?.response?.data?.detail || "Failed to fetch stock data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStock("AAPL");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const addToWatchlist = () => {
    const symbol = ticker.trim().toUpperCase();
    if (!symbol || watchlist.includes(symbol)) return;
    setWatchlist((prev) => [...prev, symbol]);
  };

  const removeFromWatchlist = (symbol) => {
    setWatchlist((prev) => prev.filter((item) => item !== symbol));
  };

  const loadComparison = async () => {
    const symbols = watchlist.slice(0, 4);
    const results = await Promise.allSettled(symbols.map((symbol) => getStockAnalysis(symbol, period)));
    const successful = results
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.value);
    setCompareData(successful);
  };

  const chartData = useMemo(() => stockData?.historical ?? [], [stockData]);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 p-6">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-3xl font-bold">Stock Market Analytics Dashboard</h1>
          <button className="rounded-lg bg-slate-800 px-4 py-2 text-white dark:bg-slate-200 dark:text-slate-900" onClick={() => setDarkMode((value) => !value)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        <SearchBar ticker={ticker} onTickerChange={setTicker} onSearch={() => fetchStock()} loading={loading} />

        <div className="flex flex-wrap items-center gap-2">
          {periods.map((item) => (
            <button
              key={item}
              className={`rounded-md px-3 py-1 text-sm font-medium ${item === period ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-700"}`}
              onClick={() => setPeriod(item)}
            >
              {item}
            </button>
          ))}
          <button className="rounded-md bg-emerald-600 px-3 py-1 text-sm font-medium text-white" onClick={addToWatchlist}>
            Add to Watchlist
          </button>
          <button className="rounded-md bg-purple-600 px-3 py-1 text-sm font-medium text-white" onClick={loadComparison}>
            Compare Watchlist
          </button>
        </div>

        {error && <div className="rounded-md bg-red-100 p-3 text-red-700">{error}</div>}

        <StockSummaryCard summary={stockData?.summary} />
        <MetricsPanel metrics={stockData?.metrics} />
        <PriceChart data={chartData} />
        <InsightsPanel insights={stockData?.insights} />
        <ComparePanel compareData={compareData} />
        <Watchlist symbols={watchlist} onSelect={fetchStock} onRemove={removeFromWatchlist} />
      </div>
    </main>
  );
}

export default App;
