import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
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

  // Handle input changes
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

  // Validate form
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

  // Save new client
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const existingClients = getClients();

    // Check duplicate email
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

  // Reusable styling
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  const errorClass =
    "mt-1 text-xs text-red-500";

  return (
    <div className="min-h-screen bg-slate-50">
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
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-600"
            >
              <ArrowLeft size={17} />
              Back to Clients
            </button>

            {/* Page Heading */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">
                Add New Client
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Enter the client's details to create a new client account.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="mb-7">
                <h2 className="text-base font-semibold text-slate-900">
                  Client Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Client Name */}
                <div>
                  <label className={labelClass}>
                    Client Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter client name"
                    className={inputClass}
                  />

                  {errors.name && (
                    <p className={errorClass}>{errors.name}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label className={labelClass}>
                    Company Name *
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    className={inputClass}
                  />

                  {errors.company && (
                    <p className={errorClass}>{errors.company}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className={labelClass}>
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="client@example.com"
                    className={inputClass}
                  />

                  {errors.email && (
                    <p className={errorClass}>{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />

                  {errors.phone && (
                    <p className={errorClass}>{errors.phone}</p>
                  )}
                </div>

                {/* Business Name */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Business Name
                  </label>

                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="Enter business name (optional)"
                    className={inputClass}
                  />
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Notes
                  </label>

                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Add any additional information..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              {/* General Error */}
              {errors.general && (
                <p className="mt-4 text-sm text-red-500">
                  {errors.general}
                </p>
              )}

              {/* Form Buttons */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => navigate("/admin/clients")}
                  className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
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