import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ClientFilters from "../components/ClientFilters";
import ClientTable from "../components/ClientTable";
import ClientDetailsModal from "../components/ClientDetailsModal";
import { getClients } from "../data/clientStorage";

const ClientManagement = () => {
  const navigate = useNavigate();

  // Load clients from localStorage
  const [clients] = useState(() => getClients());

  // Search and filter states
  const [search, setSearch] = useState("");
  const [onboardingFilter, setOnboardingFilter] = useState("All");
  const [whatsappFilter, setWhatsappFilter] = useState("All");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const clientsPerPage = 5;

  // Modal state
  const [selectedClient, setSelectedClient] = useState(null);

  // Mobile sidebar state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Filter clients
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

  // Pagination calculations
  const totalPages = Math.max(
    1,
    Math.ceil(filteredClients.length / clientsPerPage)
  );

  const startIndex = (currentPage - 1) * clientsPerPage;

  const currentClients = filteredClients.slice(
    startIndex,
    startIndex + clientsPerPage
  );

  // Clear all filters
  const handleClearFilters = () => {
    setSearch("");
    setOnboardingFilter("All");
    setWhatsappFilter("All");
    setCurrentPage(1);
  };

  // Handle search
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Handle onboarding filter
  const handleOnboardingChange = (value) => {
    setOnboardingFilter(value);
    setCurrentPage(1);
  };

  // Handle WhatsApp filter
  const handleWhatsappChange = (value) => {
    setWhatsappFilter(value);
    setCurrentPage(1);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="lg:pl-64">
        <Topbar
          title="Client Management"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          {/* Page Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Client Management
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage and monitor all your clients in one place.
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/clients/add")}
              className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
            >
              <Plus size={18} />
              Add Client
            </button>
          </div>

          {/* Client Count */}
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Clients
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {clients.length}
            </h2>
          </div>

          {/* Search and Filters */}
          <div className="mb-5">
            <ClientFilters
              search={search}
              setSearch={handleSearchChange}
              onboardingFilter={onboardingFilter}
              setOnboardingFilter={handleOnboardingChange}
              whatsappFilter={whatsappFilter}
              setWhatsappFilter={handleWhatsappChange}
              onClear={handleClearFilters}
            />
          </div>

          {/* Client Table */}
          <ClientTable
            clients={currentClients}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onViewClient={setSelectedClient}
          />

          {/* Client Details Modal */}
          {selectedClient && (
            <ClientDetailsModal
              client={selectedClient}
              onClose={() => setSelectedClient(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default ClientManagement;