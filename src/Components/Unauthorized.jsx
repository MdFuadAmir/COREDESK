// pages/Unauthorized.jsx
const Unauthorized = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-red-500">Access Denied 🚫</h1>
      <p className="text-gray-500 mt-2">
        You don't have permission to view this page.
      </p>
    </div>
  );
};

export default Unauthorized;