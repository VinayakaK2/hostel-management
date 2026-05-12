import { useMemo, useState } from "react";
import FormField from "../forms/FormField";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";

export default function HostelForm({ wardens, onSubmit, loading }) {
  const [form, setForm] = useState({
    hostelName: "",
    hostelType: "BOYS",
    capacity: 100,
    description: "",
    status: "ACTIVE",
    assignedWarden: "",
  });

  const compatibleWardens = useMemo(
    () =>
      wardens.filter((w) => (form.hostelType === "BOYS" ? w.gender === "MALE" || w.gender === "OTHER" : w.gender === "FEMALE" || w.gender === "OTHER")),
    [wardens, form.hostelType]
  );

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ ...form, capacity: Number(form.capacity), assignedWarden: form.assignedWarden || null });
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Hostel Name"><Input value={form.hostelName} onChange={(e) => setForm({ ...form, hostelName: e.target.value })} /></FormField>
        <FormField label="Hostel Type">
          <Select value={form.hostelType} onChange={(e) => setForm({ ...form, hostelType: e.target.value, assignedWarden: "" })}>
            <option value="BOYS">BOYS</option>
            <option value="GIRLS">GIRLS</option>
          </Select>
        </FormField>
        <FormField label="Capacity"><Input type="number" min={0} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} /></FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="FULL">FULL</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
            <option value="INACTIVE">INACTIVE</option>
          </Select>
        </FormField>
        <FormField label="Assign Warden">
          <Select value={form.assignedWarden} onChange={(e) => setForm({ ...form, assignedWarden: e.target.value })}>
            <option value="">Unassigned</option>
            {compatibleWardens.map((warden) => (
              <option value={warden._id} key={warden._id}>{warden.fullName} ({warden.gender})</option>
            ))}
          </Select>
        </FormField>
      </div>
      <FormField label="Description (optional)">
        <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </FormField>
      <Button isLoading={loading}>Create Hostel</Button>
    </form>
  );
}
