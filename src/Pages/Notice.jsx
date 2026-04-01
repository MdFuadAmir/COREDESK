// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const notices = [
  {
    title: "Class Schedule Updated",
    date: "March 28, 2026",
    desc: "New class schedule for Batch A has been updated. Please check your dashboard.",
  },
  {
    title: "Monthly Exam Notice",
    date: "March 25, 2026",
    desc: "The monthly exam will be held next week. Prepare accordingly.",
  },
  {
    title: "Holiday Announcement",
    date: "March 20, 2026",
    desc: "Coaching will remain closed for 2 days due to public holiday.",
  },
  {
    title: "New Batch Enrollment",
    date: "March 18, 2026",
    desc: "Admissions are now open for the new academic batch.",
  },
];

const Notice = () => {
  return (
    <div className="min-h-screen bg-slate-200 dark:bg-gray-900 text-slate-800 dark:text-slate-300 px-6 py-24 transition-colors duration-500">
      {/* 🌊 Header */}
      <div className="text-center mb-16 relative">
        <div className="absolute w-100 h-100 bg-teal-400/20 blur-[120px] rounded-full left-1/2 -translate-x-1/2 -top-32"></div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold relative z-10"
        >
          Latest <span className="text-teal-500">Notices</span>
        </motion.h1>

        <p className="mt-4 text-slate-600 dark:text-gray-400 relative z-10">
          Stay updated with announcements, exams, schedules, and more.
        </p>
      </div>

      {/* 📢 Notice Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {notices.map((notice, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl p-6 backdrop-blur-lg 
            bg-slate-300/60 dark:bg-gray-800/60 
            border border-slate-300 dark:border-gray-700 
            shadow-lg"
          >
            {/* Title */}
            <h3 className="text-xl font-semibold text-teal-500">
              {notice.title}
            </h3>

            {/* Date */}
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
              {notice.date}
            </p>

            {/* Description */}
            <p className="mt-4 text-slate-700 dark:text-gray-300">
              {notice.desc}
            </p>

            {/* Action */}
            <button className="mt-5 text-sm text-teal-600 hover:underline">
              Read More →
            </button>
          </motion.div>
        ))}
      </div>

      {/* 📌 CTA */}
      <div className="mt-20 text-center">
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="inline-block px-8 py-6 rounded-2xl 
          bg-slate-300/70 dark:bg-gray-800/70 
          border border-slate-300 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-2">Want instant updates?</h3>
          <p className="text-slate-600 dark:text-gray-400 mb-4">
            Login to your dashboard and never miss any notice.
          </p>

          <button className="px-5 py-2 rounded-lg bg-teal-500 text-slate-100 hover:bg-teal-600 transition">
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Notice;
