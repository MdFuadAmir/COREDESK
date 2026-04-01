import { Navigate } from "react-router";

const RoleRedirect = () => {
  const user = {
    role: "teacher", // admin | teacher | student
  };

  if (user.role === "admin") {
    return <Navigate to="/dashboard/admin" replace />;
  }

  if (user.role === "teacher") {
    return <Navigate to="/dashboard/teacher" replace />;
  }

  if (user.role === "student") {
    return <Navigate to="/dashboard/student" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default RoleRedirect;