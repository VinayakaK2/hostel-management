import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import AppShell from "../components/layout/AppShell";
import LoginPage from "../features/auth/LoginPage";
import HostelsPage from "../features/hostels/HostelsPage";
import StudentsPage from "../features/students/StudentsPage";
import WardensPage from "../features/wardens/WardensPage";
import AttendancePage from "../features/attendance/AttendancePage";
import ObservationsPage from "../features/observations/ObservationsPage";
import AdminDashboardPage from "../pages/AdminDashboardPage";
import WardenDashboardPage from "../pages/WardenDashboardPage";

const Forbidden = () => <div>Forbidden</div>;

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/forbidden", element: <Forbidden /> },
  {
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <Navigate to="/login" replace /> },
      { path: "/admin/dashboard", element: <ProtectedRoute roles={["ADMIN"]}><AdminDashboardPage /></ProtectedRoute> },
      { path: "/admin/hostels", element: <ProtectedRoute roles={["ADMIN"]}><HostelsPage /></ProtectedRoute> },
      { path: "/admin/students", element: <ProtectedRoute roles={["ADMIN"]}><StudentsPage /></ProtectedRoute> },
      { path: "/admin/wardens", element: <ProtectedRoute roles={["ADMIN"]}><WardensPage /></ProtectedRoute> },
      { path: "/admin/attendance", element: <ProtectedRoute roles={["ADMIN"]}><AttendancePage /></ProtectedRoute> },
      { path: "/warden/dashboard", element: <ProtectedRoute roles={["WARDEN"]}><WardenDashboardPage /></ProtectedRoute> },
      { path: "/warden/students", element: <ProtectedRoute roles={["WARDEN"]}><StudentsPage /></ProtectedRoute> },
      { path: "/warden/attendance", element: <ProtectedRoute roles={["WARDEN"]}><AttendancePage /></ProtectedRoute> },
      { path: "/warden/observations", element: <ProtectedRoute roles={["WARDEN"]}><ObservationsPage /></ProtectedRoute> },
    ],
  },
]);
