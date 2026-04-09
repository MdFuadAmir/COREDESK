import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";
import About from "../Pages/About";
import Notice from "../Pages/Notice";
import Gallery from "../Pages/Gallery";
import Contact from "../Components/Contact";
import DashboardLayout from "../Layouts/DashboardLayout";
import RoleRedirect from "../Pages/Dashboard/RoleRedirect/RoleRedirect";
import RoleGuard from "./RoleGuard";
import ManageTeachers from "../Pages/Dashboard/Admin/ManageTeachers";
import ManageStudents from "../Pages/Dashboard/Admin/ManageStudents";
import ManageModerators from "../Pages/Dashboard/Admin/ManageModerators";
import ManageAdmins from "../Pages/Dashboard/Admin/ManageAdmins";
import Classes from "../Pages/Dashboard/Academic/Classes";
import Subjects from "../Pages/Dashboard/Academic/Subjects";
import Batches from "../Pages/Dashboard/Academic/Batches";
import AssignTeacher from "../Pages/Dashboard/Academic/AssignTeacher";
import Schedule from "../Pages/Dashboard/Academic/Schedule";
import Attendance from "../Pages/Dashboard/Academic/Attendance";
import Exams from "../Pages/Dashboard/Academic/Exams";
import Result from "../Pages/Dashboard/Academic/Result";
import ManageFees from "../Pages/Dashboard/Content/ManageFees";
import ManageNotice from "../Pages/Dashboard/Content/ManageNotice";
import Reports from "../Pages/Dashboard/Content/Reports";
import ManageGallery from "../Pages/Dashboard/Content/ManageGallery";
import Groups from "../Pages/Dashboard/Academic/Groups";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "notice",
        element: <Notice />,
      },
      {
        path: "gallery",
        element: <Gallery />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
  path: "/dashboard",
  element: (
    <RoleGuard>
      <DashboardLayout />
    </RoleGuard>
  ),
  children: [
    {
      index: true,
      element: <RoleRedirect />,
    },
    {
      path:'manage-teachers',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><ManageTeachers/></RoleGuard>
    },
    {
      path:'manage-students',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><ManageStudents/></RoleGuard>
    },
    {
      path:'manage-moderators',
      element: <RoleGuard allowedRoles={["admin"]}><ManageModerators/></RoleGuard>
    },
    {
      path:'manage-admins',
      element: <RoleGuard allowedRoles={["admin"]}><ManageAdmins/></RoleGuard>
    },
    // academic
    {
      path:'manage-classes',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Classes/></RoleGuard>
    },
    {
      path:'manage-subjects',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Subjects/></RoleGuard>
    },
    {
      path:'manage-batches',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Batches/></RoleGuard>
    },
    {
      path:'assign-teacher',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><AssignTeacher/></RoleGuard>
    },
    {
      path:'schedule',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Schedule/></RoleGuard>
    },
    {
      path:'attendance',
      element: <RoleGuard allowedRoles={["admin","moderator","teacher"]}><Attendance/></RoleGuard>
    },
    {
      path:'exams',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Exams/></RoleGuard>
    },
    {
      path:'results',
      element: <RoleGuard allowedRoles={["admin","moderator","teacher"]}><Result/></RoleGuard>
    },
    {
      path:'manage-fees',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><ManageFees/></RoleGuard>
    },
    {
      path:'manage-notice',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><ManageNotice/></RoleGuard>
    },
    {
      path:'reports',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Reports/></RoleGuard>
    },
    {
      path:'gallery',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><ManageGallery/></RoleGuard>
    },
    {
      path:'manage-groups',
      element: <RoleGuard allowedRoles={["admin","moderator"]}><Groups/></RoleGuard>
    },
  ],
}
]);

export default router;
