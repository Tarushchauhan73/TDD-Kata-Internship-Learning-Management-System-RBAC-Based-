import { Route } from "react-router-dom";
import RequireRole from "./roles/RequireRole";
import Dashboard from "./pages/Dashboard";

<Route
  path="/dashboard"
  element={
    <RequireRole role="STUDENT">
      <Dashboard />
    </RequireRole>
  }
/>
