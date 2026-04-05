import { FaExclamationTriangle } from "react-icons/fa";

const WarningButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="text-[10px] md:text-xs px-2 py-1 bg-yellow-500 text-white rounded flex items-center gap-1"
    >
      <FaExclamationTriangle /> Warn
    </button>
  );
};

export default WarningButton;