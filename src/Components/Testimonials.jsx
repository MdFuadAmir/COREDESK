// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahim Uddin",
    role: "Coaching Owner",
    text: "Attendance, batches, and student tracking are now fully organized. This system improved our daily workflow significantly.",
  },
  {
    name: "Karim Ahmed",
    role: "Teacher",
    text: "Managing students and marking attendance has become fast and efficient. Everything is centralized in one dashboard.",
  },
  {
    name: "Sumi Akter",
    role: "Student",
    text: "I can easily view my results, attendance, and notices anytime. Very user-friendly experience.",
  },
];

const TestimonialSection = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-linear-to-bl 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-bl 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500">
      {/* 🌊 Gradient Background (Light + Dark) */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-linear-to-br from-slate-100 via-indigo-50 to-slate-200 dark:from-[#020617] dark:via-[#0f172a] dark:to-[#020617] transition-colors duration-500
        "
        />
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100"
        >
          What People Say
        </motion.h2>

        <p className="mt-5 text-slate-600 dark:text-slate-400">
          Trusted by coaching owners, teachers, and students.
        </p>

        {/* Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.2 }}
              className="
                relative p-px rounded-3xl
                bg-linear-to-r from-teal-400/60 via-white/40 to-orange-400/60
                dark:from-teal-500/40 dark:via-slate-800/40 dark:to-orange-500/40
                shadow-xl
              "
            >
              <div
                className="
                rounded-3xl p-8 h-full text-left backdrop-blur-xl
                bg-white/80 dark:bg-slate-900/70
                border border-slate-200/50 dark:border-slate-700/40
                transition-colors duration-500
              "
              >
                <FaQuoteLeft className="text-teal-500 text-xl mb-4" />

                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  “{t.text}”
                </p>

                <div className="mt-6">
                  <h4 className="font-semibold text-slate-800 dark:text-white">
                    {t.name}
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
