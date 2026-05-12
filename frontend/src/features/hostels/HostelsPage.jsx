import { useEffect, useMemo, useState } from "react";
import HostelCard from "../../components/hostels/HostelCard";
import HostelDetailsDrawer from "../../components/hostels/HostelDetailsDrawer";
import HostelForm from "../../components/hostels/HostelForm";
import HostelTable from "../../components/hostels/HostelTable";
import WardenAssignmentModal from "../../components/hostels/WardenAssignmentModal";
import Modal from "../../components/modals/Modal";
import AlertPanel from "../../components/dashboard/AlertPanel";
import Button from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import StatCard from "../../components/dashboard/StatsCard";
import {
  assignWarden,
  createHostel,
  fetchHostelAnalytics,
  fetchHostelDetails,
  fetchHostels,
  fetchWardens,
} from "../../services/hostelService";

export default function HostelsPage() {
  const [loading, setLoading] = useState(true);
  const [hostels, setHostels] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [wardens, setWardens] = useState([]);
  const [filters, setFilters] = useState({ search: "", hostelType: "", status: "", wardenId: "" });
  const [viewMode, setViewMode] = useState("card");
  const [addOpen, setAddOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [details, setDetails] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function loadData(activeFilters = filters) {
    setLoading(true);
    const [hostelsData, analyticsData, wardensData] = await Promise.all([
      fetchHostels(activeFilters),
      fetchHostelAnalytics(),
      fetchWardens(),
    ]);
    setHostels(hostelsData);
    setAnalytics(analyticsData);
    setWardens(wardensData);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alerts = useMemo(() => {
    const list = [];
    hostels.forEach((h) => {
      if ((h.occupancyPct || 0) >= 95) list.push({ id: `${h._id}-cap`, severity: "high", message: `${h.hostelName} is nearing capacity (${h.occupancyPct}%)`, action: "View Capacity" });
      if (!h.assignedWarden) list.push({ id: `${h._id}-ward`, severity: "medium", message: `${h.hostelName} has no assigned warden`, action: "Assign Warden" });
      if (h.status === "INACTIVE") list.push({ id: `${h._id}-inactive`, severity: "low", message: `${h.hostelName} is currently inactive`, action: "Activate Hostel" });
    });
    return list;
  }, [hostels]);

  async function handleCreate(payload) {
    setSubmitting(true);
    await createHostel(payload);
    setSubmitting(false);
    setAddOpen(false);
    await loadData();
  }

  async function handleAssign(wardenId) {
    if (!selectedHostel) return;
    setSubmitting(true);
    await assignWarden(selectedHostel._id, wardenId);
    setSubmitting(false);
    setAssignOpen(false);
    await loadData();
  }

  async function handleView(hostel) {
    setSelectedHostel(hostel);
    const payload = await fetchHostelDetails(hostel._id);
    setDetails(payload);
    setDetailsOpen(true);
  }

  async function applyFilters(next) {
    setFilters(next);
    await loadData(next);
  }

  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Hostel Management</h2>
          <p className="text-sm text-slate-500">Manage hostels, occupancy, and warden assignments</p>
        </div>
        <div className="grid w-full gap-2 sm:grid-cols-2 lg:w-auto lg:grid-cols-5">
          <Input
            placeholder="Search hostel..."
            value={filters.search}
            onChange={(e) => applyFilters({ ...filters, search: e.target.value })}
          />
          <Select value={filters.hostelType} onChange={(e) => applyFilters({ ...filters, hostelType: e.target.value })}>
            <option value="">All Types</option><option value="BOYS">BOYS</option><option value="GIRLS">GIRLS</option>
          </Select>
          <Select value={filters.status} onChange={(e) => applyFilters({ ...filters, status: e.target.value })}>
            <option value="">All Status</option><option value="ACTIVE">ACTIVE</option><option value="FULL">FULL</option><option value="MAINTENANCE">MAINTENANCE</option><option value="INACTIVE">INACTIVE</option>
          </Select>
          <Select value={filters.wardenId} onChange={(e) => applyFilters({ ...filters, wardenId: e.target.value })}>
            <option value="">All Wardens</option>
            {wardens.map((warden) => <option key={warden._id} value={warden._id}>{warden.fullName}</option>)}
          </Select>
          <Button onClick={() => setAddOpen(true)}>Add Hostel</Button>
        </div>
      </section>

      {analytics ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard title="Total Hostels" value={analytics.totalHostels} helper="All managed hostels" icon="home" />
          <StatCard title="Boys Hostels" value={analytics.boysHostels} helper="Gender-specific facilities" icon="users" accent="cyan" />
          <StatCard title="Girls Hostels" value={analytics.girlsHostels} helper="Gender-specific facilities" icon="users" accent="violet" />
          <StatCard title="Total Capacity" value={analytics.totalCapacity} helper="Max allowed occupancy" icon="chart" accent="emerald" />
          <StatCard title="Current Occupancy" value={analytics.currentOccupancy} helper="Active students allocated" icon="calendar" accent="amber" />
          <StatCard title="Near Capacity" value={analytics.nearCapacity} helper="Hostels above 90% occupancy" icon="alert" accent="rose" />
        </section>
      ) : null}

      <section className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Hostel Listing</h3>
        <div className="flex gap-2">
          <Button variant={viewMode === "card" ? "primary" : "secondary"} onClick={() => setViewMode("card")}>Card</Button>
          <Button variant={viewMode === "table" ? "primary" : "secondary"} onClick={() => setViewMode("table")}>Table</Button>
        </div>
      </section>

      {loading ? (
        <Card>Loading hostels...</Card>
      ) : hostels.length === 0 ? (
        <EmptyState title="No hostels found" description="Create hostels and assign wardens to begin operations." />
      ) : viewMode === "card" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {hostels.map((hostel) => (
            <HostelCard
              key={hostel._id}
              hostel={hostel}
              onView={handleView}
              onAssign={(h) => {
                setSelectedHostel(h);
                setAssignOpen(true);
              }}
            />
          ))}
        </div>
      ) : (
        <HostelTable
          hostels={hostels}
          onView={handleView}
          onAssign={(h) => {
            setSelectedHostel(h);
            setAssignOpen(true);
          }}
        />
      )}

      <section className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Occupancy Monitoring</h3>
          <p className="text-sm text-slate-500">Track hostel capacity and available slots in real time.</p>
          <div className="mt-4 space-y-3">
            {hostels.slice(0, 4).map((h) => (
              <div key={h._id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                <div>
                  <p className="font-medium text-slate-800">{h.hostelName}</p>
                  <p className="text-xs text-slate-500">{h.occupancy || 0} occupied • {h.availableSlots || 0} slots left</p>
                </div>
                <p className="text-sm font-semibold text-slate-700">{h.occupancyPct || 0}%</p>
              </div>
            ))}
          </div>
        </div>
        <AlertPanel alerts={alerts} />
      </section>

      <Modal open={addOpen} title="Add Hostel" onClose={() => setAddOpen(false)} showFooter={false}>
        <HostelForm wardens={wardens} onSubmit={handleCreate} loading={submitting} />
      </Modal>
      <WardenAssignmentModal
        open={assignOpen}
        hostel={selectedHostel}
        wardens={wardens}
        onClose={() => setAssignOpen(false)}
        onAssign={handleAssign}
        loading={submitting}
      />
      <HostelDetailsDrawer open={detailsOpen} details={details} onClose={() => setDetailsOpen(false)} />
    </div>
  );
}
