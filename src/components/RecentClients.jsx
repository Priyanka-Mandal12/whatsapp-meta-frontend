import { ArrowRight, Eye } from "lucide-react";

function StatusBadge({ status, type }) {
  const statusStyles = {
    Completed: "bg-emerald-50 text-emerald-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Pending: "bg-orange-50 text-orange-700",
    Connected: "bg-emerald-50 text-emerald-700",
    Disconnected: "bg-rose-50 text-rose-700",
    "Not Connected": "bg-rose-50 text-rose-700",
  };

  const className =
    statusStyles[status] || "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold ${className}`}
    >
      {type === "whatsapp" && (
        <span className="mr-1.5">●</span>
      )}

      {status || "Not Set"}
    </span>
  );
}

// Generate initials from the client's name.
function getInitials(name) {
  if (!name || !name.trim()) {
    return "CL";
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function RecentClients({ clients = [], onViewAll, onViewClient }) {
  // Sort by creation date and show the five newest clients.
  const recentClients = [...clients]
    .sort((a, b) => {
      const dateA = Date.parse(a.createdDate || "") || 0;
      const dateB = Date.parse(b.createdDate || "") || 0;

      return dateB - dateA;
    })
    .slice(0, 5);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Table heading */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">

        <div>
          <h3 className="text-base font-bold text-slate-900">
            Recent Clients
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Recently added clients to your workspace
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-teal-700 transition hover:bg-teal-50"
        >
          View All
          <ArrowRight size={15} />
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px] text-left">

          <thead>
            <tr className="bg-slate-50">

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Client
              </th>

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Company
              </th>

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                WhatsApp
              </th>

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Onboarding
              </th>

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Created Date
              </th>

              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Action
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {recentClients.length > 0 ? (
              recentClients.map((client) => (
                <tr
                  key={client.id}
                  className="transition hover:bg-slate-50/80"
                >

                  {/* Client information */}
                  <td className="whitespace-nowrap px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                        {getInitials(client.name)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {client.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {client.email}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* Company */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-600">
                    {client.company}
                  </td>

                  {/* WhatsApp status */}
                  <td className="px-6 py-4">
                    <StatusBadge
                      status={client.whatsappStatus}
                      type="whatsapp"
                    />
                  </td>

                  {/* Onboarding status */}
                  <td className="px-6 py-4">
                    <StatusBadge
                      status={client.onboardingStatus}
                      type="onboarding"
                    />
                  </td>

                  {/* Date */}
                  <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-slate-500">
                    {client.createdDate || "—"}
                  </td>

                  {/* View action */}
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onViewClient?.(client)}
                      aria-label={`View ${client.name}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Eye size={17} />
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-sm text-slate-400"
                >
                  No clients have been added yet.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Table footer */}
      <div className="border-t border-slate-100 px-6 py-4">

        <p className="text-xs text-slate-400">
          Showing {recentClients.length} recent clients
        </p>

      </div>

    </div>
  );
}

export default RecentClients;