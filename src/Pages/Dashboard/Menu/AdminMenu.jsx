import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaUserShield, FaUsers, FaBook, FaChevronDown } from "react-icons/fa";
import MenuItems from "./MenuItems";
import { useLocation } from "react-router";

const AdminMenu = ({ onClick }) => {
  const [open, setOpen] = useState(null);
  const location = useLocation();

  const toggle = (name) => {
    setOpen(open === name ? null : name);
  };
  useEffect(() => {
    const path = location.pathname;

    const userRoutes = [
      "manage-teachers",
      "manage-students",
      "manage-moderators",
      "manage-admins",
    ];

    const academicRoutes = [
      "manage-classes",
      "manage-subjects",
      "manage-batches",
      "assign-teacher",
      "schedule",
      "attendance",
      "exams",
      "results",
      "manage-groups",
    ];

    if (userRoutes.some((route) => path.includes(route))) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen("users");
    } else if (academicRoutes.some((route) => path.includes(route))) {
      setOpen("academic");
    } else {
      setOpen(null);
    }
  }, [location.pathname]);

  return (
    <div className="p-2">
      <ul className="space-y-3">
        {/* 🏠 Dashboard */}
        <MenuItems
          label={"Admin Dashboard"}
          to={"/dashboard"}
          icon={FaUserShield}
          onClick={onClick}
        />

        {/* 👥 USERS DROPDOWN */}
        <div>
          <button
            onClick={() => toggle("users")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <div className="flex items-center gap-2">
              <FaUsers />
              <span>Manage Users</span>
            </div>

            <FaChevronDown
              className={`transition ${open === "users" ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {open === "users" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="ml-5 mt-2 space-y-2 overflow-hidden"
              >
                <MenuItems
                  label={"Manage Teachers"}
                  to={"/dashboard/manage-teachers"}
                  onClick={onClick}
                />
                <MenuItems
                  label={"Manage Students"}
                  to={"/dashboard/manage-students"}
                  onClick={onClick}
                />
                <MenuItems
                  label={"Manage Moderator"}
                  to={"/dashboard/manage-moderators"}
                  onClick={onClick}
                />
                <MenuItems
                  label={"Manage Admins"}
                  to={"/dashboard/manage-admins"}
                  onClick={onClick}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 📚 ACADEMIC DROPDOWN */}
        <div>
          <button
            onClick={() => toggle("academic")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <div className="flex items-center gap-2">
              <FaBook />
              <span>Academic</span>
            </div>

            <FaChevronDown
              className={`transition ${
                open === "academic" ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {open === "academic" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="ml-5 mt-2 space-y-2 overflow-hidden"
              >
                <MenuItems
                  label="Classes"
                  to="/dashboard/manage-classes"
                  onClick={onClick}
                />
                <MenuItems
                  label="Groups"
                  to="/dashboard/manage-groups"
                  onClick={onClick}
                />
                <MenuItems
                  label="Subjects"
                  to="/dashboard/manage-subjects"
                  onClick={onClick}
                />

                <MenuItems
                  label="Batches"
                  to="/dashboard/manage-batches"
                  onClick={onClick}
                />
                <MenuItems
                  label="Assign Teacher"
                  to="/dashboard/assign-teacher"
                  onClick={onClick}
                />
                <MenuItems
                  label="Schedule"
                  to="/dashboard/schedule"
                  onClick={onClick}
                />
                <MenuItems
                  label="Attendance"
                  to="/dashboard/attendance"
                  onClick={onClick}
                />
                <MenuItems
                  label="Exams"
                  to="/dashboard/exams"
                  onClick={onClick}
                />
                <MenuItems
                  label="Results"
                  to="/dashboard/results"
                  onClick={onClick}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <MenuItems label="Fees" to="/dashboard/manage-fees" onClick={onClick} />
        <MenuItems
          label="Notice"
          to="/dashboard/manage-notice"
          onClick={onClick}
        />

        <MenuItems label="Reports" to="/dashboard/reports" onClick={onClick} />

        <MenuItems label="Gallery" to="/dashboard/gallery" onClick={onClick} />
      </ul>
    </div>
  );
};

export default AdminMenu;
