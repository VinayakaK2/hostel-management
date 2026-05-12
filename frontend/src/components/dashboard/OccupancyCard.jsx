import Badge from "../ui/Badge";
import { Card } from "../ui/Card";

export default function OccupancyCard({ hostel }) {
  const pct = Math.round((hostel.occupancy / hostel.capacity) * 100);
  const tone = pct >= 95 ? "danger" : pct >= 80 ? "warning" : "success";

  return (
    <Card className="transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-slate-900">{hostel.name}</h4>
          <p className="text-xs text-slate-500">{hostel.type}</p>
        </div>
        <Badge tone={tone}>{hostel.status}</Badge>
      </div>
      <p className="mt-4 text-sm text-slate-600">
        Occupancy: <span className="font-semibold text-slate-900">{hostel.occupancy} / {hostel.capacity}</span>
      </p>
      <div className="mt-2 h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-blue-600" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>{pct}% occupied</span>
        <span>Warden: {hostel.warden}</span>
      </div>
    </Card>
  );
}
