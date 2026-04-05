import { Link, Outlet } from "react-router";
import DarkMode from "../Utils/Darkmode";
import { useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import Menu from "../Pages/Dashboard/Menu/Menu";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../Hooks/useAuth";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import Loading from "../Components/Loading";
import LocalTime from "../Utils/LocalTime";
const DashboardLayout = () => {
  const [open, setOpen] = useState(false);
  const { user, authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data, isLoading } = useQuery({
    queryKey: ["user-role", user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data;
    },
  });
  if (isLoading) {
    return <Loading />;
  }
  console.log(data);
  const closedware = () => {
    setOpen(false);
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* ========== SIDEBAR ========== */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full w-64
          dark:bg-[#0f182b] bg-white backdrop-blur-xl
          transform transition-colors duration-500 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static
        `}
      >
        <Menu closedware={closedware} />
      </aside>
      {/* ========== OVERLAY (mobile only) ========== */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        ></div>
      )}

      {/* ========== RIGHT SIDE ========== */}
      <div className="flex-1 flex flex-col">
        {/* ========== NAVBAR ========== */}
        <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-[#0f182b]  backdrop-blur-xl shadow z-20 flex items-center justify-between px-4 lg:ml-64 transition-colors duration-500">
          <div className="flex items-center gap-3 ">
            {/* Menu icon (only mobile) */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden dark:text-white"
            >
              {open ? <BiX size={26} /> : <BiMenu size={26} />}
            </button>

            <Link to={"/"}>
              <h1 className="font-bold text-emerald-500">
                Hello{" "}
                <span className="text-gray-700 dark:text-white">
                  {data.name}
                </span>
              </h1>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <LocalTime />
          </div>
        </header>

        {/* ========== MAIN CONTENT ========== */}
        <main className="flex-1  pt-16 overflow-y-auto bg-[#EEEEEE]  dark:bg-[#081515] transition-colors duration-500">
          <Outlet />
        </main>
        {/* ========== THEME BUTTON ========== */}
        <div className="fixed bottom-12 right-6 z-50">
          <DarkMode />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;

// dark:bg-[#213C51]
// [#2e436d]
