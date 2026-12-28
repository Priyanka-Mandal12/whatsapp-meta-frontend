import { Eye, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-emerald-50 text-emerald-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Pending: "bg-orange-50 text-orange-700",
    Connected: "bg-emerald-50 text-emerald-700",
    Disconnected: "bg-rose-50 text-rose-700",
  };


  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function ClientTable({
  clients,
  currentPage,
  totalPages,
  onPageChange,
  onViewClient,
}) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Table header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">

        <div>
          <h3 className="text-base font-bold text-slate-900">
            All Clients
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Manage your registered clients
          </p>
        </div>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[1050px] text-left">

          <thead>
            <tr className="bg-slate-50">

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Client
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Company
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Email
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Phone
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                WhatsApp
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Onboarding
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Created Date
              </th>

              <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Action
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {clients.length > 0 ? (

              clients.map((client) => (

                <tr
                  key={client.id}
                  className="transition hover:bg-slate-50"
                >

                  <td className="whitespace-nowrap px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                        {client.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")}
                      </div>

                      <span className="text-sm font-semibold text-slate-800">
                        {client.name}
                      </span>

                    </div>

                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                    {client.company}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                    {client.email}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                    {client.phone}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={client.whatsappStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={client.onboardingStatus} />
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {new Date(`${client.createdDate}T00:00:00`).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </td>

                  <td className="px-5 py-4">

                    <button
                      type="button"
                      onClick={() => onViewClient(client)}
                      aria-label={`View ${client.name}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/admin/clients/${client.id}`)}
                      aria-label={`Open full details for ${client.name}`}
                      title="Open full client details"
                      className="ml-1 rounded-lg p-2 text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <ExternalLink size={18} />
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="8" className="px-6 py-14 text-center">

                  <p className="text-sm font-semibold text-slate-700">
                    No clients found
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    Try changing your search or filter criteria.
                  </p>

                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:px-6">

        <p className="text-xs text-slate-500">
          Showing {clients.length} clients on this page
        </p>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="px-3 text-xs font-semibold text-slate-700">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default ClientTable;
