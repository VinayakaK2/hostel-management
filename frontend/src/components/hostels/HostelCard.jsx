import Button from "../ui/Button";
import { Card } from "../ui/Card";
import HostelStatusBadge from "./HostelStatusBadge";
import OccupancyBar from "./OccupancyBar";

export default function HostelCard({ hostel, onView, onAssign }) {
  return (
    <Card className="space-y-3 transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-slate-900">{hostel.hostelName}</h4>
          <p className="text-xs text-slate-500">{hostel.hostelType}</p>
        </div>
        <HostelStatusBadge status={hostel.status} />
      </div>
      <p className="text-sm text-slate-600">
        Warden: <span className="font-medium">{hostel.assignedWarden?.fullName || "Unassigned"}</span>
      </p>
      <OccupancyBar occupancy={hostel.occupancy || 0} capacity={hostel.capacity || 0} />
      <div className="flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={() => onView(hostel)}>View Details</Button>
        <Button className="flex-1" onClick={() => onAssign(hostel)}>Assign Warden</Button>
      </div>
    </Card>
  );
}
