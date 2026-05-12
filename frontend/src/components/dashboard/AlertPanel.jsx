import Button from "../ui/Button";
import { Card, CardTitle } from "../ui/Card";

const severityStyles = {
  high: "border-rose-200 bg-rose-50 text-rose-700",
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  low: "border-blue-200 bg-blue-50 text-blue-700",
};

export default function AlertPanel({ alerts }) {
  return (
    <Card className="h-full">
      <CardTitle>Alerts & Warnings</CardTitle>
      <div className="mt-4 space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className={`rounded-lg border p-3 ${severityStyles[alert.severity]}`}>
            <p className="text-sm font-medium">{alert.message}</p>
            <div className="mt-2">
              <Button variant="secondary" className="border-current bg-transparent text-xs">
                {alert.action}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
