import DataTable from "../tables/DataTable";
import Button from "../ui/Button";
import HostelStatusBadge from "./HostelStatusBadge";
import OccupancyBar from "./OccupancyBar";

export default function HostelTable({ hostels, onView, onAssign }) {
  return (
    <DataTable
      rows={hostels}
      columns={[
        { key: "hostelName", title: "Hostel" },
        { key: "hostelType", title: "Type" },
        { key: "assignedWarden", title: "Warden", render: (row) => row.assignedWarden?.fullName || "Unassigned" },
        { key: "occupancy", title: "Occupancy", render: (row) => <div className="min-w-44"><OccupancyBar occupancy={row.occupancy || 0} capacity={row.capacity || 0} /></div> },
        { key: "status", title: "Status", render: (row) => <HostelStatusBadge status={row.status} /> },
        { key: "actions", title: "Actions", render: (row) => (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => onView(row)}>Details</Button>
            <Button onClick={() => onAssign(row)}>Assign</Button>
          </div>
        ) },
      ]}
    />
  );
}
