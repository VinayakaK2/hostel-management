import { Link, Outlet } from "react-router-dom";
import { useAuthStore } from "../lib/authStore";

const adminLinks = [
  ["Hostels", "/admin/hostels"],
  ["Students", "/admin/students"],
  ["Wardens", "/admin/wardens"],
  ["Attendance", "/admin/attendance"],
];

const wardenLinks = [
  ["My Students", "/warden/students"],
  ["Mark Attendance", "/warden/attendance"],
  ["Observations", "/warden/observations"],
];

export default function DashboardLayout() {
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clearSession);
  const links = user?.role === "ADMIN" ? adminLinks : wardenLinks;
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: 240, background: "#111827", color: "white", padding: 16 }}>
        <h3>Hostel Panel</h3>
        {links.map(([label, href]) => (
          <div key={href} style={{ margin: "12px 0" }}>
            <Link to={href} style={{ color: "#cbd5e1" }}>{label}</Link>
          </div>
        ))}
        <button onClick={clear}>Logout</button>
      </aside>
      <main style={{ flex: 1, padding: 24 }}><Outlet /></main>
    </div>
  );
}
