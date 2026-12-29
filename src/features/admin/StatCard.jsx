function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
}) {
  const colorStyles = {
    blue: {
      icon: "bg-[#EDF4FF] text-[#4779C7]",
      indicator: "bg-[#4779C7]",
    },
    green: {
      icon: "bg-[#EAF7F0] text-[#21865B]",
      indicator: "bg-[#21865B]",
    },
    orange: {
      icon: "bg-[#FFF4E8] text-[#D58A37]",
      indicator: "bg-[#D58A37]",
    },
    teal: {
      icon: "bg-[#E6F4F0] text-[#0D9488]",
      indicator: "bg-[#0D9488]",
    },
  };

  const styles = colorStyles[color] || colorStyles.teal;

  return (
    <div className="group rounded-2xl border border-[#E6EEEA] bg-white p-5 shadow-[0_2px_12px_rgba(18,60,58,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9E3D9] hover:shadow-[0_12px_30px_rgba(18,60,58,0.08)] sm:p-6">

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#71817B]">
            {title}
          </p>

          <h3 className="mt-4 text-3xl font-bold tracking-tight text-[#172B2A] sm:text-[34px]">
            {value}
          </h3>
        </div>

        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${styles.icon}`}>
          {Icon && <Icon size={22} strokeWidth={2} />}
        </div>
      </div>

      <div className="mt-6 border-t border-[#EEF2F0] pt-4">
        {change && (
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${styles.indicator}`} />
            <span className="text-xs font-semibold text-[#53655E]">
              {change}
            </span>
          </div>
        )}

        <p className="text-xs leading-relaxed text-[#98A49F]">
          {description}
        </p>
      </div>

    </div>
  );
}

export default StatCard;
