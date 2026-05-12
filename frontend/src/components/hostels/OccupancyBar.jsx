export default function OccupancyBar({ occupancy, capacity }) {
  const pct = capacity ? Math.round((occupancy / capacity) * 100) : 0;
  const color = pct >= 95 ? "bg-rose-500" : pct >= 80 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-500">
        <span>{occupancy} / {capacity} occupied</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
    </div>
  );
}
