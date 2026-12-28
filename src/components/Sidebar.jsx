import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  MessageCircle,
  X,
  ChevronRight,
} from "lucide-react";

function Sidebar({
  isMobileOpen,
  onClose,
  onPlaceholderClick,
  activeItem = "Dashboard",
}) {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      name: "Clients",
      icon: Users,
      path: "/admin/clients",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
  ];

  const handleNavigation = (item) => {
    if (item.path) {
      navigate(item.path);
    } else {
      onPlaceholderClick?.(item.name);
    }

    onClose?.();
  };

  const handleLogout = () => {
    navigate("/admin/login");
    onClose?.();
  };

  return (
    <>
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-[#123C3A] text-white shadow-2xl shadow-[#123C3A]/10 transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="flex cursor-pointer items-center gap-3 text-left"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#20B8A7] to-[#0D9488] shadow-lg shadow-black/20">
              <MessageCircle size={23} strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-[0.12em] text-white">
                WAFLOW
              </h1>
              <p className="mt-0.5 text-[9px] font-semibold tracking-[0.19em] text-[#A8C8C1]">
                BUSINESS AUTOMATION
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-xl p-2 text-[#A8C8C1] transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-8">
          <p className="mb-5 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BAFA7]">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#DCEFEA] text-[#123C3A] shadow-lg shadow-black/10"
                      : "text-[#C1D7D1] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.4 : 1.9}
                    className={
                      isActive
                        ? "text-[#0D9488]"
                        : "text-[#9CBEB6] transition-colors group-hover:text-white"
                    }
                  />

                  <span className="flex-1 text-left">{item.name}</span>

                  {isActive && (
                    <ChevronRight size={17} className="text-[#0D9488]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Admin Profile and Logout */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DCEFEA] to-[#A8D6CB] text-sm font-bold text-[#123C3A]">
              AD
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                Admin User
              </p>
              <p className="truncate text-xs text-[#A8C8C1]">
                Super Administrator
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#F2B9B9] transition-all duration-200 hover:bg-rose-400/10 hover:text-white"
          >
            <LogOut size={19} />
            Logout
          </button>

          <div className="mt-5 border-t border-white/10 pt-4 text-center">
            <p className="text-[10px] font-medium tracking-wide text-[#7FA59C]">
              WAFLOW WORKSPACE
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
