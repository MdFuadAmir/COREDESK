import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import Logo from "../Utils/Logo";

const menuData = [
  {
    title: "Platform",
    items: [
      { name: "Dashboard", desc: "Overview of students & activities" },
      { name: "Analytics", desc: "Insights & performance reports" },
      { name: "Notifications", desc: "System alerts & updates" },
      { name: "Settings", desc: "System preferences & configs" },
      { name: "Profile", desc: "User account management" },
      { name: "Reports", desc: "Detailed reports & summaries" },
    ],
  },
  {
    title: "Management",
    items: [
      { name: "Students", desc: "Manage student records" },
      { name: "Teachers", desc: "Assign and manage teachers" },
      { name: "Batches", desc: "Group students into batches" },
      { name: "Classes", desc: "Organize class schedules" },
      { name: "Subjects", desc: "Manage syllabus & subjects" },
      { name: "Enrollments", desc: "Admissions & registrations" },
    ],
  },
  {
    title: "Academic",
    items: [
      { name: "Attendance", desc: "Track student attendance" },
      { name: "Results", desc: "Manage exam results" },
      { name: "Exams", desc: "Create & schedule exams" },
      { name: "Assignments", desc: "Homework & tasks" },
      { name: "Grading", desc: "Evaluate performance" },
      { name: "Progress", desc: "Track student growth" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Messages", desc: "Internal messaging system" },
      { name: "Announcements", desc: "Broadcast notices" },
      { name: "Parent Portal", desc: "Connect with parents" },
      { name: "SMS/Email", desc: "Automated notifications" },
      { name: "Feedback", desc: "Collect feedback" },
      { name: "Support", desc: "Help & support center" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Timetable", desc: "Class scheduling" },
      { name: "Calendar", desc: "Events & schedule" },
      { name: "Fee Management", desc: "Handle payments" },
      { name: "Library", desc: "Manage resources" },
      { name: "Documents", desc: "File storage system" },
      { name: "Integrations", desc: "Third-party tools" },
    ],
  },
];

const Navbar = () => {
  const [openMobile, setOpenMobile] = useState(false);
  const [active, setActive] = useState(null);

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-[#020617]/70 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {menuData.map((menu, i) => (
            <div
              key={i}
              className="relative"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-teal-600">
                {menu.title}
                <FiChevronDown size={14} />
              </div>

              {/* Mega Menu */}
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute top-10 left-0 w-110 p-6 rounded-2xl 
                    bg-white dark:bg-slate-900 
                    shadow-2xl border border-slate-200 dark:border-slate-700"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {menu.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition"
                        >
                          <p className="font-medium text-slate-800 dark:text-white">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-slate-700 dark:text-slate-300 hover:text-teal-600">
            Login
          </button>
          <button className="px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpenMobile(!openMobile)}
        >
          {openMobile ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {openMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden px-6 pb-6 bg-white dark:bg-[#020617]"
          >
            {menuData.map((menu, i) => (
              <div key={i} className="mb-4">
                <p className="font-semibold text-slate-800 dark:text-white">
                  {menu.title}
                </p>

                <div className="mt-2 space-y-2 pl-3">
                  {menu.items.map((item, idx) => (
                    <p
                      key={idx}
                      className="text-sm text-slate-600 dark:text-slate-300"
                    >
                      {item.name}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-4 space-y-2">
              <button className="w-full text-left">Login</button>
              <button className="w-full py-2 bg-teal-600 text-white rounded-lg">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
