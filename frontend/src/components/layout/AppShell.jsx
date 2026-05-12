import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuthStore } from "../../lib/authStore";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Hostel Management", href: "/admin/hostels" },
  { label: "Student Management", href: "/admin/students" },
  { label: "Warden Management", href: "/admin/wardens" },
  { label: "Attendance", href: "/admin/attendance" },
];

const wardenLinks = [
  { label: "Dashboard", href: "/warden/dashboard" },
  { label: "Students", href: "/warden/students" },
  { label: "Attendance", href: "/warden/attendance" },
  { label: "Study Observations", href: "/warden/observations" },
];

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const clear = useAuthStore((state) => state.clearSession);
  const links = user?.role === "ADMIN" ? adminLinks : wardenLinks;

  return (
    <div className="flex min-h-screen">
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-900/30 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-72 bg-white" onClick={(e) => e.stopPropagation()}>
            <Sidebar links={links} onLogout={clear} />
          </div>
        </div>
      ) : null}
      <div className="hidden md:block">
        <Sidebar links={links} onLogout={clear} />
      </div>
      <main className="w-full p-4 md:p-6">
        <button
          className="mb-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 md:hidden"
          onClick={() => setMobileOpen(true)}
        >
          Menu
        </button>
        <Topbar role={user?.role || "UNKNOWN"} />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
