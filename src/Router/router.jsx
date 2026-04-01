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
import AdminOverview from "../Pages/Dashboard/Admin/AdminOverview";
import TeacherOverview from "../Pages/Dashboard/Teacher/TeacherOverview";
import StudentOverview from "../Pages/Dashboard/Student/StudentOverview";
import RoleRedirect from "../Pages/Dashboard/RoleRedirect/RoleRedirect";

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
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <RoleRedirect />,
      },
      // 👑 Admin
      {
        path: "admin",
        element: <AdminOverview />,
      },

      // 👨‍🏫 Teacher
      {
        path: "teacher",
        element: <TeacherOverview />,
      },

      // 🎓 Student
      {
        path: "student",
        element: <StudentOverview />,
      },
    ],
  },
]);

export default router;
