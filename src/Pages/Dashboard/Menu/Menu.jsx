import { toast } from "react-toastify";
import Logo from "../../../Utils/Logo";
import AdminMenu from "./AdminMenu";
import MenuItems from "./MenuItems";
import StudentMenu from "./StudentMenu";
import TeacherMenu from "./TeacherMenu";
import { CgLogOut } from "react-icons/cg";

const Menu = () => {
  const handleLogout = async () => {
    try {
      //   await logout();
      toast.success("logout success");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="h-screen flex flex-col bg-lightnav dark:bg-darknav/80 ">
      <div className="flex w-full justify-center py-3 shrink-0 border-b border-gray-600">
        <Logo />
      </div>
      <div className="flex-1 overflow-y-auto scroll-smooth no-scrollbar px-4 mt-4">
        <ul className="space-y-3 dark:text-white">
          <AdminMenu />
          {/* <TeacherMenu />
          <StudentMenu /> */}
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
