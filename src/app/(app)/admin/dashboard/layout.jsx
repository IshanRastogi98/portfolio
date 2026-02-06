import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute allowedRoles={["admin", "master"]}>
      {children}
    </ProtectedRoute>
  );
}
