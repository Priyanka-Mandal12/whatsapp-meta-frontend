import { Search, Filter, X } from "lucide-react";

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

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="mb-4 flex items-center gap-2">
        <Filter size={17} className="text-teal-700" />

        <h3 className="text-sm font-bold text-slate-800">
          Search & Filters
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Search */}
        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, company, email..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
          />

        </div>

        {/* Onboarding filter */}
        <select
          value={onboardingFilter}
          onChange={(e) => setOnboardingFilter(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        >
          <option value="All">All Onboarding Status</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
        </select>

        {/* WhatsApp filter */}
        <select
          value={whatsappFilter}
          onChange={(e) => setWhatsappFilter(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
        >
          <option value="All">All WhatsApp Status</option>
          <option value="Connected">Connected</option>
          <option value="Disconnected">Disconnected</option>
          <option value="Pending">Pending</option>
        </select>

      </div>

      {hasFilters && (
        <div className="mt-4 flex justify-end">

          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-2 text-xs font-semibold text-rose-600 hover:text-rose-700"
          >
            <X size={14} />
            Clear Filters
          </button>

        </div>
      )}

    </div>
  );
}

export default ClientFilters;