import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function StatusBadge({ status }) {
  const styles = {
    Completed: "border-[#CDEBDD] bg-[#EAF7EF] text-[#16804A]",
    "In Progress": "border-[#D5E6F5] bg-[#EFF6FC] text-[#3676A8]",
    Pending: "border-[#F3E2C1] bg-[#FFF8E9] text-[#A66A16]",
    Connected: "border-[#CDEBDD] bg-[#EAF7EF] text-[#16804A]",
    Disconnected: "border-[#F4D5D5] bg-[#FFF1F1] text-[#B94B4B]",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[10px] font-semibold ${
        styles[status] || "border-[#E5EBE8] bg-[#F3F6F4] text-[#687A71]"
      }`}
    >
      <span className="mr-1.5 flex items-center">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      </span>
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
    <div className="w-full overflow-hidden rounded-2xl border border-[#E3EBE7] bg-white shadow-[0_8px_30px_rgba(18,60,58,0.04)]">
      <div className="flex items-center justify-between border-b border-[#EDF1EF] px-5 py-5 sm:px-6">
        <div>
          <h3 className="text-base font-bold text-[#203B36]">
            All Clients
          </h3>
          <p className="mt-1 text-xs text-[#91A099]">
            Manage your registered clients
          </p>
        </div>
      </div>

      <div className="w-full">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-[16%]" />
            <col className="w-[13%]" />
            <col className="w-[17%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[11%]" />
            <col className="w-[7%]" />
          </colgroup>

          <thead>
            <tr className="border-b border-[#E9EFEC] bg-[#F7FAF8]">
              {[
                "Client",
                "Company",
                "Email",
                "Phone",
                "WhatsApp",
                "Onboarding",
                "Created Date",
                "Action",
              ].map((heading) => (
                <th
                  key={heading}
                  className="break-words px-2 py-4 text-[9px] font-bold uppercase tracking-wide text-[#84958D] sm:px-3 sm:text-[10px]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EDF1EF]">
            {clients.length > 0 ? (
              clients.map((client) => (
                <tr
                  key={client.id}
                  className="transition-colors duration-150 hover:bg-[#F8FBF9]"
                >
                  <td className="px-2 py-4 sm:px-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D9EAE2] bg-gradient-to-br from-[#E7F3ED] to-[#D2E9DD] text-[10px] font-bold text-[#17695A] sm:flex">
                        {client.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <span className="break-words text-xs font-semibold text-[#30483F]">
                        {client.name}
                      </span>
                    </div>
                  </td>

                  <td className="break-words px-2 py-4 text-xs font-medium text-[#60736A] sm:px-3">
                    {client.company}
                  </td>

                  <td className="break-all px-2 py-4 text-[11px] text-[#71827A] sm:px-3 sm:text-xs">
                    {client.email}
                  </td>

                  <td className="break-words px-2 py-4 text-[11px] text-[#71827A] sm:px-3 sm:text-xs">
                    {client.phone}
                  </td>

                  <td className="px-2 py-4 sm:px-3">
                    <StatusBadge status={client.whatsappStatus} />
                  </td>

                  <td className="px-2 py-4 sm:px-3">
                    <StatusBadge status={client.onboardingStatus} />
                  </td>

                  <td className="break-words px-2 py-4 text-[10px] font-medium text-[#82918B] sm:px-3 sm:text-xs">
                    {new Date(`${client.createdDate}T00:00:00`).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </td>

                  <td className="px-2 py-4 pr-6 sm:px-3 sm:pr-8">
                    <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">

                      <button
                        type="button"
                        onClick={() => navigate(`/admin/clients/${client.id}`)}
                        aria-label={`Open full details for ${client.name}`}
                        title="Open full client details"
                        className="mx-1 cursor-pointer rounded-xl border border-[#B9DED0] bg-[#EAF5EF] p-2 text-[#087F70] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#8CC9B5] hover:bg-[#DCEFE7] hover:text-[#075E55] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="px-6 py-14 text-center">

                  <p className="mt-4 text-sm font-bold text-[#344B44]">
                    No clients found
                  </p>

                  <p className="mt-2 text-xs text-[#98A69F]">
                    Try changing your search or filter criteria.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-[#EDF1EF] bg-[#FCFDFC] px-5 py-4 sm:flex-row sm:px-6">
        <p className="text-xs font-medium text-[#82918B]">
          Showing {clients.length} clients on this page
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="rounded-xl border border-[#DFE9E5] bg-white p-2.5 text-[#60736A] transition hover:border-[#BFD9CE] hover:bg-[#EDF6F1] hover:text-[#0D9488] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="min-w-[110px] text-center text-xs font-bold text-[#476057]">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="rounded-xl border border-[#DFE9E5] bg-white p-2.5 text-[#60736A] transition hover:border-[#BFD9CE] hover:bg-[#EDF6F1] hover:text-[#0D9488] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientTable;
