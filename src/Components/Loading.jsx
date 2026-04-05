// components/Loading.jsx

// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-100 dark:bg-[#0b1c1c] relative overflow-hidden">
      
      {/* 🌊 Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-400/30 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/20 blur-[140px] rounded-full"></div>
      </div>

      {/* 🔄 Loader Content */}
      <div className="relative z-10 flex flex-col items-center gap-4">

        {/* Spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-14 h-14 border-4 border-teal-500 border-t-transparent rounded-full"
        ></motion.div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1.2, repeatType: "reverse" }}
          className="text-sm text-slate-600 dark:text-gray-300"
        >
          Loading, please wait...
        </motion.p>
      </div>
    </div>
  );
};

export default Loading;