import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  UserRound,
  Building2,
  Mail,
  Phone,
  BriefcaseBusiness,
  FileText,
  UserPlus,
} from "lucide-react";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getClients, saveClients } from "../data/clientStorage";

const AddClient = () => {
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    businessName: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Client name is required.";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      !/^[+]?[\d\s()-]{7,20}$/.test(formData.phone.trim())
    ) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const existingClients = getClients();

    const emailExists = existingClients.some(
      (client) =>
        client.email.toLowerCase() ===
        formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      setErrors((prev) => ({
        ...prev,
        email: "A client with this email already exists.",
      }));

      return;
    }

    const newClient = {
      id: Date.now(),
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      businessName: formData.businessName.trim(),
      notes: formData.notes.trim(),
      whatsappStatus: "Not Connected",
      onboardingStatus: "Pending",
      createdDate: new Date().toISOString().split("T")[0],
    };

    try {
      saveClients([newClient, ...existingClients]);
      toast.success("Client added successfully!");
      navigate("/admin/clients");
    } catch (error) {
      console.error("Error saving client:", error);
      setErrors((prev) => ({
        ...prev,
        general: "Unable to save client. Please try again.",
      }));
    }
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-slate-200 bg-[#FAFCFB] px-4 text-sm text-[#172B2A] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const errorClass =
    "mt-1.5 text-xs font-medium text-red-600";

  const fieldIconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="lg:pl-64">
        <Topbar
          title="Add Client"
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-4xl">
            {/* Back Button */}
            <button
              type="button"
              onClick={() => navigate("/admin/clients")}
              className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-500 transition hover:text-teal-700"
            >
              <ArrowLeft size={17} />
              Back to Clients
            </button>

            {/* Page Heading */}
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Client Management
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                    Add New Client
                  </h1>

                  <p className="mt-2 text-sm text-slate-500">
                    Enter the client's details to create a new client account.
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-100 bg-[#E7F1EE] text-teal-700">
                  <UserPlus size={23} />
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(18,60,58,0.035)]"
            >
              <div className="border-b border-slate-100 px-5 py-6 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F1EE] text-teal-700">
                    <UserRound size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-[#172B2A]">
                      Client Information
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Fields marked with * are required.
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 py-7 sm:px-8">
                <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                  {/* Client Name */}
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Client Name *
                    </label>

                    <div className="relative">
                      <UserRound size={17} className={fieldIconClass} />
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter client name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.name && (
                      <p className={errorClass}>{errors.name}</p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company Name *
                    </label>

                    <div className="relative">
                      <Building2 size={17} className={fieldIconClass} />
                      <input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.company && (
                      <p className={errorClass}>{errors.company}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address *
                    </label>

                    <div className="relative">
                      <Mail size={17} className={fieldIconClass} />
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="client@example.com"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.email && (
                      <p className={errorClass}>{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone Number *
                    </label>

                    <div className="relative">
                      <Phone size={17} className={fieldIconClass} />
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    {errors.phone && (
                      <p className={errorClass}>{errors.phone}</p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div className="sm:col-span-2">
                    <label htmlFor="businessName" className={labelClass}>
                      Business Name
                    </label>

                    <div className="relative">
                      <BriefcaseBusiness
                        size={17}
                        className={fieldIconClass}
                      />
                      <input
                        id="businessName"
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="Enter business name (optional)"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className={labelClass}>
                      Notes
                    </label>

                    <div className="relative">
                      <FileText
                        size={17}
                        className="absolute left-4 top-4 text-slate-400"
                      />
                      <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Add any additional information..."
                        className={`${inputClass} h-auto min-h-28 resize-y py-3 pl-11`}
                      />
                    </div>
                  </div>
                </div>

                {/* General Error */}
                {errors.general && (
                  <p className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                    {errors.general}
                  </p>
                )}
              </div>

              {/* Form Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-[#FAFCFB] px-5 py-5 sm:flex-row sm:justify-end sm:px-8">
                <button
                  type="button"
                  onClick={() => navigate("/admin/clients")}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#123C3A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D514B] focus:outline-none focus:ring-4 focus:ring-teal-100"
                >
                  <Save size={17} />
                  Save Client
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddClient;
