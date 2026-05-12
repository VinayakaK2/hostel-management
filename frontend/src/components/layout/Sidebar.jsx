import { Link, useLocation } from "react-router-dom";
import { cn } from "../../utils/cn";

export default function Sidebar({ links, onLogout }) {
  const location = useLocation();
  return (
    <aside className="w-72 shrink-0 border-r border-slate-200 bg-white/90 p-4 backdrop-blur-md md:block">
      <div className="rounded-xl bg-blue-600 p-4 text-white">
        <p className="text-sm font-medium text-blue-100">Hostel Management</p>
        <p className="text-lg font-semibold">Operations Console</p>
      </div>
      <nav className="mt-6 space-y-1">
        {links.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "block rounded-lg px-3 py-2 text-sm font-medium transition",
              location.pathname === item.href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <button
        className="mt-6 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        onClick={onLogout}
      >
        Logout
      </button>
    </aside>
  );
}
