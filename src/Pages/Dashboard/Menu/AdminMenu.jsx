import { useState } from "react";
import { NavLink, useLocation } from "react-router";

const AdminMenu = ({ closedware }) => {
  const [open, setOpen] = useState(null);
  const location = useLocation();

  // 🔥 helper function
  const isActiveGroup = (paths) => {
    return paths.some((p) => location.pathname.includes(p));
  };

  const toggle = (name) => {
    setOpen(open === name ? null : name);
  };

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-sm transition ${
      isActive
        ? "bg-teal-500 text-white"
        : "hover:bg-slate-300 dark:hover:bg-gray-700 text-slate-700 dark:text-gray-300"
    }`;


  return (
    <ul className="space-y-3">

      {/* 🏠 OVERVIEW */}
      <NavLink
        to="/dashboard/admin"
        onClick={closedware}
        className={({ isActive }) =>
          `block px-4 py-2 rounded-lg font-medium ${
            isActive
              ? "bg-teal-500 text-white"
              : "hover:bg-slate-300 dark:hover:bg-gray-700"
          }`
        }
      >
        Dashboard Overview
      </NavLink>

      {/* 👥 USER MANAGEMENT */}
      <div>

        <button
          onClick={() => toggle("users")}
          className="w-full text-left px-4 py-2 font-medium hover:text-teal-500"
        >
          Manage Users
        </button>

        {(open === "users" ||
          isActiveGroup(["manage-teachers", "manage-students", "manage-admin"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/manage-admin" onClick={closedware} className={linkClass}>
              Manage Admin
            </NavLink>
            <NavLink to="/dashboard/manage-teachers" onClick={closedware} className={linkClass}>
              Manage Teachers
            </NavLink>
            <NavLink to="/dashboard/manage-students" onClick={closedware} className={linkClass}>
              Manage Students
            </NavLink>
          </div>
        )}
      </div>

      {/* 🏫 ACADEMIC MANAGEMENT */}
      <div>
    
        <button onClick={() => toggle("academic")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Academic Management
        </button>

        {(open === "academic" ||
          isActiveGroup(["classes", "subjects", "batches"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/classes" onClick={closedware} className={linkClass}>
              Manage Classes
            </NavLink>
            <NavLink to="/dashboard/subjects" onClick={closedware} className={linkClass}>
              Manage Subjects
            </NavLink>
            <NavLink to="/dashboard/batches" onClick={closedware} className={linkClass}>
              Create Batches
            </NavLink>
            <NavLink to="/dashboard/assign-students" onClick={closedware} className={linkClass}>
              Assign Students
            </NavLink>
            <NavLink to="/dashboard/assign-teachers" onClick={closedware} className={linkClass}>
              Assign Teachers
            </NavLink>
          </div>
        )}
      </div>

      {/* 📅 SCHEDULE */}
      <div>
 
        <button onClick={() => toggle("schedule")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Schedule Management
        </button>

        {(open === "schedule" ||
          isActiveGroup(["class-schedule", "exam-schedule"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/class-schedule" onClick={closedware} className={linkClass}>
              Class Schedule
            </NavLink>
            <NavLink to="/dashboard/exam-schedule" onClick={closedware} className={linkClass}>
              Exam Schedule
            </NavLink>
            <NavLink to="/dashboard/routine" onClick={closedware} className={linkClass}>
              Routine Management
            </NavLink>
          </div>
        )}
      </div>

      {/* 📢 COMMUNICATION */}
      <div>

        <button onClick={() => toggle("communication")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Notices & Messaging
        </button>

        {(open === "communication" ||
          isActiveGroup(["notices", "announcements"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/notices" onClick={closedware} className={linkClass}>
              Notice Board
            </NavLink>
            <NavLink to="/dashboard/announcements" onClick={closedware} className={linkClass}>
              Announcements
            </NavLink>
            <NavLink to="/dashboard/messages" onClick={closedware} className={linkClass}>
              Messaging System
            </NavLink>
          </div>
        )}
      </div>

      {/* 💰 FINANCE */}
      <div>
      
        <button onClick={() => toggle("finance")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Fee Management
        </button>

        {(open === "finance" ||
          isActiveGroup(["fees", "payments"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/fees" onClick={closedware} className={linkClass}>
              Student Fees
            </NavLink>
            <NavLink to="/dashboard/payments" onClick={closedware} className={linkClass}>
              Payment Tracking
            </NavLink>
            <NavLink to="/dashboard/dues" onClick={closedware} className={linkClass}>
              Due Management
            </NavLink>
          </div>
        )}
      </div>

      {/* 📈 REPORTS */}
      <div>
     
        <button onClick={() => toggle("reports")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Reports & Analytics
        </button>

        {(open === "reports" ||
          isActiveGroup(["reports", "analytics"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/student-reports" onClick={closedware} className={linkClass}>
              Student Reports
            </NavLink>
            <NavLink to="/dashboard/attendance-reports" onClick={closedware} className={linkClass}>
              Attendance Reports
            </NavLink>
            <NavLink to="/dashboard/analytics" onClick={closedware} className={linkClass}>
              Performance Analytics
            </NavLink>
          </div>
        )}
      </div>

      {/* 🧾 CMS */}
      <div>
       
        <button onClick={() => toggle("cms")} className="w-full text-left px-4 py-2 font-medium hover:text-teal-500">
          Content Management
        </button>

        {(open === "cms" ||
          isActiveGroup(["gallery", "blogs"])) && (
          <div className="ml-4 mt-2 space-y-2">
            <NavLink to="/dashboard/manage-content" onClick={closedware} className={linkClass}>
              Website Content
            </NavLink>
            <NavLink to="/dashboard/manage-gallery" onClick={closedware} className={linkClass}>
              Gallery
            </NavLink>
            <NavLink to="/dashboard/manage-blogs" onClick={closedware} className={linkClass}>
              Blogs
            </NavLink>
          </div>
        )}
      </div>

    </ul>
  );
};

export default AdminMenu;