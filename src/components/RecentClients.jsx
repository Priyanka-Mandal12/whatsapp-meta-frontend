import { ArrowRight, Eye } from "lucide-react";

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-[#E8F6EF] text-[#21865B] ring-[#CDEBDD]",
    "In Progress": "bg-[#EDF4FF] text-[#4779C7] ring-[#D9E7FC]",
    Pending: "bg-[#FFF5E8] text-[#B97829] ring-[#F6E5CA]",
    Connected: "bg-[#E8F6EF] text-[#21865B] ring-[#CDEBDD]",
    Disconnected: "bg-[#FFF0F0] text-[#C45B5B] ring-[#F5DADA]",
    "Not Connected": "bg-[#FFF0F0] text-[#C45B5B] ring-[#F5DADA]",
  };

  const currentStatus = status || "Not Set";
  const style =
    styles[currentStatus] ||
    "bg-[#F1F4F2] text-[#687771] ring-[#E4EAE6]";

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {currentStatus}
    </span>
  );
}

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "CL";
}

function RecentClients({ clients = [], onViewAll, onViewClient }) {
  const recentClients = [...clients]
    .sort(
      (a, b) =>
        new Date(b.createdDate || 0).getTime() -
        new Date(a.createdDate || 0).getTime()
    )
    .slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E6EEEA] bg-white shadow-[0_2px_12px_rgba(18,60,58,0.035)]">
      <div className="flex flex-col gap-3 border-b border-[#EDF1EF] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h3 className="text-base font-bold tracking-tight text-[#172B2A]">
            Recent Clients
          </h3>
          <p className="mt-1 text-xs text-[#899790]">
            A quick overview of your latest client activity
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#DCEAE4] bg-[#F5FAF7] px-4 py-2.5 text-xs font-semibold text-[#167568] transition hover:border-[#BBDCCF] hover:bg-[#EAF5EF]"
        >
          View All Clients
          <ArrowRight size={15} />
        </button>
      </div>

      {recentClients.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF7F3] text-[#0D9488]">
            <Eye size={23} />
          </div>

          <h4 className="text-sm font-semibold text-[#263B35]">
            No clients yet
          </h4>

          <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#98A49F]">
            Your recently added clients will appear here once you start
            managing your workspace.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3 p-3 sm:p-4 xl:hidden">
            {recentClients.map((client) => (
              <article
                key={client.id}
                className="min-w-0 rounded-xl border border-[#E5EEEA] bg-[#FCFDFC] p-4"
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D5EAE2] bg-gradient-to-br from-[#E6F3ED] to-[#D2E9DE] text-xs font-bold text-[#176B5C]">
                      {getInitials(client.name)}
                    </div>

                    <div className="min-w-0">
                      <p className="break-words text-sm font-semibold text-[#263B35]">
                        {client.name || "Unnamed Client"}
                      </p>
                      <p className="mt-0.5 break-all text-xs text-[#98A49F]">
                        {client.email || "-"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onViewClient?.(client)}
                    aria-label={`View ${client.name || "client"} details`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2ECE7] bg-white text-[#398477] transition hover:border-[#B9DCCF] hover:bg-[#EFF8F3] hover:text-[#0D766A]"
                  >
                    <Eye size={17} />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#EDF1EF] pt-3 sm:grid-cols-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#91A099]">
                      Company
                    </p>
                    <p className="mt-1 break-words text-xs font-medium text-[#52645C]">
                      {client.company || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#91A099]">
                      Created Date
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#778780]">
                      {formatDate(client.createdDate)}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#91A099]">
                      WhatsApp
                    </p>
                    <div className="mt-1">
                      <StatusBadge status={client.whatsappStatus} />
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#91A099]">
                      Onboarding
                    </p>
                    <div className="mt-1">
                      <StatusBadge status={client.onboardingStatus} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto xl:block">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F8FAF9]">
                  {[
                    "Client",
                    "Company",
                    "WhatsApp",
                    "Onboarding",
                    "Created Date",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#84938C] sm:px-6"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EEF2F0]">
                {recentClients.map((client) => (
                  <tr
                    key={client.id}
                    className="transition-colors hover:bg-[#FAFCFB]"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex min-w-[190px] items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D5EAE2] bg-gradient-to-br from-[#E6F3ED] to-[#D2E9DE] text-xs font-bold text-[#176B5C]">
                          {getInitials(client.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#263B35]">
                            {client.name || "Unnamed Client"}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#98A49F]">
                            {client.email || "-"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-[#52645C] sm:px-6">
                      {client.company || "-"}
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <StatusBadge status={client.whatsappStatus} />
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <StatusBadge status={client.onboardingStatus} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-[#778780] sm:px-6">
                      {formatDate(client.createdDate)}
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        onClick={() => onViewClient?.(client)}
                        aria-label={`View ${client.name || "client"} details`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2ECE7] bg-white text-[#398477] transition hover:border-[#B9DCCF] hover:bg-[#EFF8F3] hover:text-[#0D766A]"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#EDF1EF] px-5 py-3.5 sm:px-6">
            <p className="text-xs font-medium text-[#91A098]">
              Showing {recentClients.length} recent{" "}
              {recentClients.length === 1 ? "client" : "clients"}
            </p>
          </div>
        </>
      )}
    </section>
  );
}

export default RecentClients;
