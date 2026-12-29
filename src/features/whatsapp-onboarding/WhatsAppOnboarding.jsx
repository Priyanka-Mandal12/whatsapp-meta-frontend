import {
  Link2,
  Copy,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import StatusBadge from "../../components/common/StatusBadge";
import SectionHeading from "../../components/common/SectionHeading";

const WhatsAppOnboarding = ({
  client,
  onboardingLink,
  generatedAt,
  onCopyLink,
  onGenerateLink,
}) => {
  return (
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
              onClick={onCopyLink}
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
            onClick={onGenerateLink}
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
  );
};

export default WhatsAppOnboarding;
