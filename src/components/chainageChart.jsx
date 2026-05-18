import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function ChainageChart({ rows }) {
  return (
    <div className="h-[420px] w-full rounded-3xl bg-white border border-slate-200 p-5">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rows}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="chainage" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="depth"
            stroke="#64748b"
            fill="#cbd5e1"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}