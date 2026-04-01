// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import Logo from "../Utils/Logo";

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-10 px-6 overflow-hidden transition-colors duration-500">
      {/* 🌊 Background */}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-br 
        from-slate-100 via-teal-50 to-slate-200
        dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500
      "
      />

      <div className="max-w-6xl mx-auto">
        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <Logo />
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              A modern coaching management system to organize students,
              teachers, batches, and performance — all in one place.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Product
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="hover:text-teal-600 cursor-pointer">Features</li>
              <li className="hover:text-teal-600 cursor-pointer">Dashboard</li>
              <li className="hover:text-teal-600 cursor-pointer">Pricing</li>
              <li className="hover:text-teal-600 cursor-pointer">Updates</li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Company
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="hover:text-teal-600 cursor-pointer">About</li>
              <li className="hover:text-teal-600 cursor-pointer">Contact</li>
              <li className="hover:text-teal-600 cursor-pointer">Careers</li>
              <li className="hover:text-teal-600 cursor-pointer">Privacy</li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Connect
            </h4>

            <div className="mt-4 flex gap-3">
              {[FaFacebookF, FaGithub, FaLinkedinIn].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl 
                    bg-slate-200 dark:bg-slate-800 
                    text-slate-700 dark:text-slate-300 
                    hover:text-white hover:bg-teal-600 transition cursor-pointer"
                >
                  <Icon size={16} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-16 h-px w-full bg-slate-300/60 dark:bg-slate-700/60" />

        {/* BOTTOM */}
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p>© 2026 Md Fuad Amir. All rights reserved.</p>

          <div className="flex gap-6">
            <span className="hover:text-teal-600 cursor-pointer">Terms</span>
            <span className="hover:text-teal-600 cursor-pointer">Privacy</span>
            <span className="hover:text-teal-600 cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
