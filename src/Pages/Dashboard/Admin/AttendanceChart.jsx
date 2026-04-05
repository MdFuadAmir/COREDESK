import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Sat", attendance: 40, revenue: 4000 },
  { name: "Sun", attendance: 60, revenue: 6000 },
  { name: "Mon", attendance: 50, revenue: 5000 },
  { name: "Tue", attendance: 80, revenue: 8000 },
  { name: "Wed", attendance: 70, revenue: 7000 },
  { name: "Thu", attendance: 90, revenue: 9000 },
  { name: "Fri", attendance: 65, revenue: 6500 },
];

const AttendanceChart = () => {
  return (
    <div
      className="
      p-5 rounded-2xl 
      bg-white/70 dark:bg-[#0b1c1c]/80
      backdrop-blur-xl
      border border-white/20 dark:border-white/10
    "
    >
      <h3 className="font-semibold mb-4 text-slate-700 dark:text-white">
        Weekly Attendance & Revenue
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />
          <YAxis />

          <Tooltip />

          {/* Attendance Line */}
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#14b8a6"
            strokeWidth={3}
          />

          {/* Revenue Line */}
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;