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
  return (
    <div className="h-72 w-full rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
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
