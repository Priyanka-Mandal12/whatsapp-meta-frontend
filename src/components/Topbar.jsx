import { Menu, ShieldCheck } from "lucide-react";

function Topbar({ onMenuClick, title = "Dashboard" }) {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#E5ECE9] bg-white/95 px-5 backdrop-blur-xl sm:px-8 lg:px-10">

      {/* Page Heading */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-xl border border-[#E5ECE9] p-2.5 text-[#345B55] transition hover:border-[#B8D8CE] hover:bg-[#F0F7F4] lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold tracking-tight text-[#172B2A] sm:text-xl">
            {title}
          </h2>

          <p className="mt-0.5 hidden text-xs font-medium text-[#849590] sm:block">
            Manage your business workspace
          </p>
        </div>
      </div>

      {/* Admin Information */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-6">

        <div className="hidden items-center gap-2 rounded-full border border-[#D5EAE2] bg-[#F0F8F4] px-3.5 py-2 sm:flex">
          <ShieldCheck size={16} className="text-[#0D9488]" />

          <span className="text-xs font-semibold text-[#167568]">
            Admin Portal
          </span>
        </div>

        <div className="hidden h-9 w-px bg-[#E8EEEB] sm:block" />

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBE5DC] bg-gradient-to-br from-[#E5F3ED] to-[#CBE5DC] text-sm font-bold text-[#155E53] shadow-sm">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#203B36]">
              Admin User
            </p>

            <p className="mt-0.5 text-[11px] font-medium text-[#899993]">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Topbar;
