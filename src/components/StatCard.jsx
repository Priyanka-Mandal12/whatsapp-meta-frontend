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
      icon: "bg-blue-50 text-blue-600",
      indicator: "bg-blue-500",
    },
    green: {
      icon: "bg-emerald-50 text-emerald-600",
      indicator: "bg-emerald-500",
    },
    orange: {
      icon: "bg-orange-50 text-orange-600",
      indicator: "bg-orange-500",
    },
    teal: {
      icon: "bg-teal-50 text-teal-700",
      indicator: "bg-teal-500",
    },
  };

  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">

      {/* Card heading */}
      <div className="flex items-start justify-between gap-3">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}>
          <Icon size={23} />
        </div>

      </div>

      {/* Card footer */}
      <div className="mt-5 border-t border-slate-100 pt-4">

        <div className="flex flex-wrap items-center gap-2">

          <span className={`h-2 w-2 rounded-full ${styles.indicator}`} />

          <span className="text-xs font-semibold text-slate-700">
            {change}
          </span>

        </div>

        <p className="mt-2 text-xs text-slate-400">
          {description}
        </p>

      </div>

    </div>
  );
}

export default StatCard;