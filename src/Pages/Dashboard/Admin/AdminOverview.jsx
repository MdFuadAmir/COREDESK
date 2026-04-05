// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaMoneyBillWave,
  FaLayerGroup,
} from "react-icons/fa";
import AttendanceChart from "./AttendanceChart";

const AdminOverview = () => {
  const stats = [
    {
      title: "Total Students",
      value: "120",
      icon: <FaUsers />,
    },
    {
      title: "Total Teachers",
      value: "8",
      icon: <FaChalkboardTeacher />,
    },
    {
      title: "Total Batches",
      value: "5",
      icon: <FaLayerGroup />,
    },
    {
      title: "Monthly Revenue",
      value: "৳45,000",
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-8 transition-colors duration-500">
      {/* ===== Header ===== */}
      <div>
        <h1 className="text-2xl font-bold text-teal-500">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-slate-600 dark:text-gray-400">
          Overview of your coaching system
        </p>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="
              p-5 rounded-2xl 
              bg-white/70 dark:bg-[#0b1c1c]/80
              backdrop-blur-xl
              border border-white/20 dark:border-white/10
              shadow-lg
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-gray-400">
                  {item.title}
                </p>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                  {item.value}
                </h2>
              </div>

              <div className="text-teal-500 text-2xl">
                {item.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ===== Recent Activity + Fees ===== */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Students */}
        <div
          className="
          p-5 rounded-2xl 
          bg-white/70 dark:bg-[#0b1c1c]/80
          backdrop-blur-xl
          border border-white/20 dark:border-white/10
        "
        >
          <h3 className="font-semibold mb-4 text-slate-700 dark:text-white">
            Recent Students
          </h3>

          <div className="space-y-3">
            {["Rahim", "Karim", "Sakib"].map((name, i) => (
              <div
                key={i}
                className="flex justify-between p-2 rounded bg-slate-200/60 dark:bg-slate-800"
              >
                <span className="text-slate-700 dark:text-gray-200">
                  {name}
                </span>
                <span className="text-emerald-500 text-sm">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Fees Overview */}
        <div
          className="
          p-5 rounded-2xl 
          bg-white/70 dark:bg-[#0b1c1c]/80
          backdrop-blur-xl
          border border-white/20 dark:border-white/10
        "
        >
          <h3 className="font-semibold mb-4 text-slate-700 dark:text-white">
            Fees Overview
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-gray-400">
                Paid (Online)
              </span>
              <span className="text-emerald-500 font-semibold">
                ৳25,000
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-gray-400">
                Paid (Offline)
              </span>
              <span className="text-emerald-500 font-semibold">
                ৳15,000
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-gray-400">
                Due
              </span>
              <span className="text-red-500 font-semibold">
                ৳5,000
              </span>
            </div>
          </div>
        </div>
      </div>
      <AttendanceChart />
    </div>
  );
};

export default AdminOverview;