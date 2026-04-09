const GroupsSkeleton = () => {
  return (
    <div className="p-4 md:p-8 animate-pulse">
      {/* Header */}
      <div className="space-y-2 mb-6">
        <div className="h-6 w-40 bg-gray-300 rounded"></div>
        <div className="h-4 w-64 bg-gray-200 rounded"></div>
      </div>

      {/* Button */}
      <div className="h-10 w-36 bg-gray-300 rounded mb-6"></div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-5 rounded-xl bg-gray-200 h-28 space-y-3"
          >
            <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
            <div className="h-3 w-1/2 bg-gray-300 rounded"></div>

            <div className="flex gap-2 mt-4">
              <div className="h-6 w-10 bg-gray-300 rounded"></div>
              <div className="h-6 w-10 bg-gray-300 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupsSkeleton;