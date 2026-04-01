import { Link, Outlet } from "react-router";
import DarkMode from "../Utils/Darkmode";
import { useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import Menu from "../Pages/Dashboard/Menu/Menu";
const DashboardLayout = () => {
  const [open, setOpen] = useState(false);

  const closedware = () => {
    setOpen(false);
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* ========== SIDEBAR ========== */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full w-64
          bg-slate-200 dark:bg-[#0f2a2a]
          transform transition-transform duration-300 ease-in-out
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
        <header className="fixed top-0 left-0 right-0 h-16 bg-slate-200/30 dark:bg-[#0f2a2a] backdrop-blur-xl shadow z-20 flex items-center justify-between px-4 lg:ml-64">
          <div className="flex items-center gap-3 ">
            {/* Menu icon (only mobile) */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden dark:text-white"
            >
              {open ? <BiX size={26} /> : <BiMenu size={26} />}
            </button>

            <h1 className="font-bold text-emerald-500">HELLO...</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link to={"/"} className="text-sm dark:text-gray-300 font-bold">
              COREDESK
            </Link>
          </div>
        </header>

        {/* ========== MAIN CONTENT ========== */}
        <main className="flex-1  pt-16 overflow-y-auto bg-slate-100 dark:bg-[#0b1c1c] px-6 transition-colors duration-500">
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
