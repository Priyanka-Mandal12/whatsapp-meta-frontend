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

export default SectionHeading;
