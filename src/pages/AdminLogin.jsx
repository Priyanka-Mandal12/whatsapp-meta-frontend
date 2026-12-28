import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

// Temporary demo credentials.
// Real authentication will be connected when a backend is available.
const DEMO_EMAIL = "admin@waflow.com";
const DEMO_PASSWORD = "Admin@123";

function BrandLogo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
          light
            ? "bg-teal-400/15 text-teal-300"
            : "bg-teal-700 text-white"
        }`}
      >
        <MessageCircle size={23} strokeWidth={2.3} />
      </div>

      <div>
        <p
          className={`text-lg font-extrabold tracking-[0.12em] ${
            light ? "text-white" : "text-slate-900"
          }`}
        >
          WAFLOW
        </p>

        <p
          className={`text-[9px] font-semibold tracking-[0.18em] ${
            light ? "text-slate-400" : "text-slate-500"
          }`}
        >
          BUSINESS AUTOMATION
        </p>
      </div>
    </div>
  );
}

function AdminLogin() {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(null);

  // Update input values and clear the corresponding error.
  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setNotice(null);
  };

  // Validate the form.
  const validateForm = () => {
    const newErrors = {};

    const email = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Demo login submission.
  const handleSubmit = (event) => {
  event.preventDefault();

  setNotice(null);

  if (!validateForm()) {
    return;
  }

  const enteredEmail = formData.email.trim().toLowerCase();

  if (
    enteredEmail === DEMO_EMAIL &&
    formData.password === DEMO_PASSWORD
  ) {
    navigate("/admin/dashboard");
    return;
  }

  setNotice({
    type: "error",
    message: "Incorrect email or password. Please check the demo credentials.",
  });
};

  // Fill the demo credentials automatically.
  const fillDemoCredentials = () => {
    setFormData({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
    });

    setErrors({});
    setNotice(null);
  };

  return (
    <main className="flex min-h-screen bg-[#F5F8F7]">

      {/* LEFT BRANDING SECTION */}
      <section className="relative hidden min-h-screen w-[48%] flex-col overflow-hidden bg-[#123C3A] px-12 py-10 text-white lg:flex xl:px-16">

        {/* Background decoration */}
        <div className="auth-grid absolute inset-0 opacity-60" />

        <div className="auth-glow absolute -left-40 top-20 h-[500px] w-[500px] rounded-full" />

        <div className="auth-glow absolute -bottom-48 right-0 h-[500px] w-[500px] rounded-full" />

        <div className="relative z-10 flex h-full flex-col">

          <BrandLogo light />

          <div className="my-auto max-w-xl pb-12 pt-24">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-semibold text-teal-200">
              <Sparkles size={14} />
              YOUR BUSINESS COMMAND CENTER
            </div>

            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
              Every client
              conversation.

              <span className="mt-2 block text-teal-300">
                One clear view.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-400">
              Manage your clients, simplify onboarding, and monitor
              WhatsApp connections from one centralized workspace.
            </p>

            {/* Feature cards */}
            <div className="mt-12 grid grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <Users size={20} />
                </div>

                <p className="font-semibold text-white">
                  Client management
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Keep every client organized.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <Workflow size={20} />
                </div>

                <p className="font-semibold text-white">
                  Easy onboarding
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Track onboarding progress.
                </p>
              </div>

            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>Built for WhatsApp-first teams</span>

            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-teal-300" />
              Admin workspace
            </span>
          </div>

        </div>
      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen w-full items-center justify-center px-5 py-10 sm:px-8 lg:w-[52%] lg:px-14">

        <div className="w-full max-w-[470px]">

          {/* Mobile logo */}
          <div className="mb-12 lg:hidden">
            <BrandLogo />
          </div>

          {/* Heading */}
          <div className="mb-8">

            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-teal-700">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Sign in to your workspace
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your administrator credentials to access
              your business dashboard.
            </p>

          </div>

          {/* Success or error message */}
          {notice && (
            <div
              role={notice.type === "error" ? "alert" : "status"}
              className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                notice.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {notice.type === "success" ? (
                <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
              ) : (
                <AlertCircle className="mt-0.5 shrink-0" size={18} />
              )}

              <p>{notice.message}</p>
            </div>
          )}

          {/* Login form */}
          <form onSubmit={handleSubmit} noValidate>

            {/* Email field */}
            <div className="mb-5">

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Admin email
              </label>

              <div
                className={`relative flex items-center rounded-xl border bg-white transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-600/10 ${
                  errors.email
                    ? "border-rose-300"
                    : "border-slate-200"
                }`}
              >
                <Mail
                  size={19}
                  className="absolute left-4 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(event) =>
                    handleChange("email", event.target.value)
                  }
                  placeholder="admin@company.com"
                  autoComplete="username"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "email-error" : undefined
                  }
                  className="w-full rounded-xl bg-transparent py-4 pl-12 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              {errors.email && (
                <p
                  id="email-error"
                  className="mt-2 text-xs font-medium text-rose-600"
                >
                  {errors.email}
                </p>
              )}

            </div>

            {/* Password field */}
            <div className="mb-6">

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div
                className={`relative flex items-center rounded-xl border bg-white transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-600/10 ${
                  errors.password
                    ? "border-rose-300"
                    : "border-slate-200"
                }`}
              >
                <LockKeyhole
                  size={19}
                  className="absolute left-4 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={(event) =>
                    handleChange("password", event.target.value)
                  }
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className="w-full rounded-xl bg-transparent py-4 pl-12 pr-12 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 text-slate-400 transition hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

              {errors.password && (
                <p
                  id="password-error"
                  className="mt-2 text-xs font-medium text-rose-600"
                >
                  {errors.password}
                </p>
              )}

            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#123C3A] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-0.5 hover:bg-[#0D514B] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-teal-600/20"
            >
              Sign in to dashboard

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </form>

          {/* Demo credentials */}
          <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">

            <div className="flex items-center justify-between gap-3">

              <div>
                <p className="text-xs font-bold tracking-wider text-slate-700">
                  DEMO ACCESS
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Use the sample admin account to test the UI.
                </p>
              </div>

              <button
                type="button"
                onClick={fillDemoCredentials}
                className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-teal-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-teal-50"
              >
                Fill details
              </button>

            </div>

            <div className="mt-4 space-y-2 text-xs text-slate-600">

              <p>
                Email:{" "}
                <span className="font-semibold text-slate-800">
                  {DEMO_EMAIL}
                </span>
              </p>

              <p>
                Password:{" "}
                <span className="font-semibold text-slate-800">
                  {DEMO_PASSWORD}
                </span>
              </p>

            </div>

          </div>

          {/* Footer */}
          <div className="mt-10 text-center">

            <p className="text-xs leading-6 text-slate-400">
              Protected admin workspace
              <span className="mx-2">·</span>
              Demo authentication only
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}

export default AdminLogin;
