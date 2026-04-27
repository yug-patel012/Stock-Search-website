import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PriceChart = ({ data }) => {
  if (!data?.length) {
    return (
      <div className="h-72 w-full rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-400">
        Historical chart will appear after loading stock data.
      </div>
    );
  }

  return (
    <div className="h-72 w-full rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/90">
      <h3 className="mb-4 text-lg font-semibold">Historical Price</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
          <XAxis
            dataKey="timestamp"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => value.slice(0, 10)}
          />
          <YAxis tick={{ fontSize: 12 }} domain={["dataMin - 5", "dataMax + 5"]} />
          <Tooltip labelFormatter={(label) => `Date: ${label}`} />
          <Line type="monotone" dataKey="close" stroke="#22c55e" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
