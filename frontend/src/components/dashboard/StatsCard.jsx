import { Card } from "../ui/Card";

const accents = {
  blue: "from-blue-500/20 to-blue-100",
  violet: "from-violet-500/20 to-violet-100",
  emerald: "from-emerald-500/20 to-emerald-100",
  cyan: "from-cyan-500/20 to-cyan-100",
  amber: "from-amber-500/20 to-amber-100",
  rose: "from-rose-500/20 to-rose-100",
};

const icons = {
  users: "U",
  home: "H",
  shield: "W",
  chart: "%",
  calendar: "L",
  alert: "A",
};

export default function StatsCard({ title, value, helper, accent = "blue", icon = "chart" }) {
  return (
    <Card className="group overflow-hidden border-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-slate-700 ${accents[accent]}`}>
        {icons[icon]}
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{helper}</p>
    </Card>
  );
}
