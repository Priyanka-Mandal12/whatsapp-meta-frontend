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
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getClients, saveClients } from "../data/clientStorage";

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 gap-3 rounded-xl p-2 transition hover:bg-[#F8FAF9]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
        <Icon size={18} strokeWidth={1.9} />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[#91A098]">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-[#263B35]">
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
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${
        completed
          ? "bg-[#E8F6EF] text-[#21865B] ring-[#CDEBDD]"
          : "bg-[#FFF5E8] text-[#B97829] ring-[#F6E5CA]"
      }`}
    >
      {completed ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
      {status || "Not configured"}
    </span>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
        <Icon size={21} strokeWidth={1.9} />
      </div>

      <div>
        <h2 className="text-base font-bold text-[#203B36]">{title}</h2>
        <p className="mt-1 text-xs text-[#91A098]">{description}</p>
      </div>
    </div>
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
      <div className="min-h-screen bg-[#F5F8F7]">
        <Sidebar
          activeItem="Clients"
          isMobileOpen={isMobileOpen}
          onClose={() => setIsMobileOpen(false)}
        />

        <div className="min-h-screen lg:pl-64">
          <Topbar
            title="Client Details"
            onMenuClick={() => setIsMobileOpen(true)}
          />

          <main className="p-5 sm:p-8">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#E3ECE7] bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5F0] text-[#0D9488]">
                <UsersFallback />
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#203B36]">
                Client not found
              </h2>

              <p className="mt-2 text-sm text-[#899790]">
                The requested client record could not be found.
              </p>

              <button
                type="button"
                onClick={() => navigate("/admin/clients")}
                className="mt-6 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B8178]"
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
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar
          title="Client Details"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {/* Back navigation */}
          <button
            type="button"
            onClick={() => navigate("/admin/clients")}
            className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#71847B] transition hover:text-[#0D9488]"
          >
            <ArrowLeft size={17} />
            Back to Clients
          </button>

          {/* Page heading */}
          <section className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D8EAE2] bg-white px-3 py-1.5">
                <UserRound size={13} className="text-[#0D9488]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#398477]">
                  Client Workspace
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                Client Details
              </h1>

              <p className="mt-2 text-sm text-[#82918A]">
                View client information and WhatsApp account configuration.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/admin/clients/${client.id}/edit`)}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/15 transition hover:-translate-y-0.5 hover:bg-[#0B8178] sm:self-center"
            >
              <Pencil size={16} />
              Edit Client
            </button>
          </section>

          {/* Client profile */}
          <section className="mb-6 rounded-2xl border border-[#E3ECE7] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#CBE5DC] bg-gradient-to-br from-[#E5F3ED] to-[#CBE5DC] text-xl font-bold text-[#155E53]">
                {initials}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold text-[#203B36]">
                  {client.name}
                </h2>

                <p className="mt-1 text-sm text-[#82918A]">
                  {client.company}
                </p>

                <p className="mt-2 text-[11px] font-medium text-[#A0ACA6]">
                  Client ID: {client.id}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <StatusBadge status={client.whatsappStatus} />
                <StatusBadge status={client.onboardingStatus} />
              </div>
            </div>
          </section>

          {/* Client information */}
          <section className="mb-6 rounded-2xl border border-[#E3ECE7] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-7">
            <SectionHeading
              icon={UserRound}
              title="Client Information"
              description="Basic contact and business information."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InfoItem
                icon={UserRound}
                label="Client Name"
                value={client.name}
              />

              <InfoItem
                icon={Building2}
                label="Company Name"
                value={client.company}
              />

              <InfoItem
                icon={Mail}
                label="Email Address"
                value={client.email}
              />

              <InfoItem
                icon={Phone}
                label="Phone Number"
                value={client.phone}
              />

              <InfoItem
                icon={Building2}
                label="Business Name"
                value={client.businessName}
              />

              <InfoItem
                icon={CalendarDays}
                label="Created Date"
                value={
                  client.createdDate
                    ? new Date(`${client.createdDate}T00:00:00`).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        }
                      )
                    : "Not available"
                }
              />
            </div>

            <div className="mt-7 rounded-xl border border-[#E6EEEA] bg-[#F8FAF9] p-4">
              <div className="flex items-center gap-2">
                <FileText size={17} className="text-[#0D9488]" />
                <h3 className="text-sm font-bold text-[#263B35]">Notes</h3>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#687A72]">
                {client.notes || "No notes available."}
              </p>
            </div>
          </section>

          {/* WhatsApp account information */}
          <section className="mb-6 rounded-2xl border border-[#E3ECE7] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] sm:p-7">
            <SectionHeading
              icon={MessageCircle}
              title="WhatsApp Account Information"
              description="WhatsApp Business account configuration."
            />

            <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-[#E6EEEA] bg-[#F8FAF9] p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
                <ShieldCheck size={18} />
              </div>

              <span className="text-sm font-semibold text-[#53655E]">
                Connection Status
              </span>

              <StatusBadge status={client.whatsappStatus} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

          {/* WhatsApp onboarding */}
          <section className="overflow-hidden rounded-2xl border border-[#D8EAE2] bg-white shadow-[0_2px_12px_rgba(18,60,58,0.035)]">
            <div className="border-b border-[#E7F0EB] bg-gradient-to-r from-[#F0F8F4] to-white px-5 py-5 sm:px-7">
              <SectionHeading
                icon={Link2}
                title="WhatsApp Onboarding"
                description="Manage the demo onboarding link for this client."
              />
            </div>

            <div className="p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-[#53655E]">
                  Onboarding Status
                </span>

                <StatusBadge status={client.onboardingStatus} />
              </div>

              <div className="rounded-xl border border-[#E3ECE7] bg-[#F8FAF9] p-4 sm:p-5">
                <label className="mb-2 block text-xs font-bold text-[#71847B]">
                  Generated Onboarding Link
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    readOnly
                    value={onboardingLink}
                    placeholder="No onboarding link generated yet"
                    className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#DCE7E1] bg-white px-4 py-3 text-sm text-[#263B35] outline-none transition placeholder:text-[#A4B0AA] focus:border-[#86C7B5]"
                  />

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    disabled={!onboardingLink}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#BBDCCF] bg-white px-5 py-3 text-sm font-semibold text-[#167568] transition hover:bg-[#EFF8F3] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Copy size={16} />
                    Copy Link
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#91A098]">
                    Last generated: {generatedAt || "Not generated"}
                  </p>

                  {onboardingLink && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#21865B]">
                      <CheckCircle2 size={13} />
                      Link generated
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleGenerateLink}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/10 transition hover:bg-[#0B8178]"
                >
                  <RefreshCw size={16} />
                  {onboardingLink
                    ? "Regenerate Link"
                    : "Generate Onboarding Link"}
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-[#E7ECE9] bg-[#FAFCFB] p-4">
                <p className="text-xs leading-5 text-[#84938C]">
                  Demo interface only. This link does not initiate a real Meta
                  WhatsApp Embedded Signup or connect a WhatsApp Business
                  account.
                </p>
              </div>
            </div>
          </section>

          <footer className="mt-9 border-t border-[#E3EBE7] pt-5">
            <p className="text-center text-xs text-[#98A49F] sm:text-left">
              Copyright 2026 Waflow Business Automation. All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

function UsersFallback() {
  return <UserRound size={25} />;
}

export default ClientDetails;
