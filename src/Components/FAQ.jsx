// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    q: "How does the system work?",
    a: "Admin manages students, teachers and batches while teachers update attendance and students track their progress.",
  },
  {
    q: "Can students access their results?",
    a: "Yes, students can log in anytime to view attendance, results and important notices.",
  },
  {
    q: "Is this system secure?",
    a: "All data is protected with authentication, secure APIs and role-based access control.",
  },
  {
    q: "Can teachers manage classes easily?",
    a: "Teachers can mark attendance, manage students and update results from a simple dashboard.",
  },
  {
    q: "Does it support batch management?",
    a: "Yes, you can create and manage multiple batches with schedules and student assignments.",
  },
  {
    q: "Can admin track performance?",
    a: "Admin gets insights into attendance, class performance and overall system activity.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="relative py-32 px-6 overflow-hidden bg-linear-to-bl 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-bl 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-slate-600 dark:text-slate-400">
            Everything you need to know about the system.
          </p>
        </motion.div>

        {/* FAQ LIST */}
        <div className="mt-16 space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="
                rounded-2xl 
                bg-slate-50/80 dark:bg-[#0f1f1f]/70
                backdrop-blur-xl
                border border-slate-200/50 dark:border-slate-800
                overflow-hidden
              "
            >
              {/* Question */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {faq.q}
                </span>

                {/* Icon */}
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="text-teal-600 text-xl font-bold"
                >
                  +
                </motion.span>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Accent Line */}
              <div className="h-0.5 w-full bg-teal-400/30" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
