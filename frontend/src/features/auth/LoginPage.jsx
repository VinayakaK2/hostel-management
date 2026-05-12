import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../lib/apiClient";
import { useAuthStore } from "../../lib/authStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import FormField from "../../components/forms/FormField";

const QUICK_CREDENTIALS = {
  ADMIN: {
    email: "admin@hostel.app",
    password: "StrongPass123!",
    role: "ADMIN",
  },
  WARDEN: {
    email: "warden@hostel.app",
    password: "StrongPass123!",
    role: "WARDEN",
  },
};

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "", role: "ADMIN" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await apiClient.post("/auth/login", form);
      setSession(data.data);
      navigate(data.data.user.role === "ADMIN" ? "/admin/hostels" : "/warden/students");
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-blue-600" />
          <h2 className="text-2xl font-bold text-slate-900">Hostel Management</h2>
          <p className="mt-1 text-sm text-slate-500">Sign in to continue</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormField label="Email">
            <Input
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </FormField>
          <FormField label="Password">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </FormField>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Quick Fill</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button type="button" variant="secondary" onClick={() => setForm(QUICK_CREDENTIALS.ADMIN)}>
                Admin
              </Button>
              <Button type="button" variant="secondary" onClick={() => setForm(QUICK_CREDENTIALS.WARDEN)}>
                Warden
              </Button>
            </div>
          </div>
          {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
          <Button className="w-full" isLoading={loading}>
            {loading ? "Signing in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
