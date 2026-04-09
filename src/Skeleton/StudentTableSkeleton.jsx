const StudentTableSkeleton = () => {
  return (
    <div className="mt-8 overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
      <table className="table w-full">
        <thead className="bg-slate-200 dark:bg-gray-700">
          <tr>
            <th>Student</th>
            <th>Status</th>
            <th>Class</th>
            <th>Batch</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {[...Array(6)].map((_, i) => (
            <tr key={i} className="border-b animate-pulse">
              {/* Student */}
              <td className="px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                <div>
                  <div className="h-3 w-24 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                  <div className="h-2 w-32 bg-gray-200 dark:bg-gray-500 rounded"></div>
                </div>
              </td>

              {/* Status */}
              <td>
                <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </td>

              {/* Class */}
              <td>
                <div className="h-6 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </td>

              {/* Batch */}
              <td>
                <div className="h-6 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </td>

              {/* Role */}
              <td>
                <div className="h-6 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </td>

              {/* Actions */}
              <td className="flex gap-2">
                <div className="h-6 w-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="h-6 w-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="h-6 w-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTableSkeleton;