import { CheckCircle2, Clock3 } from "lucide-react";

function StatusBadge({ status, variant = "default" }) {
  if (variant === "table") {
    const styles = {
      Completed: "border-[#CDEBDD] bg-[#EAF7EF] text-[#16804A]",
      "In Progress": "border-[#D5E6F5] bg-[#EFF6FC] text-[#3676A8]",
      Pending: "border-[#F3E2C1] bg-[#FFF8E9] text-[#A66A16]",
      Connected: "border-[#CDEBDD] bg-[#EAF7EF] text-[#16804A]",
      Disconnected: "border-[#F4D5D5] bg-[#FFF1F1] text-[#B94B4B]",
    };

    return (
      <span
        className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[10px] font-semibold ${
          styles[status] || "border-[#E5EBE8] bg-[#F3F6F4] text-[#687A71]"
        }`}
      >
        <span className="mr-1.5 flex items-center">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
        </span>
        {status}
      </span>
    );
  }

  if (variant === "recent") {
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

export default StatusBadge;
