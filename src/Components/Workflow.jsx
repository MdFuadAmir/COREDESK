// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const steps = [
  {
    title: "Create & Setup",
    desc: "Add teachers, students, and create batches for your coaching.",
  },
  {
    title: "Manage Activities",
    desc: "Track attendance, manage classes, and handle daily operations.",
  },
  {
    title: "Monitor Progress",
    desc: "View results, notices, and overall performance easily.",
  },
];

const Workflow = () => {
  return (
    <section
      className="relative py-28 px-6 bg-linear-to-br 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-br 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] overflow-hidden transition-colors duration-500"
    >
      {/* Background Glow */}
      {/* <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-80 h-80 bg-teal-400/30 blur-[120px] rounded-full  animate-[pulse_6s_ease-in-out_infinite]"></div> */}

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100">
            How it <span className="text-teal-500">Work</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            A simple workflow to manage your coaching operations smoothly.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mt-20 relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-0.5 h-full bg-slate-300 dark:bg-slate-700"></div>

          <div className="space-y-16">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`flex items-center justify-between ${
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="w-[45%] p-6 rounded-2xl 
                  bg-slate-50 dark:bg-slate-900 
                  border border-slate-200 dark:border-slate-800 
                  shadow-md hover:shadow-xl transition"
                >
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                </motion.div>

                {/* Center Dot */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-teal-500 text-white font-bold shadow-lg">
                  {i + 1}
                </div>

                {/* Spacer */}
                <div className="w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
