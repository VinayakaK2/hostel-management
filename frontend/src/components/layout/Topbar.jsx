import Badge from "../ui/Badge";

export default function Topbar({ role }) {
  return (
    <header className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm text-slate-500">Welcome back</p>
        <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">Notifications</button>
        <Badge tone="info">{role}</Badge>
        <div className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">VK</div>
      </div>
    </header>
  );
}
