import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../Utils/Logo";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router";
import useAuth from "../Hooks/useAuth";
import toast from "react-hot-toast";

const menuData = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Notice", path: "/notice" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const [openMobile, setOpenMobile] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  const navigate = useNavigate();

  const handleLogOut = () => {
    logout()
      .then(() => {
        toast.success("LogOut Successfully !");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-[#020617]/70 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuData.map((menu, i) => (
            <button
              key={i}
              onClick={() => navigate(menu.path)}
              className="text-slate-700 dark:text-slate-300 hover:text-teal-600 transition"
            >
              {menu.name}
            </button>
          ))}
        </div>

        {/* 🧑 Profile Dropdown (Desktop Only) */}
        <div className="hidden md:flex items-center gap-4 relative">
          {user ? (
            <div
              className="relative"
              onMouseEnter={() => setOpenProfile(true)}
              onMouseLeave={() => setOpenProfile(false)}
            >
              <img
                src={user?.photoURL || assets?.profile}
                alt=""
                className="w-10 h-10 rounded-full cursor-pointer border-2 border-teal-500"
              />

              <AnimatePresence>
                {openProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-48 rounded-xl 
                    bg-slate-300/80 dark:bg-gray-800/80 backdrop-blur-lg
                    border border-slate-300 dark:border-gray-700 shadow-lg p-3"
                  >
                    <div className="flex flex-col gap-2 text-sm space-y-3">
                      <button
                        onClick={() => navigate("dashboard")}
                        className="text-left hover:text-teal-600 dark:text-white"
                      >
                        Dashboard
                      </button>

                      <button
                        onClick={() => navigate("profile")}
                        className="text-left hover:text-teal-600 dark:text-white"
                      >
                        Profile
                      </button>

                      <button
                        onClick={() => navigate("settings")}
                        className="text-left hover:text-teal-600 dark:text-white"
                      >
                        Settings
                      </button>

                      <div className="border-t border-slate-300 dark:border-gray-700 my-2"></div>

                      <button
                        onClick={handleLogOut}
                        className="text-left text-red-500 hover:opacity-80"
                      >
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button onClick={() => navigate("/login")}>
              <img
                src={assets?.profile}
                alt=""
                className="w-10 h-10 rounded-full cursor-pointer border-2 border-teal-500"
              />
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-700 dark:text-white"
          onClick={() => setOpenMobile(!openMobile)}
        >
          {openMobile ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {openMobile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden px-6 pb-6 bg-slate-200 dark:bg-gray-900 border-t border-slate-300 dark:border-gray-700"
          >
            <div className="flex flex-col gap-4 mt-4">
              {menuData.map((menu, i) => (
                <button
                  key={i}
                  onClick={() => {
                    navigate(menu.path);
                    setOpenMobile(false);
                  }}
                  className="text-left text-slate-700 dark:text-slate-300"
                >
                  {menu.name}
                </button>
              ))}

              {/* 🔐 Mobile Auth Section */}
              <div className="border-t border-slate-300 dark:border-gray-700 pt-4 flex flex-col gap-3">
                {user ? (
                  <>
                    <button onClick={() => navigate("/dashboard")}>
                      Dashboard
                    </button>

                    <button onClick={() => navigate("/profile")}>
                      Profile
                    </button>

                    <button onClick={handleLogOut} className="text-red-500">
                      Logout
                    </button>
                  </>
                ) : (
                  <button onClick={() => navigate("/login")}>Login</button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
