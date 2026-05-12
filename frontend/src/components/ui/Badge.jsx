import { cn } from "../../utils/cn";

const map = {
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-rose-100 text-rose-700",
  info: "bg-blue-100 text-blue-700",
  neutral: "bg-slate-100 text-slate-600",
};

export default function Badge({ children, tone = "neutral" }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", map[tone])}>{children}</span>;
}
