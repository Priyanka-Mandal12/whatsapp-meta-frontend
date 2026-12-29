import { Navigate, Route, Routes } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminSettings from "../pages/admin/AdminSettings";

import ClientManagement from "../pages/clients/ClientManagement";
import AddClient from "../pages/clients/AddClient";
import ClientDetails from "../pages/clients/ClientDetails";
import EditClient from "../pages/clients/EditClient";

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Navigate to="/admin/login" replace />} />

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/clients" element={<ClientManagement />} />
      <Route path="/admin/clients/add" element={<AddClient />} />
      <Route path="/admin/clients/:id" element={<ClientDetails />} />
      <Route path="/admin/clients/:id/edit" element={<EditClient />} />
      <Route path="/admin/settings" element={<AdminSettings />} />

      <Route path="*" element={<Navigate to="/admin/login" replace />} />
          </Routes>
    </>
  );
}

export default AppRoutes;
