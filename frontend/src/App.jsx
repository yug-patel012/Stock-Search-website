import { useEffect, useMemo, useState } from "react";
import ComparePanel from "./components/ComparePanel";
import InsightsPanel from "./components/InsightsPanel";
import KeyInsightsPanel from "./components/KeyInsightsPanel";
import MetricsPanel from "./components/MetricsPanel";
import MethodologyPage from "./components/MethodologyPage";
import PriceChart from "./components/PriceChart";
import SearchBar from "./components/SearchBar";
import StockSummaryCard from "./components/StockSummaryCard";
import Watchlist from "./components/Watchlist";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { downloadStockReport, getStockAnalysis } from "./services/api";

const periods = ["1D", "5D", "1M", "6M", "1Y"];
const defaultTicker = "AAPL";

function App() {
  const [ticker, setTicker] = useState(defaultTicker);
  const [period, setPeriod] = useState("1M");
  const [stockData, setStockData] = useState(null);
  const [compareData, setCompareData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("dashboard");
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
    fetchStock(ticker);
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

  const exportPdfReport = async () => {
    if (!ticker) return;
    setReportLoading(true);
    setError("");
    try {
      const blob = await downloadStockReport(ticker, period);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${ticker}_${period}_report.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (fetchError) {
      setError(fetchError?.response?.data?.detail || "Failed to export PDF report.");
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-50 text-slate-900 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 dark:text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 p-6">
        <header className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-800/85">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Data analyst portfolio project</p>
              <h1 className="text-3xl font-bold">Stock Market Analytics Dashboard</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Actionable equity insights powered by Python analytics and real-time market data.</p>
            </div>
            <button className="rounded-lg bg-slate-800 px-4 py-2 text-white dark:bg-slate-200 dark:text-slate-900" onClick={() => setDarkMode((value) => !value)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </header>

        <div className="flex flex-wrap gap-2">
          <button
            className={`rounded-md px-3 py-1 text-sm font-medium ${activeView === "dashboard" ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-700"}`}
            onClick={() => setActiveView("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`rounded-md px-3 py-1 text-sm font-medium ${activeView === "methodology" ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-700"}`}
            onClick={() => setActiveView("methodology")}
          >
            Methodology
          </button>
        </div>

        {activeView === "methodology" ? (
          <MethodologyPage />
        ) : (
          <>
        <SearchBar ticker={ticker} onTickerChange={setTicker} onSearch={() => fetchStock()} loading={loading} />

        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-800/85">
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
          <button
            className="rounded-md bg-slate-800 px-3 py-1 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-200 dark:text-slate-900"
            onClick={exportPdfReport}
            disabled={reportLoading || !stockData}
          >
            {reportLoading ? "Exporting..." : "Export PDF Report"}
          </button>
        </div>

        {error && <div className="rounded-md border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}

        <StockSummaryCard summary={stockData?.summary} />
        <KeyInsightsPanel keyInsights={stockData?.key_insights} />
        <MetricsPanel metrics={stockData?.metrics} />
        <PriceChart data={chartData} />
        <InsightsPanel insights={stockData?.insights} />
        <ComparePanel compareData={compareData} />
        <Watchlist symbols={watchlist} onSelect={fetchStock} onRemove={removeFromWatchlist} />
          </>
        )}
      </div>
    </main>
  );
}

export default App;
