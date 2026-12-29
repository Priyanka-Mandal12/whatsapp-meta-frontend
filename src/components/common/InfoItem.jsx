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

export default InfoItem;
