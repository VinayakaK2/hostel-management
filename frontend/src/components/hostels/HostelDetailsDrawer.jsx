import Button from "../ui/Button";
import { Card } from "../ui/Card";
import HostelStatusBadge from "./HostelStatusBadge";
import OccupancyBar from "./OccupancyBar";

export default function HostelDetailsDrawer({ open, details, onClose }) {
  if (!open || !details) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30" onClick={onClose}>
      <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Hostel Details</h3>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </div>
        <Card className="space-y-3">
          <div className="flex justify-between">
            <div>
              <p className="text-xl font-bold">{details.hostelName}</p>
              <p className="text-sm text-slate-500">{details.hostelType}</p>
            </div>
            <HostelStatusBadge status={details.status} />
          </div>
          <OccupancyBar occupancy={details.occupancy || 0} capacity={details.capacity || 0} />
          <p className="text-sm">Warden: <span className="font-medium">{details.assignedWarden?.fullName || "Unassigned"}</span></p>
          <p className="text-sm">Phone: <span className="font-medium">{details.assignedWarden?.phone || "-"}</span></p>
          <p className="text-sm">Email: <span className="font-medium">{details.assignedWarden?.email || "-"}</span></p>
        </Card>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-sm font-semibold text-slate-700">Student Summary</p>
            <p className="mt-2 text-sm text-slate-600">Total: {details.summary?.totalStudents || 0}</p>
            <p className="text-sm text-slate-600">Male: {details.summary?.maleCount || 0}</p>
            <p className="text-sm text-slate-600">Female: {details.summary?.femaleCount || 0}</p>
            <p className="text-sm text-slate-600">On Leave: {details.summary?.leaveCount || 0}</p>
          </Card>
          <Card>
            <p className="text-sm font-semibold text-slate-700">Attendance Snapshot</p>
            <p className="mt-2 text-sm text-slate-600">Today: {details.attendanceSnapshot?.percentage || 0}%</p>
            <p className="text-sm text-slate-600">Absent: {details.attendanceSnapshot?.absentCount || 0}</p>
            <p className="text-sm text-slate-600">Leave: {details.attendanceSnapshot?.leaveCount || 0}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
