import DataTable from "../../components/tables/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import Select from "../../components/ui/Select";

const wardens = [
  { id: "W101", name: "Ravi Kumar", hostel: "Boys Hostel A", gender: "MALE", status: "ACTIVE", phone: "9876543210" },
  { id: "W102", name: "Anita Das", hostel: "Girls Hostel B", gender: "FEMALE", status: "ACTIVE", phone: "9876543211" },
];

export default function WardensPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Warden Management</h2>
      <Card className="flex flex-wrap items-center gap-3">
        <Select className="max-w-64"><option>Assign Warden to Hostel</option></Select>
        <Button>Save Assignment</Button>
      </Card>
      <DataTable
        columns={[
          { key: "name", title: "Name" },
          { key: "hostel", title: "Assigned Hostel" },
          { key: "gender", title: "Gender" },
          { key: "phone", title: "Phone" },
          { key: "status", title: "Status", render: (row) => <Badge tone="success">{row.status}</Badge> },
        ]}
        rows={wardens}
      />
    </div>
  );
}
