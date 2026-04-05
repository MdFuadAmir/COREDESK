import { FaUsersCog, FaUserShield, FaUserTie } from "react-icons/fa";
import MenuItems from "./MenuItems";
const TeacherMenu = ({ closedware }) => {
  return (
    <ul className="space-y-2">
      <MenuItems
        label="Overview"
        to="/dashboard"
        icon={FaUserShield}
        onClick={closedware}
      />
      <MenuItems
        label="Manage Moderator"
        to="/dashboard/manage-moderators"
        icon={FaUserShield}
        onClick={closedware}
      />
      {/* USERS */}
      <MenuItems
        label="Manage Users"
        to="/dashboard/manage-users"
        icon={FaUsersCog}
        onClick={closedware}
      />
      <MenuItems
        label="Manage Sellers"
        to="/dashboard/manage-sellers"
        icon={FaUserTie}
        onClick={closedware}
      />
    </ul>
  );
};

export default TeacherMenu;
