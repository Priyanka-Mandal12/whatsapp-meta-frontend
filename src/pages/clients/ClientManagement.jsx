import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users, UserCheck, Sparkles } from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import ClientFilters from "../../features/clients/ClientFilters";
import ClientTable from "../../features/clients/ClientTable";
import ClientDetailsModal from "../../features/clients/ClientDetailsModal";
import { getClients } from "../../services/clientService";

const ClientManagement = () => {
  const navigate = useNavigate();

  const [clients] = useState(() => getClients());

  const [search, setSearch] = useState("");
  const [onboardingFilter, setOnboardingFilter] = useState("All");
  const [whatsappFilter, setWhatsappFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const clientsPerPage = 10;

  const [selectedClient, setSelectedClient] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        client.name.toLowerCase().includes(searchValue) ||
        client.company.toLowerCase().includes(searchValue) ||
        client.email.toLowerCase().includes(searchValue) ||
        client.phone.toLowerCase().includes(searchValue);

      const matchesOnboarding =
        onboardingFilter === "All" ||
        client.onboardingStatus === onboardingFilter;

      const matchesWhatsapp =
        whatsappFilter === "All" ||
        client.whatsappStatus === whatsappFilter;

      return (
        matchesSearch &&
        matchesOnboarding &&
        matchesWhatsapp
      );
    });
  }, [clients, search, onboardingFilter, whatsappFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredClients.length / clientsPerPage)
  );

  const startIndex = (currentPage - 1) * clientsPerPage;

  const currentClients = filteredClients.slice(
    startIndex,
    startIndex + clientsPerPage
  );

  const handleClearFilters = () => {
    setSearch("");
    setOnboardingFilter("All");
    setWhatsappFilter("All");
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleOnboardingChange = (value) => {
    setOnboardingFilter(value);
    setCurrentPage(1);
  };

  const handleWhatsappChange = (value) => {
    setWhatsappFilter(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const activeClients = clients.filter(
    (client) =>
      String(client.onboardingStatus || "").trim().toLowerCase() ===
      "completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar
          title="Client Management"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {/* Page heading */}
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8EAE2] bg-white px-3 py-1.5">
                <Users size={13} className="text-[#0D9488]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#398477]">
                  Client Workspace
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                Client Management
              </h1>

              <p className="mt-2 text-sm text-[#82918A]">
                Manage and monitor all your clients in one place.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin/clients/add")}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B8178] sm:self-center"
            >
              <Plus size={18} strokeWidth={2.3} />
              Add Client
            </button>
          </section>

          {/* Client overview cards */}
          <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E3ECE7] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] font-semibold text-[#82918A]">
                    Total Clients
                  </p>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B2A]">
                    {clients.length}
                  </h2>

                  <p className="mt-2 text-xs text-[#98A49F]">
                    All registered clients
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4F0] text-[#0D9488]">
                  <Users size={22} />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E3ECE7] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] font-semibold text-[#82918A]">
                    Active Clients
                  </p>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B2A]">
                    {activeClients}
                  </h2>

                  <p className="mt-2 text-xs text-[#98A49F]">
                    Clients with completed onboarding
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7F0] text-[#21865B]">
                  <UserCheck size={22} />
                </div>
              </div>
            </div>
          </section>

          {/* Search and filters */}
          <section className="mb-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={15} className="text-[#0D9488]" />
              <h2 className="text-sm font-bold text-[#263B35]">
                Search and Filters
              </h2>
            </div>

            <ClientFilters
              search={search}
              setSearch={handleSearchChange}
              onboardingFilter={onboardingFilter}
              setOnboardingFilter={handleOnboardingChange}
              whatsappFilter={whatsappFilter}
              setWhatsappFilter={handleWhatsappChange}
              onClear={handleClearFilters}
            />
          </section>

          {/* Client table */}
          <section id="all-clients" className="scroll-mt-6">
            <ClientTable
            clients={currentClients}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onViewClient={setSelectedClient}
            />
          </section>

          {/* Client details modal */}
          {selectedClient && (
            <ClientDetailsModal
              client={selectedClient}
              onClose={() => setSelectedClient(null)}
            />
          )}

          <footer className="mt-9 border-t border-[#E3EBE7] pt-5">
            <p className="text-center text-xs text-[#98A49F] sm:text-left">
              Copyright 2026 Waflow Business Automation. All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default ClientManagement;
