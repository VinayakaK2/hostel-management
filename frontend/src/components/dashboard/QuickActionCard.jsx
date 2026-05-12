import { Link } from "react-router-dom";

export default function QuickActionCard({ action }) {
  return (
    <Link
      to={action.href}
      className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-md"
    >
      {action.label}
    </Link>
  );
}
