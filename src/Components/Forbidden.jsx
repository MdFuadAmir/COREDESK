// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-100 dark:bg-gray-900">
      {/* Background Animation */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-150 h-150 bg-teal-500/10 blur-[160px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, -12, 0],
          opacity: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-center z-10 backdrop-blur-xl bg-white/70 dark:bg-gray-800/60 border border-slate-200 dark:border-gray-700 rounded-2xl p-10 shadow-2xl"
      >
        <h1 className="text-8xl font-bold text-teal-600">403</h1>

        <h2 className="text-2xl mt-4 font-semibold text-slate-800 dark:text-white">
          Access Forbidden
        </h2>

        <p className="text-slate-500 dark:text-gray-400 mt-2">
          You don’t have permission to access this resource.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition"
        >
          Back to Home
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Forbidden;
