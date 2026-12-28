import { Menu, ShieldCheck } from "lucide-react";

function Topbar({ onMenuClick, title = "Dashboard" }) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">

      <div className="flex items-center gap-4">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {title}
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            Manage your business workspace
          </p>
        </div>

      </div>

      <div className="flex items-center gap-3 sm:gap-5">

        <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 sm:flex">

          <ShieldCheck size={15} className="text-emerald-600" />

          <span className="text-xs font-semibold text-emerald-700">
            Admin Portal
          </span>

        </div>

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-800">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-800">
              Admin User
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;