import { useState } from "react";

const TableSearch = ({ onSearch }) => {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    onSearch(value);
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Search by name, email, class, batch..."
        className="w-full md:w-1/3 border-none px-3 py-2 rounded-lg focus:outline-none shadow-xl bg-white dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white"
      />
    </div>
  );
};

export default TableSearch;