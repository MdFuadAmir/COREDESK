// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const statsData = [
  { label: "Students Managed", value: 1200 },
  { label: "Active Teachers", value: 35 },
  { label: "Classes Conducted", value: 850 },
  { label: "Attendance Accuracy", value: 98 },
];

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const step = value / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  return (
    <section
      className="relative py-28 px-6 overflow-hidden bg-linear-to-br 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-br 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100"
        >
          Trusted Performance Metrics
        </motion.h2>

        <p className="mt-5 text-slate-600 dark:text-slate-400">
          Real-time insights into your coaching center performance.
        </p>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.15 }}
              className="
                rounded-2xl p-6
                bg-slate-50/80 dark:bg-[#0f1f1f]/70
                backdrop-blur-xl
                border border-slate-200/50 dark:border-slate-800
                shadow-md
              "
            >
              <h3 className="text-3xl md:text-4xl font-bold text-teal-600">
                <Counter value={stat.value} />+
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {stat.label}
              </p>

              {/* subtle accent line */}
              <div className="mt-4 h-0.5 w-full bg-teal-400/30 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
