import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  MessageCircle,
  X,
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
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">

          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-3 text-left cursor-pointer">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
              <MessageCircle size={22} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-widest text-slate-900">
                WAFLOW
              </h1>

              <p className="text-[9px] font-semibold tracking-widest text-slate-400">
                BUSINESS AUTOMATION
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7">

          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Main Menu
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
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                      ? "bg-teal-50 text-teal-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                >
                  <Icon size={19} />

                  <span>{item.name}</span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-teal-600" />
                  )}
                </button>
              );
            })}

          </nav>

        </div>

        {/* Admin profile */}
        <div className="border-t border-slate-100 p-4">

          <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-800">
              AD
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-800">
                Admin User
              </p>

              <p className="truncate text-xs text-slate-500">
                Super Administrator
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;
