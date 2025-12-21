import { Navigate } from "react-router-dom";

export default function RequireRole({ role, children }: any) {
  const userRole = localStorage.getItem("role");
  if (userRole !== role) return <Navigate to="/" />;
  return children;
}
