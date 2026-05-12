import { useState } from "react";
import Modal from "../modals/Modal";
import FormField from "../forms/FormField";
import Select from "../ui/Select";

export default function WardenAssignmentModal({ open, hostel, wardens, onClose, onAssign, loading }) {
  const [wardenId, setWardenId] = useState("");
  const compatible = wardens.filter((w) =>
    hostel?.hostelType === "BOYS" ? w.gender === "MALE" || w.gender === "OTHER" : w.gender === "FEMALE" || w.gender === "OTHER"
  );

  return (
    <Modal open={open} title={`Assign Warden - ${hostel?.hostelName || ""}`} onClose={onClose} onConfirm={() => onAssign(wardenId || null)} loading={loading}>
      <FormField label="Warden">
        <Select value={wardenId} onChange={(e) => setWardenId(e.target.value)}>
          <option value="">Remove assignment</option>
          {compatible.map((warden) => (
            <option key={warden._id} value={warden._id}>{warden.fullName} - {warden.phone}</option>
          ))}
        </Select>
      </FormField>
    </Modal>
  );
}
