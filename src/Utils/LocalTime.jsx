import { useEffect, useState } from "react";

const LocalTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col leading-tight">
      {/* Date */}
      <span className="text-sm dark:text-gray-300 font-bold font-mono">
        {now.toLocaleDateString()}
      </span>
      <hr className="text-gray-500"/>
      {/* Time */}
      <span className="text-sm dark:text-gray-300 font-bold font-mono">
        {now.toLocaleTimeString()}
      </span>
    </div>
  );
};

export default LocalTime;
