import { Card } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function ObservationsPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">Study Observations</h2>
      <Card className="space-y-3">
        <Input placeholder="Student ID" />
        <textarea
          className="min-h-28 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          placeholder="Add a study observation (minimum 10 characters)"
        />
        <Button>Save Observation</Button>
      </Card>
    </div>
  );
}
