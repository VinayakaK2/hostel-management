import { useState } from "react";
import FormField from "../../components/forms/FormField";
import useDisclosure from "../../hooks/useDisclosure";
import Modal from "../../components/modals/Modal";
import { Card } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import { cn } from "../../utils/cn";

const rows = [
  { id: "S001", name: "Aman Singh" },
  { id: "S002", name: "Vikram Rao" },
  { id: "S003", name: "Sakshi Nair" },
];

export default function AttendancePage() {
  const { open, openModal, closeModal } = useDisclosure(false);
  const [records, setRecords] = useState({});
  const [activeStudent, setActiveStudent] = useState(null);
  const [leaveReason, setLeaveReason] = useState("");

  const setStatus = (studentId, status) => {
    if (status === "LEAVE") {
      setActiveStudent(studentId);
      openModal();
      return;
    }
    setRecords((prev) => ({ ...prev, [studentId]: { status, leaveReason: "" } }));
  };

  const saveLeave = () => {
    if (!leaveReason.trim()) return;
    setRecords((prev) => ({ ...prev, [activeStudent]: { status: "LEAVE", leaveReason: leaveReason.trim() } }));
    setLeaveReason("");
    closeModal();
  };

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-slate-900">Attendance Management</h2>
      <Card className="grid gap-4 md:grid-cols-3">
        <FormField label="Date">
          <Input type="date" />
        </FormField>
        <FormField label="Hostel">
          <Select><option>Assigned Hostel</option></Select>
        </FormField>
        <div className="rounded-lg bg-blue-50 p-4">
          <p className="text-xs text-blue-700">Hostel Summary</p>
          <p className="mt-1 text-sm font-semibold text-blue-900">158 students | 139 marked</p>
        </div>
      </Card>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="sticky top-0 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Student</th>
              <th className="px-4 py-3 text-left font-semibold">Present</th>
              <th className="px-4 py-3 text-left font-semibold">Absent</th>
              <th className="px-4 py-3 text-left font-semibold">Leave</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{row.name}</p>
                  <p className="text-xs text-slate-400">{row.id}</p>
                </td>
                {["PRESENT", "ABSENT", "LEAVE"].map((status) => (
                  <td key={status} className="px-4 py-3">
                    <button
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                        records[row.id]?.status === status
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                      onClick={() => setStatus(row.id, status)}
                    >
                      {status}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={open} title="Leave Reason" onClose={closeModal} onConfirm={saveLeave} confirmText="Save Leave">
        <FormField label="Reason" error={!leaveReason.trim() ? "Leave reason is required" : ""}>
          <Input value={leaveReason} onChange={(e) => setLeaveReason(e.target.value)} placeholder="Enter reason..." />
        </FormField>
      </Modal>
    </div>
  );
}
