export default function FormField({ label, helper, error, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
      {!error && helper ? <span className="text-xs text-slate-400">{helper}</span> : null}
    </label>
  );
}
