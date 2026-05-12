import { Card, CardTitle } from "../ui/Card";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function AttendanceChart({ summary, weeklyTrend, hostelWiseAttendance }) {
  const summaryData = [
    { name: "Present", value: summary.present, color: "#16a34a" },
    { name: "Absent", value: summary.absent, color: "#e11d48" },
    { name: "Leave", value: summary.leave, color: "#f59e0b" },
  ];

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardTitle>Today's Attendance Summary</CardTitle>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summaryData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {summaryData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4">
          <p className="text-sm text-slate-600">Attendance completion</p>
          <div className="mt-2 h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-blue-600" style={{ width: `${summary.percentage}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">{summary.percentage}% of students marked today</p>
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <CardTitle>Weekly Attendance Trend</CardTitle>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis domain={[80, 100]} tick={{ fill: "#64748b", fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-slate-700">Hostel-wise Attendance</p>
          {hostelWiseAttendance.map((item) => (
            <div key={item.hostel}>
              <div className="mb-1 flex justify-between text-xs text-slate-600">
                <span>{item.hostel}</span>
                <span>{item.percentage}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${item.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
