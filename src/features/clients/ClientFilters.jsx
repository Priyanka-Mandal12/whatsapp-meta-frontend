import { Search, Filter, X, ChevronDown } from "lucide-react";

function ClientFilters({
  search,
  setSearch,
  onboardingFilter,
  setOnboardingFilter,
  whatsappFilter,
  setWhatsappFilter,
  onClear,
}) {
  const hasFilters =
    search || onboardingFilter !== "All" || whatsappFilter !== "All";

  const selectClass =
    "h-12 w-full appearance-none rounded-xl border border-slate-200 bg-[#FAFCFB] px-4 pr-10 text-sm font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10";

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F1EE] text-[#0D766D]">
            <Filter size={18} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#172B2A]">
              Search & Filters
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Find and organise your client records
            </p>
          </div>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700"
          >
            <X size={14} />
            Clear Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, company, email..."
            aria-label="Search clients"
            className="h-12 w-full rounded-xl border border-slate-200 bg-[#FAFCFB] py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </div>

        {/* Onboarding filter */}
        <div className="relative">
          <select
            value={onboardingFilter}
            onChange={(e) => setOnboardingFilter(e.target.value)}
            aria-label="Filter by onboarding status"
            className={selectClass}
          >
            <option value="All">All Onboarding Status</option>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending">Pending</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>

        {/* WhatsApp filter */}
        <div className="relative">
          <select
            value={whatsappFilter}
            onChange={(e) => setWhatsappFilter(e.target.value)}
            aria-label="Filter by WhatsApp status"
            className={selectClass}
          >
            <option value="All">All WhatsApp Status</option>
            <option value="Connected">Connected</option>
            <option value="Disconnected">Disconnected</option>
            <option value="Pending">Pending</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
          <p className="text-xs font-medium text-slate-500">
            Filters are currently applied
          </p>
        </div>
      )}
    </div>
  );
}

export default ClientFilters;
