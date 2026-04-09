import { toast } from "react-toastify";
import Logo from "../../../Utils/Logo";
import AdminMenu from "./AdminMenu";
import StudentMenu from "./StudentMenu";
import TeacherMenu from "./TeacherMenu";
import MenuItems from "./MenuItems";
import { CgLogOut } from "react-icons/cg";
import useRole from "../../../Hooks/useRole";
import useAuth from "../../../Hooks/useAuth";
import ModeratorMenu from "./ModeratorMenu";

const Menu = () => {
  const { role, roleLoading } = useRole();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem("access-token");
      toast.success("Logout success");
    } catch (error) {
      console.log(error);
    }
  };

  if (roleLoading) return null;

  return (
    <div className="h-screen flex flex-col bg-lightnav dark:bg-darknav/80">
      {/* Logo */}
      <div className="flex w-full justify-center py-3 shrink-0 border-b border-gray-600">
        <Logo />
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto scroll-smooth no-scrollbar px-4 mt-4">
        <ul className="space-y-3 dark:text-white">
          {role === "admin" && <AdminMenu />}
          {role === "moderator" && <ModeratorMenu />}
          {role === "teacher" && <TeacherMenu />}
          {role === "student" && <StudentMenu />}

          <MenuItems
            label={"Log Out"}
            to={"/login"}
            icon={CgLogOut}
            onClick={handleLogout}
          />
        </ul>
      </div>
    </div>
  );
};

export default Menu;
