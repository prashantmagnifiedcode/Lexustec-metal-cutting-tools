"use client";

import React, { useState, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  department: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  department?: string;
  message?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    department: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name as keyof FormErrors];
        return updated;
      });
    }
  };

  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Corporate email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid corporate email";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s\-()]{7,20}$/.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.company.trim()) tempErrors.company = "Company name is required";
    if (!formData.department) tempErrors.department = "Select a department";
    if (!formData.message.trim()) tempErrors.message = "Message details are required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API request SLA
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      department: "",
      message: "",
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <section id="contact-section" className="w-full py-12 md:py-16 bg-transparent relative overflow-hidden font-sans">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-primary/5 dark:bg-primary/5 blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-500/5 dark:bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="relative mb-10 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-2 justify-center md:justify-start">
              <span className="w-5 h-[2px] bg-primary rounded-full"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-primary">Get In Touch</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
              Contact Our Engineering Team
            </h2>
            <p className="text-[13px] text-slate-500 dark:text-zinc-400 font-medium mt-3 max-w-lg leading-relaxed">
              Have technical blueprints or custom tooling specifications? Connect with our specialized engineers and dealer network coordinators.
            </p>
          </div>
          
          {/* Response SLA Badge */}
          <div className="flex items-center gap-2 self-center md:self-end px-3 py-1.5 rounded-lg border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-black text-emerald-500 dark:text-emerald-400 uppercase tracking-widest">&lt; 24 Hour Response SLA</span>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Info & Telemetry Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            
            {/* Sales & Distributors Card */}
            <div className="group relative bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col gap-3">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none -z-10 group-hover:scale-110 transition-transform duration-300" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <i className="ri-shake-hands-line text-lg" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200">
                    Dealer & Sales Support
                  </h3>
                  <span className="text-[8px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Inquiries & Bulk Orders</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">
                Discuss wholesale distributions, corporate dealership terms, bulk quotes, and shipping timelines.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 mt-auto border-t border-slate-100 dark:border-zinc-800/60">
                <a href="mailto:partners@lexustec.com" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                  <i className="ri-mail-line" /> partners@lexustec.com
                </a>
                <a href="tel:+919217669145" className="text-xs font-bold text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors flex items-center gap-1">
                  <i className="ri-phone-line" /> +91 92176 69145
                </a>
              </div>
            </div>

            {/* Technical Engineering Card */}
            <div className="group relative bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-emerald-500/30 transition-all duration-300 flex flex-col gap-3">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full pointer-events-none -z-10 group-hover:scale-110 transition-transform duration-300" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <i className="ri-settings-4-line text-lg" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200">
                    CAD/CAM & Tooling Design
                  </h3>
                  <span className="text-[8px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Technical Engineering</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">
                Submit machining blueprints, speeds/feeds optimization requests, or work-hardening substrate questions.
              </p>
              <div className="flex items-center gap-4 pt-2 mt-auto border-t border-slate-100 dark:border-zinc-800/60">
                <a href="mailto:tech@lexustec.com" className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">
                  <i className="ri-mail-line" /> tech@lexustec.com
                </a>
              </div>
            </div>

            {/* HQ Telemetry Card */}
            <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800/60 flex items-center justify-center text-slate-500 dark:text-zinc-400 shrink-0">
                  <i className="ri-map-pin-line text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200">Corporate HQ Location</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 leading-normal font-medium">
                    Gurugram, Haryana, India
                  </p>
                  <p className="text-[9px] text-slate-400 dark:text-zinc-500 uppercase tracking-wider mt-1.5 font-bold">
                    Mon – Fri, 09:00 AM – 06:00 PM IST (GMT+5:30)
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="h-full bg-white dark:bg-zinc-900/55 backdrop-blur-2xl border border-zinc-200/70 dark:border-zinc-800/70 rounded-2xl shadow-sm p-6 md:p-8 relative overflow-hidden transition-all duration-300 hover:border-primary/20">
              
              {/* Corner tech ornament line */}
              <div className="absolute top-0 right-0 w-16 h-[2px] bg-gradient-to-l from-primary via-blue-500 to-transparent" />
              <div className="absolute top-0 right-0 w-[2px] h-16 bg-gradient-to-b from-primary via-blue-500 to-transparent" />
              
              {isSuccess ? (
                // Success State View
                <div className="h-full flex flex-col items-center justify-center text-center py-10 md:py-14 animate-[fadeIn_0.5s_ease-out]">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                    <i className="ri-checkbox-circle-line text-3xl" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                    Inquiry Dispatched Successfully
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-sm leading-relaxed mb-8 font-medium">
                    Your specifications have been routed to our machining specialists. A dedicated engineer will contact you within 24 business hours.
                  </p>
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700/80 text-zinc-800 dark:text-zinc-200 font-bold text-[11px] uppercase tracking-wider rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                // Standard Form View
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                        Full Name <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-600 ${
                          errors.name
                            ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                            : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                          <i className="ri-error-warning-line" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Corporate Email */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                        Corporate Email <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="j.doe@company.com"
                        className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-600 ${
                          errors.email
                            ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                            : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                          <i className="ri-error-warning-line" /> {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label htmlFor="phone" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                        Phone Number <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 00000 00000"
                        className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-600 ${
                          errors.phone
                            ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                            : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                          <i className="ri-error-warning-line" /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1">
                      <label htmlFor="company" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                        Company Name <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Acme Manufacturing Ltd."
                        className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-zinc-600 ${
                          errors.company
                            ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                            : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                        }`}
                      />
                      {errors.company && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                          <i className="ri-error-warning-line" /> {errors.company}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Target Department */}
                  <div className="space-y-1">
                    <label htmlFor="department" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                      Inquiry Department <span className="text-red-500 font-normal">*</span>
                    </label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all ${
                        errors.department
                          ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                          : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                      }`}
                    >
                      <option value="" className="bg-white dark:bg-zinc-900 text-slate-500">Select Department</option>
                      <option value="Sales" className="bg-white dark:bg-zinc-900">Dealer Relations & Bulk Orders</option>
                      <option value="Technical" className="bg-white dark:bg-zinc-900">Technical Tooling Design & Substrates</option>
                      <option value="Logistics" className="bg-white dark:bg-zinc-900">Logistics & Order Dispatch SLAs</option>
                      <option value="General" className="bg-white dark:bg-zinc-900">General Corporate Inquiries</option>
                    </select>
                    {errors.department && (
                      <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                        <i className="ri-error-warning-line" /> {errors.department}
                      </span>
                    )}
                  </div>

                  {/* Message Details */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest">
                      Inquiry Details <span className="text-red-500 font-normal">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Specify your substrate material, coating requirements, tolerance levels, or distributor region..."
                      className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950/80 border rounded-xl text-xs text-slate-900 dark:text-zinc-100 outline-none transition-all resize-none placeholder:text-slate-400 dark:placeholder:text-zinc-600 ${
                        errors.message
                          ? "border-red-400/80 focus:ring-2 focus:ring-red-500/10"
                          : "border-slate-200 dark:border-zinc-800/80 focus:ring-2 focus:ring-primary/10 focus:border-primary"
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[9px] text-red-500 font-bold flex items-center gap-1">
                        <i className="ri-error-warning-line" /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button & Security Footer */}
                  <div className="pt-2 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-400 dark:text-zinc-500 font-medium">
                      <i className="ri-shield-check-line text-sm text-primary" />
                      <span>Data is secured using bank-grade encryption</span>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/95 hover:to-blue-600/95 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg hover:shadow-primary/15"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <i className="ri-send-plane-2-line text-sm" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
