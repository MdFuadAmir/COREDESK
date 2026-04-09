const AssignTeacherSkeleton = () => {
  return (
    <div className="p-4 md:p-8 animate-pulse">
      {/* Title */}
      <div className="h-6 w-48 bg-gray-300 rounded mb-6"></div>

      {/* FORM SKELETON */}
      <div className="grid md:grid-cols-4 gap-4 bg-white p-5 rounded-xl shadow border">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 bg-gray-200 rounded-md"></div>
        ))}
      </div>

      {/* BUTTON */}
      <div className="h-10 w-32 bg-gray-300 rounded-md mt-5"></div>

      {/* TABLE */}
      <div className="mt-10 bg-white rounded-xl shadow border overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-5 bg-gray-100 p-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-4 bg-gray-300 rounded mx-2"></div>
          ))}
        </div>

        {/* Table Rows */}
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="grid grid-cols-5 p-3 border-t">
            {[1, 2, 3, 4, 5].map((col) => (
              <div key={col} className="h-4 bg-gray-200 rounded mx-2"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssignTeacherSkeleton;