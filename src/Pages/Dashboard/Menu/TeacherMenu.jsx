import { FaUsersCog, FaUserShield, FaUserTie } from "react-icons/fa";
import MenuItems from "./MenuItems";
const TeacherMenu = ({ onClick }) => {
  return (
    <ul className="space-y-2">
      <MenuItems
        label="Overview"
        to="/dashboard"
        icon={FaUserShield}
        onClick={onClick}
      />
      <MenuItems
        label="Attendance"
        to="/dashboard/attendance"
        onClick={onClick}
      />
      <MenuItems label="Exams" to="/dashboard/exams" onClick={onClick} />
      <MenuItems label="Results" to="/dashboard/results" onClick={onClick} />
    </ul>
  );
};

export default TeacherMenu;
