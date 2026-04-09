const SubjectsSkeleton = () => {
  return (
    <div className="p-4 md:p-8 animate-pulse">
      {/* Header */}
      <div className="space-y-2 mb-6">
        <div className="h-6 w-44 bg-gray-300 rounded"></div>
        <div className="h-4 w-64 bg-gray-200 rounded"></div>
      </div>

      {/* Search + Button */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="h-10 w-full md:w-64 bg-gray-200 rounded"></div>
        <div className="h-10 w-40 bg-gray-300 rounded"></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <div className="h-20 bg-gray-200 rounded-xl"></div>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-gray-200 h-36 space-y-3"
          >
            <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
            <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
            <div className="h-3 w-2/3 bg-gray-300 rounded"></div>

            <div className="flex gap-2 mt-4">
              <div className="h-6 w-16 bg-gray-300 rounded"></div>
              <div className="h-6 w-16 bg-gray-300 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectsSkeleton;