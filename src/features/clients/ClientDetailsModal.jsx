import {
  X,
  UserRound,
  Building2,
  Mail,
  Phone,
  MessageCircle,
  CalendarDays,
  FileText,
} from "lucide-react";

function ClientDetailsModal({ client, onClose }) {
  if (!client) return null;

  const details = [
    { label: "Client Name", value: client.name, icon: UserRound },
    { label: "Company Name", value: client.company, icon: Building2 },
    { label: "Email Address", value: client.email, icon: Mail },
    { label: "Phone Number", value: client.phone, icon: Phone },
    {
      label: "Business Name",
      value: client.businessName || "Not provided",
      icon: Building2,
    },
    {
      label: "WhatsApp Status",
      value: client.whatsappStatus,
      icon: MessageCircle,
    },
    {
      label: "Onboarding Status",
      value: client.onboardingStatus,
      icon: UserRound,
    },
    {
      label: "Created Date",
      value: new Date(`${client.createdDate}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }
      ),
      icon: CalendarDays,
    },
  ];

  const initials = (client.name || "CL")
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">
                Client workspace
              </span>
            </div>

            <h2
              id="client-modal-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Client Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Complete client information and account overview
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close client details"
            className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
          >
            <X size={19} />
          </button>
        </div>

        {/* Client profile */}
        <div className="border-b border-slate-100 bg-gradient-to-r from-[#F0F7F5] via-white to-[#F7FAF9] px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-teal-100 bg-[#DCE9E6] text-lg font-bold text-[#123C3A] shadow-sm">
              {initials}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-lg font-bold text-[#172B2A]">
                {client.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {client.company}
              </p>

              <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-teal-700">
                <MessageCircle size={13} />
                WhatsApp client account
              </div>
            </div>
          </div>
        </div>

        {/* Information */}
        <div className="px-6 py-6">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800">
              General Information
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Contact details and account status
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-[#FAFCFB] p-4 transition hover:border-teal-100 hover:bg-[#F5F9F8]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F1EE] text-[#0D766D]">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {item.label}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-[#172B2A]">
                      {item.value || "Not provided"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        <div className="mx-6 mb-6 rounded-xl border border-slate-200 bg-[#FAFCFB] p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7F1EE] text-teal-700">
              <FileText size={16} />
            </div>

            <p className="text-sm font-bold text-slate-800">
              Notes
            </p>
          </div>

          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
            {client.notes || "No notes available."}
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-100 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#123C3A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D514B] focus:outline-none focus:ring-4 focus:ring-teal-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientDetailsModal;
