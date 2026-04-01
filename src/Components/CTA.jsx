// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const CTA = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-32 px-6 overflow-hidden transition-colors duration-500">
      {/* 🌊 Single Background Layer with Transition */}
      <div className="absolute inset-0 -z-10 transition-colors duration-500">
        <div
          className="absolute inset-0 bg-linear-to-br 
          from-teal-100 via-slate-100 to-orange-100 
          dark:from-teal-900 dark:via-slate-900 dark:to-slate-950
          transition-colors duration-500"
        />
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white transition-colors duration-500"
        >
          Start Managing Your Coaching Center Today
        </motion.h2>

        <p className="mt-6 text-slate-600 dark:text-slate-300 transition-colors duration-700">
          Organize students, teachers, batches, attendance and results in one
          powerful dashboard.
        </p>

        <div onClick={()=>navigate('/register')} className="mt-10 flex justify-center gap-4">
          <button className="px-8 py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition">
            Get Started
          </button>

          <button onClick={()=>navigate('/login')} className="px-8 py-3 rounded-xl border border-teal-500 text-teal-700 dark:text-teal-300 hover:bg-teal-500/10 transition">
            Login
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
