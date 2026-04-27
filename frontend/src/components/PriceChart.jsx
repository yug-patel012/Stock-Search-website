import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PriceChart = ({ data }) => {
  const axisTickStyle = { fontSize: 12, fill: "#cbd5e1", fontWeight: 600 };

  if (!data?.length) {
    return (
      <div className="h-72 w-full rounded-3xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300 shadow-md">
        Historical chart will appear after loading stock data.
      </div>
    );
  }

  return (
    <div className="h-72 w-full rounded-3xl border border-slate-700 bg-slate-900/70 p-4 shadow-md">
      <h3 className="mb-4 text-lg font-semibold">Historical Price Flow</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="priceArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#64748b" opacity={0.32} />
          <XAxis
            dataKey="timestamp"
            tick={axisTickStyle}
            tickLine={false}
            axisLine={{ stroke: "#94a3b8", opacity: 0.7 }}
            tickFormatter={(value) => value.slice(0, 10)}
          />
          <YAxis
            tick={axisTickStyle}
            tickLine={false}
            axisLine={{ stroke: "#94a3b8", opacity: 0.7 }}
            domain={["dataMin - 3", "dataMax + 3"]}
          />
          <Tooltip
            labelFormatter={(label) => `Date: ${label}`}
            formatter={(value) => [`$${Number(value).toFixed(2)}`, "Close"]}
            contentStyle={{ borderRadius: "12px", border: "1px solid #334155", background: "#0f172a", color: "#e2e8f0" }}
          />
          <Area type="monotone" dataKey="close" stroke="none" fill="url(#priceArea)" />
          <Line type="monotone" dataKey="close" stroke="#22d3ee" strokeWidth={3} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
