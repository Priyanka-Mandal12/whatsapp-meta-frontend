import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  UserRound,
  Building2,
  Mail,
  Phone,
  FileText,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import { toast } from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getClients, saveClients } from "../data/clientStorage";

const EditClient = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    businessName: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const existingClients = getClients();
    const foundClient = existingClients.find(
      (item) => String(item.id) === String(id)
    );

    if (foundClient) {
      setClient(foundClient);
      setFormData({
        name: foundClient.name || "",
        company: foundClient.company || "",
        email: foundClient.email || "",
        phone: foundClient.phone || "",
        businessName: foundClient.businessName || "",
        notes: foundClient.notes || "",
      });
    }

    setLoading(false);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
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

    if (!validateForm()) return;

    const existingClients = getClients();

    const emailExists = existingClients.some(
      (item) =>
        String(item.id) !== String(id) &&
        (item.email || "").toLowerCase() ===
          formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      setErrors((prev) => ({
        ...prev,
        email: "A client with this email already exists.",
      }));
      return;
    }

    const updatedClient = {
      ...client,
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      businessName: formData.businessName.trim(),
      notes: formData.notes.trim(),
    };

    try {
      const updatedClients = existingClients.map((item) =>
        String(item.id) === String(id) ? updatedClient : item
      );

      saveClients(updatedClients);
      toast.success("Client updated successfully!");
      navigate(`/admin/clients/${id}`);
    } catch (error) {
      console.error("Error updating client:", error);
      setErrors((prev) => ({
        ...prev,
        general: "Unable to update client. Please try again.",
      }));
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#DFE9E5] bg-[#FCFDFC] px-4 py-3 text-sm font-medium text-[#203B36] outline-none transition-all placeholder:font-normal placeholder:text-[#A2B0AA] hover:border-[#BFD9CE] focus:border-[#0D9488] focus:bg-white focus:ring-4 focus:ring-[#0D9488]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#344B44]";

  const errorClass =
    "mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600";

  const renderError = (message) =>
    message ? (
      <p className={errorClass}>
        <AlertCircle size={13} />
        {message}
      </p>
    ) : null;

  const renderField = ({
    label,
    name,
    type = "text",
    placeholder,
    icon: Icon,
    required = false,
  }) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-[#0D9488]">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#91A69D]"
          />
        )}

        <input
          id={name}
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`${inputClass} ${Icon ? "pl-11" : ""}`}
        />
      </div>

      {renderError(errors[name])}
    </div>
  );

  const pageShell = (content) => (
    <div className="min-h-screen bg-[#F5F8F7]">
      <Sidebar
        activeItem="Clients"
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <div className="lg:pl-64">
        <Topbar
          title="Edit Client"
          onMenuClick={() => setIsMobileOpen(true)}
        />
        {content}
      </div>
    </div>
  );

  if (loading) {
    return pageShell(
      <main className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="flex items-center gap-3 rounded-2xl border border-[#E4ECE8] bg-white px-6 py-5 text-sm font-medium text-[#61756D] shadow-sm">
          <LoaderCircle size={20} className="animate-spin text-[#0D9488]" />
          Loading client information...
        </div>
      </main>
    );
  }

  if (!client) {
    return pageShell(
      <main className="p-5 sm:p-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#E4ECE8] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF5F1] text-[#0D9488]">
            <UserRound size={25} />
          </div>

          <h1 className="mt-5 text-xl font-bold text-[#172B2A]">
            Client not found
          </h1>

          <p className="mt-2 text-sm text-[#82918B]">
            The client you're trying to edit could not be found.
          </p>

          <button
            type="button"
            onClick={() => navigate("/admin/clients")}
            className="mt-6 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B7F75]"
          >
            Back to Clients
          </button>
        </div>
      </main>
    );
  }

  return pageShell(
    <main className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate(`/admin/clients/${id}`)}
          className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#71827B] transition hover:text-[#0D9488]"
        >
          <ArrowLeft size={17} />
          Back to Client Details
        </button>

        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full border border-[#CDE7DD] bg-[#EAF5EF] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#167568]">
                Client Management
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
              Edit Client
            </h1>

            <p className="mt-2 text-sm text-[#82918B]">
              Update the information and business details for{" "}
              <span className="font-semibold text-[#476057]">
                {client.name}
              </span>.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D5EAE2] bg-white text-[#0D9488] shadow-sm">
            <UserRound size={23} />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-[#E3EBE7] bg-white shadow-[0_8px_30px_rgba(18,60,58,0.04)]"
        >
          <div className="border-b border-[#EDF1EF] px-5 py-5 sm:px-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#0D9488]">
                <Building2 size={19} />
              </div>

              <div>
                <h2 className="text-base font-bold text-[#203B36]">
                  Client Information
                </h2>
                <p className="mt-1 text-xs text-[#8A9992] sm:text-sm">
                  Update the client's contact and business information.
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-[#82918B]">
              Fields marked with <span className="font-bold text-[#0D9488]">*</span> are required.
            </p>
          </div>

          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              {renderField({
                label: "Client Name",
                name: "name",
                placeholder: "Enter client name",
                icon: UserRound,
                required: true,
              })}

              {renderField({
                label: "Company Name",
                name: "company",
                placeholder: "Enter company name",
                icon: Building2,
                required: true,
              })}

              {renderField({
                label: "Email Address",
                name: "email",
                type: "email",
                placeholder: "client@example.com",
                icon: Mail,
                required: true,
              })}

              {renderField({
                label: "Phone Number",
                name: "phone",
                type: "tel",
                placeholder: "+91 98765 43210",
                icon: Phone,
                required: true,
              })}

              <div className="sm:col-span-2">
                {renderField({
                  label: "Business Name",
                  name: "businessName",
                  placeholder: "Enter business name (optional)",
                  icon: Building2,
                })}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="notes" className={labelClass}>
                  Notes
                  <span className="ml-2 text-xs font-normal text-[#98A69F]">
                    Optional
                  </span>
                </label>

                <div className="relative">
                  <FileText
                    size={17}
                    className="pointer-events-none absolute left-4 top-4 text-[#91A69D]"
                  />

                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Add any additional information about this client..."
                    className={`${inputClass} resize-y pl-11`}
                  />
                </div>
              </div>
            </div>

            {errors.general && (
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {errors.general}
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#EDF1EF] bg-[#FBFCFB] px-5 py-5 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={() => navigate(`/admin/clients/${id}`)}
              className="rounded-xl border border-[#DCE6E1] bg-white px-6 py-3 text-sm font-semibold text-[#60736A] transition hover:border-[#BBD7CC] hover:bg-[#F3F8F5]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#117D70] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/15 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0D9488]/20"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-[#98A69F]">
          Client information is stored in the current application data.
        </p>
      </div>
    </main>
  );
};

export default EditClient;
