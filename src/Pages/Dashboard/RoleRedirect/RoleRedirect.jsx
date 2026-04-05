import AdminOverview from "../Admin/AdminOverview";
import TeacherOverview from "../Teacher/TeacherOverview";
import StudentOverview from "../Student/StudentOverview";
import Loading from "../../../Components/Loading";
import useRole from "../../../Hooks/useRole";

const RoleRedirect = () => {
  const { role, roleLoading } = useRole();
  if (roleLoading) {
    return <Loading />;
  }
  return (
    <div>
      {role === "admin" && <AdminOverview />}
      {role === "teacher" && <TeacherOverview />}
      {role === "student" && <StudentOverview />}
    </div>
  );
};

export default RoleRedirect;
