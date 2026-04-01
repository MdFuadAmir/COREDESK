// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Chart from "./Chart";

const Bento = () => {
  return (
    <section className="relative py-28 px-6 bg-linear-to-bl 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-bl 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] overflow-hidden transition-colors duration-500">
      {/* Background Glow */}
      {/* <div className="absolute top-1/2 -translate-y-1/2 -left-60 w-80 h-120 bg-teal-400/20 blur-3xl rounded-full"></div>
      <div className="absolute top-1/2 -translate-y-1/2 -right-60 w-80 h-120 bg-orange-400/20 blur-3xl rounded-full"></div> */}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100">
            Powerful Features, Smartly Designed
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Everything you need to manage your coaching center — beautifully
            organized.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[180px]">
          {/* BIG CARD WITH LINE CHART */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 row-span-2 p-6 rounded-3xl 
            bg-slate-50 dark:bg-slate-900 
            border border-slate-200 dark:border-slate-800 
            shadow-lg flex flex-col"
          >
            <div className="mb-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                Student & Teacher Analytics
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm">
                Track attendance, active students, and overall performance with
                real-time insights.
              </p>
            </div>

            {/* LINE CHART */}
            <div className="flex-1">
              <Chart />
            </div>
          </motion.div>

          {/* Attendance */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Attendance Tracking
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Monitor daily attendance across all batches with accuracy.
              </p>
            </div>

            <div className="space-y-2 mt-3">
              {[85, 70, 92].map((val, i) => (
                <div
                  key={i}
                  className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${val}%` }}
                    transition={{ delay: i * 0.2 }}
                    className="h-2 bg-teal-500 rounded"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Batch */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Batch Management
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Organize students into structured batches for better control.
              </p>
            </div>

            <div className="text-xs mt-3 space-y-1 text-slate-600 dark:text-slate-400">
              <p>Class 10 → 32 Students</p>
              <p>Class 9 → 28 Students</p>
              <p>Class 8 → 25 Students</p>
            </div>
          </motion.div>

          {/* Exam */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Exam & Results
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Analyze student performance with real-time exam reports.
              </p>
            </div>

            <div className="flex items-center justify-center mt-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full"
              />
            </div>
          </motion.div>

          {/* Notice */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between"
          >
            <div>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Notice System
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Share updates and announcements instantly with students.
              </p>
            </div>

            <div className="text-xs mt-3 space-y-1 text-slate-600 dark:text-slate-400">
              <p>📢 Exam on Monday</p>
              <p>📢 New batch starting</p>
              <p>📢 Holiday notice</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Bento;
