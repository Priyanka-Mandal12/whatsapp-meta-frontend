import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Plus, X, LayoutDashboard, Sparkles } from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import StatCard from "../../features/admin/StatCard";
import RecentClients from "../../features/clients/RecentClients";
import ClientDetailsModal from "../../features/clients/ClientDetailsModal";

import { dashboardStats } from "../../data/dashboardData";
import { getClients } from "../../services/clientService";

function AdminDashboard() {
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [clients] = useState(() => getClients());
  const [selectedClient, setSelectedClient] = useState(null);

  const handlePlaceholderClick = (section) => {
    setNotice(
      `${section} module will be available in the upcoming development step.`
    );
  };

  const handleViewAll = () => {
    navigate("/admin/clients#all-clients");
  };

  const handleViewClient = (client) => {
    setSelectedClient(client);
  };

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
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        onPlaceholderClick={handlePlaceholderClick}
        activeItem="Dashboard"
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar
          onMenuClick={() => setIsMobileOpen(true)}
          title="Dashboard"
        />

        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {/* Welcome section */}
          <section className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8EAE2] bg-white px-3 py-1.5">
                <LayoutDashboard size={13} className="text-[#0D9488]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#398477]">
                  Workspace Overview
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                Welcome back, Admin
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#82918A]">
                Here's what's happening with your business today. Monitor
                client activity and manage your WhatsApp workspace.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin/clients/add")}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B8178] hover:shadow-xl sm:self-center"
            >
              <Plus size={18} strokeWidth={2.3} />
              Add Client
            </button>
          </section>

          {/* Notice message */}
          {notice && (
            <div
              role="status"
              className="mb-7 flex items-center justify-between gap-3 rounded-xl border border-[#CBE7DC] bg-[#EFF8F3] px-4 py-3.5 text-sm text-[#246B5D]"
            >
              <p>{notice}</p>

              <button
                type="button"
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-lg p-1.5 transition hover:bg-[#DCEFE5]"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Business overview */}
          <section className="mb-9">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-[#203B36]">
                  Business Overview
                </h2>

                <p className="mt-1 text-xs text-[#91A098]">
                  Key performance indicators for your workspace
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-3 py-2 text-[11px] font-medium text-[#71847B] ring-1 ring-[#E5EEEA]">
                <Sparkles size={13} className="text-[#0D9488]" />
                Live workspace summary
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
          <footer className="mt-9 border-t border-[#E3EBE7] pt-5">
            <p className="text-center text-xs text-[#98A49F] sm:text-left">
              Copyright 2026 Waflow Business Automation. All rights reserved.
            </p>
          </footer>
        </main>
      </div>

      {/* Client details modal */}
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
