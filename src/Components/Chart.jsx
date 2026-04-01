import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Sat", attendance: 60, active: 100, performance: 0 },
  { day: "Sun", attendance: 100, active: 60, performance: 60 },
  { day: "Mon", attendance: 60, active: 100, performance: 0 },
  { day: "Tue", attendance: 100, active: 60, performance: 60 },
  { day: "Wed", attendance: 60, active: 100, performance: 0 },
  { day: "Thu", attendance: 100, active: 60, performance: 60 },
];

const Chart = () => {
  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis dataKey="day" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid #1e293b",
              color: "#fff",
            }}
          />

          <Legend />

          {/* Lines */}
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 3 }}
            isAnimationActive={true}
            animationDuration={1500}
          />

          <Line
            type="monotone"
            dataKey="active"
            stroke="#14b8a6"
            strokeWidth={2}
            dot={{ r: 3 }}
            isAnimationActive={true}
            animationDuration={1500}
          />

          <Line
            type="monotone"
            dataKey="performance"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 3 }}
            isAnimationActive={true}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
