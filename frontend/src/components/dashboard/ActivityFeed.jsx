import { Card, CardTitle } from "../ui/Card";

const typeMap = {
  student: "S",
  warden: "W",
  attendance: "A",
  leave: "L",
};

export default function ActivityFeed({ items }) {
  return (
    <Card className="h-full">
      <CardTitle>Recent Activity</CardTitle>
      <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 rounded-lg border border-slate-100 p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
              {typeMap[item.type] || "i"}
            </div>
            <div>
              <p className="text-sm text-slate-700">{item.text}</p>
              <p className="text-xs text-slate-400">{item.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
