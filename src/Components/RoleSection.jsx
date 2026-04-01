// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaUserShield,
  FaChalkboardTeacher,
  FaUserGraduate,
} from "react-icons/fa";

const roles = [
  {
    title: "Admin",
    desc: "Full control over students, teachers, batches, attendance and system settings.",
    icon: <FaUserShield />,
    points: [
      "Manage Users",
      "Control Batches",
      "View Analytics",
      "System Settings",
    ],
    gradient: "from-indigo-500/20 to-purple-500/20",
    iconBg: "from-indigo-500 to-purple-500",
  },
  {
    title: "Teacher",
    desc: "Handle attendance, manage classes and track student performance easily.",
    icon: <FaChalkboardTeacher />,
    points: [
      "Mark Attendance",
      "Manage Students",
      "Add Results",
      "View Schedule",
    ],
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconBg: "from-emerald-500 to-teal-500",
  },
  {
    title: "Student",
    desc: "Stay updated with attendance, results, notices and class activities.",
    icon: <FaUserGraduate />,
    points: [
      "View Attendance",
      "Check Results",
      "See Notices",
      "Track Progress",
    ],
    gradient: "from-orange-500/20 to-amber-500/20",
    iconBg: "from-orange-500 to-amber-500",
  },
];

const RoleSection = () => {
  return (
    <section
      className="relative py-32 px-6 bg-linear-to-br 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-br 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100"
        >
          Built for Every Role
        </motion.h2>

        <p className="mt-5 text-slate-600 dark:text-slate-400">
          Dedicated experiences for Admin, Teacher and Student — all aligned
          with real coaching workflows.
        </p>

        {/* Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {roles.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.2 }}
              className={`rounded-3xl p-px bg-linear-to-r ${role.gradient} shadow-lg`}
            >
              <div className="rounded-3xl p-8 h-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl text-left">
                {/* Icon */}
                <div
                  className={`text-2xl mb-5 inline-flex p-4 rounded-2xl text-white bg-linear-to-r ${role.iconBg}`}
                >
                  {role.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                  {role.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  {role.desc}
                </p>

                {/* Points */}
                <ul className="mt-6 space-y-2">
                  {role.points.map((p, idx) => (
                    <li
                      key={idx}
                      className="text-sm flex items-center gap-2 text-slate-500 dark:text-slate-400"
                    >
                      <span className="text-green-500">✔</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleSection;
