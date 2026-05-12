import { Navigate } from "react-router-dom";
import { useAuthStore } from "../lib/authStore";

export default function ProtectedRoute({ roles, children }) {
  const user = useAuthStore((state) => state.user);
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/forbidden" replace />;
  return children;
}
