import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Plus, X } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import RecentClients from "../components/RecentClients";
import ClientDetailsModal from "../components/ClientDetailsModal";

import { dashboardStats } from "../data/dashboardData";
import { getClients } from "../data/clientStorage";

function AdminDashboard() {
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [clients] = useState(() => getClients());
  const [selectedClient, setSelectedClient] = useState(null);

  // Show a message for features that will be built later.
  const handlePlaceholderClick = (section) => {
    setNotice(
      `${section} module will be available in the upcoming development step.`
    );
  };

  // Open Client Management.
  const handleViewAll = () => {
    navigate("/admin/clients");
  };

  // Open the selected client's details.
  const handleViewClient = (client) => {
    setSelectedClient(client);
  };

  // Count client statuses without relying on static dashboard numbers.
  const countStatus = (field, status) => {
    return clients.filter(
      (client) =>
        String(client[field] || "").trim().toLowerCase() ===
        status.toLowerCase()
    ).length;
  };

  const metricValues = {
    "Total Clients": clients.length,
    "Active Clients": countStatus("onboardingStatus", "Completed"),
    "Pending Onboarding": countStatus("onboardingStatus", "Pending"),
    "Connected WhatsApp": countStatus("whatsappStatus", "Connected"),
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">

      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        onPlaceholderClick={handlePlaceholderClick}
      />

      {/* Main content area */}
      <div className="min-h-screen lg:pl-64">

        {/* Top navigation */}
        <Topbar
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">

          {/* Welcome section */}
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
                Workspace Overview
              </p>

              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Welcome back, Admin
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Here's what's happening with your business today.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin/clients/add")}
              className="flex items-center justify-center gap-2 self-start rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-0.5 hover:bg-teal-800 sm:self-center"
            >
              <Plus size={18} />
              Add Client
            </button>

          </section>

          {/* Notice message */}
          {notice && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-800"
            >
              <p>{notice}</p>

              <button
                type="button"
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-lg p-1 hover:bg-teal-100"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Statistics section */}
          <section className="mb-9">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Business Overview
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Key performance indicators
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {dashboardStats.map((stat) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={metricValues[stat.title] ?? stat.value}
                  change={null}
                  description={stat.description}
                  icon={stat.icon}
                  color={stat.color}
                />
              ))}

            </div>

          </section>

          {/* Recent clients */}
          <section>
            <RecentClients
              clients={clients}
              onViewAll={handleViewAll}
              onViewClient={handleViewClient}
            />
          </section>

          {/* Footer */}
          <footer className="mt-8 border-t border-slate-200 pt-5 text-center sm:text-left">
            <p className="text-xs text-slate-400">
              © 2026 Waflow Business Automation. All rights reserved.
            </p>
          </footer>

        </main>
      </div>

      {/* Client Details Modal */}
      {selectedClient && (
        <ClientDetailsModal
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}

    </div>
  );
}

export default AdminDashboard;