import { Navigate, Route, Routes } from "react-router-dom";
import {Toaster} from "react-hot-toast";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ClientManagement from "./pages/ClientManagement";
import AddClient from "./pages/AddClient";
import ClientDetails from "./pages/ClientDetails";
import EditClient from "./pages/EditClient";
import AdminSettings from "./pages/AdminSettings";

function App() {
  return (
    <>
    <Toaster
  position="top-right"
  toastOptions={{
    duration: 3000,
    style: {
      background: "#0f172a",
      color: "#ffffff",
      borderRadius: "10px",
    },
    success: {
      iconTheme: {
        primary: "#14b8a6",
        secondary: "#ffffff",
      },
    },
  }}
/>
    <Routes>

      {/* Default route */}
      <Route
        path="/"
        element={<Navigate to="/admin/login" replace />}
      />

      {/* Admin login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Admin dashboard */}
      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      {/* Client management */}
      <Route
        path="/admin/clients"
        element={<ClientManagement />}
      />

      {/* Add client */}
      <Route
        path="/admin/clients/add"
        element={<AddClient />}
      />


      {/* Full client details */}
      <Route
        path="/admin/clients/:id"
        element={<ClientDetails />}
      />

      {/* Edit client */}
      <Route
        path="/admin/clients/:id/edit"
        element={<EditClient />}
      />
      {/* Admin Settings */}
      <Route
        path="/admin/settings"
        element={<AdminSettings />}
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/admin/login" replace />}
      />

    </Routes>
    </>
  );
}

export default App;




