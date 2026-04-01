// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-100 dark:bg-gray-900">
      {/* Soft Pulsing Glow */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-125 h-125 bg-teal-400/25 blur-[150px] rounded-full"
      />

      {/* Floating Card */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 1, -1, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-center z-10 backdrop-blur-xl bg-white/70 dark:bg-gray-800/60 border border-slate-200 dark:border-gray-700 rounded-2xl p-10 shadow-2xl"
      >
        <h1 className="text-8xl font-bold text-teal-600">500</h1>

        <h2 className="text-2xl mt-4 font-semibold text-slate-800 dark:text-white">
          Something Went Wrong
        </h2>

        <p className="text-slate-500 dark:text-gray-400 mt-2">
          Please try again later.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition"
        >
          Retry
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
