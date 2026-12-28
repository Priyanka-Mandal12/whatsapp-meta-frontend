import { X, UserRound, Building2, Mail, Phone, MessageCircle, CalendarDays, FileText } from "lucide-react";

function ClientDetailsModal({ client, onClose }) {
  if (!client) return null;

  const details = [
    {
      label: "Client Name",
      value: client.name,
      icon: UserRound,
    },
    {
      label: "Company Name",
      value: client.company,
      icon: Building2,
    },
    {
      label: "Email Address",
      value: client.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: client.phone,
      icon: Phone,
    },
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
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
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-6">

          <div>
            <h2
              id="client-modal-title"
              className="text-xl font-bold text-slate-900"
            >
              Client Details
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Complete client information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close client details"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* Client profile */}
        <div className="flex items-center gap-4 border-b border-slate-100 bg-slate-50/70 p-6">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-lg font-bold text-teal-800">
            {client.name
              .split(" ")
              .map((word) => word[0])
              .slice(0, 2)
              .join("")}
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {client.name}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {client.company}
            </p>
          </div>

        </div>

        {/* Information */}
        <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">

          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    {item.label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                    {item.value}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

        {/* Notes */}
        <div className="mx-6 mb-6 rounded-xl border border-slate-200 p-4">

          <div className="flex items-center gap-2">
            <FileText size={17} className="text-teal-700" />

            <p className="text-sm font-bold text-slate-800">
              Notes
            </p>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {client.notes || "No notes available."}
          </p>

        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-100 p-5">

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}

export default ClientDetailsModal;