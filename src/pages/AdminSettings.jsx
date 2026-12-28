import { useState } from "react";
import {
  UserRound,
  LockKeyhole,
  ShieldCheck,
  Save,
  Mail,
  KeyRound,
  AlertCircle,
  Settings2,
} from "lucide-react";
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

    toast(
      "Password updates require backend authentication. No changes were saved.",
      {
        icon: "ℹ️",
        duration: 4000,
      }
    );

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-[#DFE9E5] bg-[#FCFDFC] px-4 py-2.5 text-sm font-medium text-[#203B36] outline-none transition-all placeholder:font-normal placeholder:text-[#A2B0AA] hover:border-[#BFD9CE] focus:border-[#0D9488] focus:bg-white focus:ring-4 focus:ring-[#0D9488]/10";

  const labelClass =
    "mb-1.5 block text-sm font-semibold text-[#344B44]";

  return (
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        activeItem="Settings"
      />

      <div className="min-h-screen lg:pl-64">
        <Topbar
          title="Admin Settings"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8">
          {/* Page Heading */}
          <section className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full border border-[#CDE7DD] bg-[#EAF5EF] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#167568]">
                Workspace Management
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
              Admin Settings
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#82918B]">
              Manage your administrator profile and account security
              preferences from one place.
            </p>
          </section>

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">
            {/* Admin Profile */}
            <section className="overflow-hidden rounded-2xl border border-[#E3EBE7] bg-white shadow-[0_8px_30px_rgba(18,60,58,0.04)] xl:col-span-3">
              <div className="border-b border-[#EDF1EF] px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
                    <UserRound size={20} />
                  </div>

                  <div>
                    <h2 className="text-sm font-bold text-[#203B36]">
                      Admin Profile
                    </h2>
                    <p className="mt-0.5 text-xs text-[#91A099]">
                      Administrator account
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-7">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="flex h-24 w-24 items-center justify-center rounded-[28px] border-4 border-white bg-gradient-to-br from-[#DCEFE7] to-[#A9D7C9] text-3xl font-extrabold text-[#155E53] shadow-lg shadow-[#123C3A]/10">
                      AU
                    </div>

                    <span className="absolute bottom-0 right-0 h-5 w-5 rounded-full border-[3px] border-white bg-[#16A36A]" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#203B36]">
                    Admin User
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-sm text-[#82918B]">
                    <Mail size={15} />
                    admin@example.com
                  </div>

                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#CDE7DD] bg-[#EAF5EF] px-3.5 py-1.5 text-xs font-bold text-[#167568]">
                    <ShieldCheck size={14} />
                    Super Administrator
                  </span>
                </div>

                <div className="my-7 border-t border-[#EDF1EF]" />

                <div className="rounded-xl border border-[#E4EEE9] bg-[#F6FAF7] p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0D9488] shadow-sm">
                      <ShieldCheck size={18} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#344B44]">
                        Account Access
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#82918B]">
                        This is demonstration profile information. Live
                        account management is not connected.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-[#EDF1EF] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Settings2 size={17} className="text-[#8A9A92]" />
                    <span className="text-xs font-semibold text-[#60736A]">
                      Account Type
                    </span>
                  </div>

                  <span className="text-xs font-bold text-[#344B44]">
                    Admin
                  </span>
                </div>
              </div>
            </section>

            {/* Password Management */}
            <section className="overflow-hidden rounded-2xl border border-[#E3EBE7] bg-white shadow-[0_8px_30px_rgba(18,60,58,0.04)] xl:col-span-2">
              <div className="border-b border-[#EDF1EF] px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
                    <LockKeyhole size={21} />
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-[#203B36]">
                      Change Password
                    </h2>
                    <p className="mt-1 text-xs text-[#91A099] sm:text-sm">
                      Update your account password
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handlePasswordSubmit}
                className="space-y-4 px-5 py-5 sm:px-6 sm:py-6"
              >
                <div>
                  <label htmlFor="current" className={labelClass}>
                    Current Password
                  </label>

                  <div className="relative">
                    <KeyRound
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#91A69D]"
                    />

                    <input
                      id="current"
                      name="current"
                      type="password"
                      autoComplete="current-password"
                      value={passwords.current}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="newPassword" className={labelClass}>
                    New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#91A69D]"
                    />

                    <input
                      id="newPassword"
                      name="newPassword"
                      type="password"
                      autoComplete="new-password"
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                      className={`${inputClass} pl-11`}
                    />
                  </div>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#91A099]">
                    <ShieldCheck size={13} />
                    Use at least 8 characters.
                  </p>
                </div>

                <div>
                  <label htmlFor="confirm" className={labelClass}>
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#91A69D]"
                    />

                    <input
                      id="confirm"
                      name="confirm"
                      type="password"
                      autoComplete="new-password"
                      value={passwords.confirm}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#F1DFB9] bg-[#FFFAEF] px-4 py-3">
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#B7791F]"
                  />

                  <div>
                    <p className="text-sm font-bold text-[#895D1B]">
                      Demo Mode
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#97743E]">
                      Password changes are not saved because authentication
                      and backend services are not connected.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EDF1EF] pt-5">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#117D70] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0D9488]/15 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0D9488]/20 sm:w-auto"
                  >
                    <Save size={17} />
                    Update Password
                  </button>
                </div>
              </form>
            </section>
          </div>

          <footer className="mt-8 border-t border-[#E4ECE8] pt-5 text-center text-xs text-[#98A69F]">
            WAFLOW Admin Workspace · Account Settings
          </footer>
        </main>
      </div>
    </div>
  );
}

export default AdminSettings;
