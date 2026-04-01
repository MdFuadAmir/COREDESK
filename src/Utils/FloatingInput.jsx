import { useState } from "react";

const FloatingInput = ({ label, type = "text", register, name }) => {
  const [focus, setFocus] = useState(false);

  return (
    <div className="relative w-full">

      <input
        type={type}
        {...register(name)}
        onFocus={() => setFocus(true)}
        onBlur={(e) => setFocus(e.target.value !== "")}
        className="peer w-full px-4 py-2 rounded-lg bg-white/70 dark:bg-gray-700/70 border border-slate-200 dark:border-gray-600 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 backdrop-blur"
        placeholder=" "
      />

      {/* Floating Label */}
      <label
        className={`absolute left-3 transition-all duration-200 pointer-events-none
        ${
          focus
            ? "-top-2 text-xs bg-white dark:bg-gray-800 px-1 text-teal-600"
            : "top-2.5 text-sm text-slate-400"
        }
        peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-white dark:peer-focus:bg-gray-800 peer-focus:px-1 peer-focus:text-teal-600
        peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm`}
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingInput;