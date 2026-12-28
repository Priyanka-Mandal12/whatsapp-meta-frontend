import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Building2,
  Mail,
  Phone,
  MessageCircle,
  CalendarDays,
  FileText,
  Copy,
  RefreshCw,
  Pencil,
  CheckCircle2,
  Clock3,
  Link2,
} from "lucide-react";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getClients, saveClients } from "../data/clientStorage";

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not configured"}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const completed = status === "Completed" || status === "Connected";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        completed
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {completed ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}
      {status || "Not configured"}
    </span>
  );
}

const ClientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const clients = getClients();
  const client = clients.find((item) => String(item.id) === String(id));

  const [onboardingLink, setOnboardingLink] = useState(
    client?.onboardingLink || ""
  );
  const [generatedAt, setGeneratedAt] = useState(
    client?.onboardingGeneratedAt || ""
  );

  if (!client) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Sidebar activeItem="Clients" />
        <div className="lg:pl-64">
          <Topbar title="Client Details" />
          <main className="p-6 lg:p-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <h2 className="text-xl font-bold text-slate-900">
                Client not found
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                The requested client record could not be found.
              </p>
              <button
                type="button"
                onClick={() => navigate("/admin/clients")}
                className="mt-5 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Back to Clients
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const saveOnboardingData = (link, date) => {
    const updatedClients = clients.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            onboardingLink: link,
            onboardingGeneratedAt: date,
            onboardingStatus: "In Progress",
          }
        : item
    );

    saveClients(updatedClients);
  };

  const handleGenerateLink = () => {
    const link = `https://example.com/whatsapp-onboarding/${client.id}-${Date.now()}`;
    const date = new Date().toLocaleString("en-IN");

    saveOnboardingData(link, date);
    setOnboardingLink(link);
    setGeneratedAt(date);

    toast.success("Demo onboarding link generated!");
  };

  const handleCopyLink = async () => {
    if (!onboardingLink) {
      toast.error("Generate an onboarding link first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(onboardingLink);
      toast.success("Onboarding link copied!");
    } catch {
      toast.error("Unable to copy the link.");
    }
  };

  const initials = client.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="lg:pl-64">
        <Topbar
          title="Client Details"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <button
              type="button"
              onClick={() => navigate("/admin/clients")}
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
            >
              <ArrowLeft size={17} />
              Back to Clients
            </button>

            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Client Details
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  View client information and WhatsApp account configuration.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/admin/clients/${client.id}/edit`)}
                className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
              >
                <Pencil size={16} />
                Edit Client
              </button>
            </div>

            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-xl font-bold text-teal-800">
                  {initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    {client.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {client.company}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-400">
                    Client ID: {client.id}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={client.whatsappStatus} />
                  <StatusBadge status={client.onboardingStatus} />
                </div>
              </div>
            </section>

            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <h2 className="text-base font-bold text-slate-900">
                  Client Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Basic contact and business information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <InfoItem icon={UserRound} label="Client Name" value={client.name} />
                <InfoItem icon={Building2} label="Company Name" value={client.company} />
                <InfoItem icon={Mail} label="Email Address" value={client.email} />
                <InfoItem icon={Phone} label="Phone Number" value={client.phone} />
                <InfoItem icon={Building2} label="Business Name" value={client.businessName} />
                <InfoItem
                  icon={CalendarDays}
                  label="Created Date"
                  value={
                    client.createdDate
                      ? new Date(`${client.createdDate}T00:00:00`).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                      : "Not available"
                  }
                />
              </div>

              <div className="mt-7 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <FileText size={17} className="text-teal-700" />
                  <h3 className="text-sm font-bold text-slate-800">Notes</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {client.notes || "No notes available."}
                </p>
              </div>
            </section>

            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MessageCircle size={21} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    WhatsApp Account Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    WhatsApp Business account configuration.
                  </p>
                </div>
              </div>

              <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-4">
                <span className="text-sm font-medium text-slate-600">
                  Connection Status
                </span>
                <StatusBadge status={client.whatsappStatus} />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <InfoItem
                  icon={Building2}
                  label="Meta Business Account"
                  value={client.metaBusinessAccount || client.metaBusinessName}
                />
                <InfoItem
                  icon={Link2}
                  label="Meta Business Account ID"
                  value={client.metaBusinessId}
                />
                <InfoItem
                  icon={MessageCircle}
                  label="WhatsApp Business Account ID (WABA ID)"
                  value={client.wabaId}
                />
                <InfoItem
                  icon={Phone}
                  label="Phone Number ID"
                  value={client.phoneNumberId}
                />
                <InfoItem
                  icon={Phone}
                  label="Connected Phone Number"
                  value={client.connectedPhone}
                />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Link2 size={21} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    WhatsApp Onboarding
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage the demo onboarding link for this client.
                  </p>
                </div>
              </div>

              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-slate-600">
                  Onboarding Status
                </span>
                <StatusBadge status={client.onboardingStatus} />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Generated Onboarding Link
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    readOnly
                    value={onboardingLink}
                    placeholder="No onboarding link generated yet"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
                  />

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    disabled={!onboardingLink}
                    className="flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white px-4 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Copy size={16} />
                    Copy Link
                  </button>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  Last generated: {generatedAt || "Not generated"}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleGenerateLink}
                  className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  <RefreshCw size={16} />
                  {onboardingLink ? "Regenerate Link" : "Generate Onboarding Link"}
                </button>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-400">
                Demo interface only. This link does not initiate a real Meta
                WhatsApp Embedded Signup or connect a WhatsApp Business account.
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClientDetails;
