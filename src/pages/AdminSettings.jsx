import { useState } from "react";
import { UserRound, LockKeyhole, ShieldCheck, Save } from "lucide-react";
import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function AdminSettings() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (
      !passwords.current ||
      !passwords.newPassword ||
      !passwords.confirm
    ) {
      toast.error("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      toast.error("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    toast("Password updates require backend authentication. No changes were saved.", {
      icon: "ℹ️",
      duration: 4000,
    });

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        activeItem="Settings"
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar onMenuClick={() => setIsMobileOpen(true)} />

        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">
          <section className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
              Workspace Management
            </p>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Admin Settings
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your administrator profile and account preferences.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-1">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <UserRound size={22} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Admin Profile
                  </h2>
                  <p className="text-xs text-slate-500">
                    Administrator account
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center border-b border-slate-100 pb-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-2xl font-extrabold text-teal-800">
                  AU
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Admin User
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  admin@example.com
                </p>

                <span className="mt-3 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  Super Administrator
                </span>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-teal-700"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Account access
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    This is demonstration profile information. Live account
                    management is not connected.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <LockKeyhole size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Change Password
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Password management interface
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="current"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Current Password
                  </label>
                  <input
                    id="current"
                    name="current"
                    type="password"
                    autoComplete="current-password"
                    value={passwords.current}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newPassword"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    autoComplete="new-password"
                    value={passwords.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    Use at least 8 characters.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirm"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm"
                    name="confirm"
                    type="password"
                    autoComplete="new-password"
                    value={passwords.confirm}
                    onChange={handlePasswordChange}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                  />
                </div>

                <div className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
                  Demo interface only. Password changes are not saved because
                  authentication and backend services are not connected.
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:bg-teal-800 sm:w-auto"
                >
                  <Save size={17} />
                  Update Password
                </button>
              </form>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminSettings;
