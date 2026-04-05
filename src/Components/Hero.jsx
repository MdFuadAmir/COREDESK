// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import LocalTime from "../Utils/LocalTime";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-br 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] px-6 transition-colors duration-500 py-24"
    >
      {/* 🌊 Background Effects */}
      <div className="absolute -top-70 w-112.5 h-112.5 bg-teal-400/20 blur-3xl rounded-full animate-pulse" />

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-slate-800 dark:text-slate-100">
            Manage Your Coaching Center <br />
            <span className="text-teal-500">Effortlessly</span>
          </h1>

          <p className="mt-6 text-slate-600 dark:text-slate-300 text-lg">
            Handle students, teachers, batches, attendance, exams, and notices
            in a clean and modern dashboard built for real-world use.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("register")}
              className="px-6 py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition shadow-lg"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("login")}
              className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
            >
              Login
            </button>
          </div>
        </motion.div>

        {/* RIGHT DASHBOARD PREVIEW */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="w-full max-w-md rounded-2xl 
            bg-slate-50 dark:bg-slate-900 
            shadow-2xl p-5 
            border border-slate-200 dark:border-slate-800"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-xs text-slate-500">CoreDesk</p>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                  Dashboard Overview
                </h3>
              </div>
              <div className="w-9 h-9 rounded-full bg-teal-500"></div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Students", value: "120" },
                { label: "Teachers", value: "8" },
                { label: "Batches", value: "5" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="p-3 rounded-lg bg-slate-200/60 dark:bg-slate-800"
                >
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-slate-100">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Chart */}
            <div className="mb-5">
              <p className="text-sm text-slate-500 mb-2">Attendance</p>
              <div className="flex justify-around gap-6 items-center">
                <div className="flex items-end gap-2 h-24">
                  {[50, 70, 40, 90, 60, 80, 65].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className="w-4 bg-teal-500 rounded"
                    />
                  ))}
                </div>
                <LocalTime/>
              </div>
            </div>

            {/* Table */}
            <div>
              <p className="text-sm text-slate-500 mb-2">Recent Students</p>
              <div className="space-y-2">
                {["Rahim", "Karim", "Sakib"].map((name, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex justify-between text-sm bg-slate-200/60 dark:bg-slate-800 p-2 rounded"
                  >
                    <span className="text-slate-700 dark:text-slate-200">
                      {name}
                    </span>
                    <span className="text-emerald-500">Active</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
