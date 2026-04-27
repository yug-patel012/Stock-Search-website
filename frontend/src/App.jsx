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

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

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
    <main className="min-h-screen text-slate-100 transition-colors">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 p-5 md:p-8">
        <header className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-xl shadow-black/30 backdrop-blur-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600">Signal desk / v1</p>
              <h1 className="text-3xl font-black tracking-tight md:text-4xl">Market Signal Studio</h1>
              <p className="text-sm text-slate-300">Distinct equity analytics dashboard blending quant metrics with decision-ready narratives.</p>
            </div>
          </div>
        </header>

        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-2 shadow-sm backdrop-blur">
          <button
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${activeView === "dashboard" ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white" : "bg-slate-800 text-slate-200"}`}
            onClick={() => setActiveView("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${activeView === "methodology" ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white" : "bg-slate-800 text-slate-200"}`}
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

            <section className="rounded-3xl border border-slate-700 bg-slate-900/60 p-4 shadow-lg backdrop-blur-2xl">
              <div className="flex flex-wrap items-center gap-2">
                {periods.map((item) => (
                  <button
                    key={item}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold ${item === period ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md shadow-cyan-500/30" : "bg-slate-800 text-slate-200"}`}
                    onClick={() => setPeriod(item)}
                  >
                    {item}
                  </button>
                ))}
                <button className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/30" onClick={addToWatchlist}>
                  Add Watchlist
                </button>
                <button className="rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/30" onClick={loadComparison}>
                  Compare
                </button>
                <button
                  className="rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={exportPdfReport}
                  disabled={reportLoading || !stockData}
                >
                  {reportLoading ? "Exporting..." : "PDF Report"}
                </button>
              </div>
            </section>

            {error && <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 font-medium text-rose-700">{error}</div>}

            <StockSummaryCard summary={stockData?.summary} />
            <KeyInsightsPanel keyInsights={stockData?.key_insights} />
            <MetricsPanel metrics={stockData?.metrics} />

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-8">
                <PriceChart data={chartData} />
              </div>
              <div className="space-y-4 xl:col-span-4">
                <Watchlist symbols={watchlist} onSelect={fetchStock} onRemove={removeFromWatchlist} />
                <ComparePanel compareData={compareData} />
              </div>
            </div>

            <InsightsPanel insights={stockData?.insights} />
          </>
        )}
      </div>
    </main>
  );
}

export default App;
