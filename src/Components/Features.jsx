// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const features = [
  {
    title: "Student Management",
    desc: "Organize and manage all student data with ease.",
  },
  {
    title: "Teacher Control",
    desc: "Assign teachers and manage responsibilities smartly.",
  },
  {
    title: "Attendance Tracking",
    desc: "Track daily attendance with real-time updates.",
  },
  {
    title: "Notices System",
    desc: "Send announcements and keep everyone informed.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-28 px-6 bg-linear-to-bl 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-bl 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] overflow-hidden transition-colors duration-500">
      {/* 🔥 Background Glow */}
      {/* <div className="absolute left-0 top-0 w-96 h-96 bg-teal-400/20 blur-3xl rounded-full"></div> */}
     

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 relative z-10">
        {/* LEFT SIDE (Sticky Content) */}
        <div className="md:sticky top-32 h-fit">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100"
          >
            Built for Smart Coaching{" "}
            <span className="text-teal-500">Management</span>
          </motion.h2>

          <p className="mt-5 text-slate-600 dark:text-slate-300">
            A complete system designed to simplify your daily coaching
            operations with clarity and control.
          </p>
        </div>

        {/* RIGHT SIDE (Timeline Features) */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 w-0.5 h-full bg-slate-300 dark:bg-slate-700"></div>

          <div className="space-y-12">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative pl-12"
              >
                {/* Dot */}
                <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-teal-500 shadow-md"></div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-2xl 
                  bg-slate-50 dark:bg-slate-900 
                  border border-slate-200 dark:border-slate-800 
                  shadow-md hover:shadow-xl transition"
                >
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
