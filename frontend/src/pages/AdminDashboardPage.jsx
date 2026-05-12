import { useEffect, useMemo, useState } from "react";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import AlertPanel from "../components/dashboard/AlertPanel";
import AttendanceChart from "../components/dashboard/AttendanceChart";
import OccupancyCard from "../components/dashboard/OccupancyCard";
import QuickActionCard from "../components/dashboard/QuickActionCard";
import StatsCard from "../components/dashboard/StatsCard";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import { getAdminDashboardData } from "../services/dashboardService";

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    getAdminDashboardData().then((response) => {
      setData(response);
      setLoading(false);
    });
  }, []);

  const formattedDate = useMemo(
    () =>
      new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    []
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-16 w-full" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return <EmptyState title="Dashboard unavailable" description="Could not load overview data." />;
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{data.header.title}</h2>
          <p className="text-sm text-slate-500">{data.header.subtitle}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-lg bg-slate-100 px-3 py-2 text-slate-600">{formattedDate}</span>
          <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" aria-label="Notifications">N</button>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <div className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">{data.header.avatarText}</div>
            <span className="text-slate-700">{data.header.adminName}</span>
          </div>
          <button className="rounded-lg border border-slate-200 px-3 py-2 text-slate-600 hover:bg-slate-50">Logout</button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data.stats.map((item) => (
          <StatsCard key={item.id} {...item} />
        ))}
      </section>

      <AttendanceChart
        summary={data.attendanceSummary}
        weeklyTrend={data.weeklyTrend}
        hostelWiseAttendance={data.hostelWiseAttendance}
      />

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-900">Hostel Occupancy</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {data.hostels.map((hostel) => (
            <OccupancyCard key={hostel.name} hostel={hostel} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityFeed items={data.activities} />
        </div>
        <div>
          <AlertPanel alerts={data.alerts} />
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {data.quickActions.map((action) => (
            <QuickActionCard key={action.id} action={action} />
          ))}
        </div>
      </section>
    </div>
  );
}
