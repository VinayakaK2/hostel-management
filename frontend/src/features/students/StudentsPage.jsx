import { useMemo, useState } from "react";
import FormField from "../../components/forms/FormField";
import DataTable from "../../components/tables/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";

const rows = [
  { id: "S1201", name: "Aman Singh", gender: "MALE", hostel: "Boys Hostel A", status: "ACTIVE" },
  { id: "S1202", name: "Riya Sharma", gender: "FEMALE", hostel: "Girls Hostel B", status: "ACTIVE" },
];

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => rows.filter((r) => r.name.toLowerCase().includes(search.toLowerCase())), [search]);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Student Management</h2>
      <Card className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Add Student</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Full Name"><Input placeholder="Enter full name" /></FormField>
          <FormField label="Student ID"><Input placeholder="Enter student ID" /></FormField>
          <FormField label="Gender"><Select><option>MALE</option><option>FEMALE</option></Select></FormField>
          <FormField label="Hostel"><Select><option>Boys Hostel A</option><option>Girls Hostel B</option></Select></FormField>
        </div>
        <Button>Add Student</Button>
      </Card>
      <div className="flex gap-3">
        <Input placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select className="max-w-48"><option>All Hostels</option></Select>
        <Select className="max-w-40"><option>All Genders</option></Select>
      </div>
      <DataTable
        columns={[
          { key: "name", title: "Student" },
          { key: "id", title: "Student ID" },
          { key: "gender", title: "Gender" },
          { key: "hostel", title: "Hostel" },
          { key: "status", title: "Status", render: (row) => <Badge tone="success">{row.status}</Badge> },
        ]}
        rows={filtered}
      />
    </div>
  );
}
