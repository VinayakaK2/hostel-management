import { cn } from "../../utils/cn";

export function Card({ className, children }) {
  return <div className={cn("rounded-xl border border-slate-200 bg-white p-5 shadow-sm", className)}>{children}</div>;
}

export function CardTitle({ children }) {
  return <h3 className="text-base font-semibold text-slate-900">{children}</h3>;
}
