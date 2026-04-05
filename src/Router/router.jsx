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
      element: <RoleGuard allowedRoles={["admin"]}><ManageTeachers/></RoleGuard>
    },
    {
      path:'manage-students',
      element: <RoleGuard allowedRoles={["admin"]}><ManageStudents/></RoleGuard>
    },
    {
      path:'manage-moderators',
      element: <RoleGuard allowedRoles={["admin"]}><ManageModerators/></RoleGuard>
    },
    {
      path:'manage-admins',
      element: <RoleGuard allowedRoles={["admin"]}><ManageAdmins/></RoleGuard>
    },
  ],
}
]);

export default router;
