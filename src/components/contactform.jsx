import { useState } from "react";
import { IoMdSend } from "react-icons/io";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import { submitEnquiryAPI } from "../services/allApi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: ""
};

const validateForm = (values) => {
  const errors = {};
  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (!firstName || firstName.length < 2) {
    errors.firstName = "First name must be at least 2 characters.";
  }
  if (!lastName) {
    errors.lastName = "Last name is required.";
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = phone.replace(/\D/g, "").length;
  if (!phone || !/^[+\d\s()-]{7,20}$/.test(phone) || digits < 7 || digits > 15) {
    errors.phone = "Please enter a valid phone number (7 to 15 digits).";
  }
  if (!message || message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
};

export default function Contactform({ onSubmitted }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const clientErrors = validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      const errMsg = "Please fix the highlighted errors before submitting.";
      setFeedback({ type: "error", text: errMsg });
      toast.warning(errMsg);
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const result = await submitEnquiryAPI({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim()
    });
    setSubmitting(false);

    if (result.status >= 200 && result.status < 300) {
      const successMsg =
        result.data?.message ||
        "Your enquiry has been submitted successfully! We will contact you shortly.";
      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setFeedback({ type: "success", text: successMsg });
      toast.success(successMsg);
      if (typeof onSubmitted === "function") {
        onSubmitted(result.data?.enquiry);
      }
    } else {
      const serverData = result.response?.data || result.data;
      if (serverData?.errors && typeof serverData.errors === "object") {
        setFieldErrors(serverData.errors);
      }
      const errorMsg =
        serverData?.message ||
        (typeof serverData === "string" ? serverData : null) ||
        "Failed to submit enquiry. Please check your connection and try again.";
      setFeedback({ type: "error", text: errorMsg });
      toast.error(errorMsg);
    }
  };

  return (
    <section className="bg-black text-white px-6 md:px-16 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="border border-[#c69b50] text-[#c69b50] rounded-full px-4 py-1.5 text-xs uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-4 text-[#e9dfd0]">
            Send Us an Enquiry
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Share your requirements and our team will respond promptly.
          </p>
        </div>

        {feedback && (
          <div
            role="alert"
            className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${
              feedback.type === "success"
                ? "bg-emerald-950/70 border-emerald-500/50 text-emerald-200"
                : "bg-rose-950/70 border-rose-500/50 text-rose-200"
            }`}
          >
            {feedback.type === "success" ? (
              <FaCheckCircle className="text-emerald-400 text-lg shrink-0 mt-0.5" />
            ) : (
              <FaExclamationCircle className="text-rose-400 text-lg shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-[#e9dfd0]">First Name *</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={handleChange("firstName")}
                placeholder="Enter First Name"
                className={`w-full bg-[#e9dfd0] text-black rounded-xl px-4 py-3 mt-2 outline-none focus:ring-2 ${
                  fieldErrors.firstName ? "ring-2 ring-rose-500" : "focus:ring-[#c69b50]"
                }`}
              />
              {fieldErrors.firstName && (
                <p className="text-rose-400 text-xs mt-1">{fieldErrors.firstName}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-[#e9dfd0]">Last Name *</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={handleChange("lastName")}
                placeholder="Enter Last Name"
                className={`w-full bg-[#e9dfd0] text-black rounded-xl px-4 py-3 mt-2 outline-none focus:ring-2 ${
                  fieldErrors.lastName ? "ring-2 ring-rose-500" : "focus:ring-[#c69b50]"
                }`}
              />
              {fieldErrors.lastName && (
                <p className="text-rose-400 text-xs mt-1">{fieldErrors.lastName}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-[#e9dfd0]">Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={handleChange("email")}
                placeholder="Enter Email Address"
                className={`w-full bg-[#e9dfd0] text-black rounded-xl px-4 py-3 mt-2 outline-none focus:ring-2 ${
                  fieldErrors.email ? "ring-2 ring-rose-500" : "focus:ring-[#c69b50]"
                }`}
              />
              {fieldErrors.email && (
                <p className="text-rose-400 text-xs mt-1">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-[#e9dfd0]">Phone Number *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={handleChange("phone")}
                placeholder="Enter Phone Number"
                className={`w-full bg-[#e9dfd0] text-black rounded-xl px-4 py-3 mt-2 outline-none focus:ring-2 ${
                  fieldErrors.phone ? "ring-2 ring-rose-500" : "focus:ring-[#c69b50]"
                }`}
              />
              {fieldErrors.phone && (
                <p className="text-rose-400 text-xs mt-1">{fieldErrors.phone}</p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label className="text-sm text-[#e9dfd0]">Message *</label>
            <textarea
              value={formData.message}
              onChange={handleChange("message")}
              placeholder="Any Additional Message..."
              rows="4"
              className={`w-full bg-[#e9dfd0] text-black rounded-xl px-4 py-3 mt-2 outline-none resize-none focus:ring-2 ${
                fieldErrors.message ? "ring-2 ring-rose-500" : "focus:ring-[#c69b50]"
              }`}
            ></textarea>
            {fieldErrors.message && (
              <p className="text-rose-400 text-xs mt-1">{fieldErrors.message}</p>
            )}
          </div>

          <div className="flex justify-end items-center gap-3 mt-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 bg-[#c69b50] hover:bg-[#d8af67] disabled:opacity-60 cursor-pointer text-black font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
            >
              <span>{submitting ? "Sending..." : "Send Message"}</span>
              <IoMdSend className="text-lg" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
