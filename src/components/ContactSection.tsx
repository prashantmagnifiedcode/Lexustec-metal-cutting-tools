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

  const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

  return (    <section id="contact-section" className="w-full py-16 md:py-24 relative overflow-hidden font-sans">
      
      {/* Enhanced Background Image with Fixed/Parallax effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-100 pointer-events-none"
        style={{ backgroundImage: `url('${IMAGE_BASE_URL}/lexustec_contact.png')` }}
      ></div>

      {/* Premium Dark Overlay mixing with Primary Color */}
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/40 via-zinc-900/20 to-primary/30 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="relative mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-3 justify-center md:justify-start">
              <span className="w-8 h-[2px] bg-primary rounded-full"></span>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-primary drop-shadow-md">Get In Touch</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.1] drop-shadow-xl">
              Contact Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-300">Engineering Team</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-medium mt-4 max-w-lg leading-relaxed drop-shadow-md">
              Have technical blueprints or custom tooling specifications? Connect with our specialized engineers and dealer network coordinators.
            </p>
          </div>
          
          {/* Response SLA Badge */}
          <div className="flex items-center gap-2 self-center md:self-end px-4 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-black text-emerald-300 uppercase tracking-widest">&lt; 24 Hour Response SLA</span>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Info & Telemetry Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            
            {/* Sales & Distributors Card */}
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-lg hover:shadow-primary/10 hover:border-primary/40 transition-all duration-300 flex flex-col gap-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full pointer-events-none -z-10 group-hover:scale-110 transition-transform duration-300" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <i className="ri-shake-hands-line text-lg" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">
                    Dealer & Sales Support
                  </h3>
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Inquiries & Bulk Orders</span>
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-300 leading-relaxed font-medium">
                Discuss wholesale distributions, corporate dealership terms, bulk quotes, and shipping timelines.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 mt-auto border-t border-white/10">
                <a href="mailto:partners@lexustec.com" className="text-xs font-bold text-primary hover:text-blue-300 transition-colors flex items-center gap-1">
                  <i className="ri-mail-line" /> partners@lexustec.com
                </a>
                <a href="tel:+919217669145" className="text-xs font-bold text-zinc-300 hover:text-primary transition-colors flex items-center gap-1">
                  <i className="ri-phone-line" /> +91 92176 69145
                </a>
              </div>
            </div>

            {/* Technical Engineering Card */}
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-lg hover:shadow-emerald-500/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col gap-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full pointer-events-none -z-10 group-hover:scale-110 transition-transform duration-300" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <i className="ri-settings-4-line text-lg" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">
                    CAD/CAM & Tooling Design
                  </h3>
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Technical Engineering</span>
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-300 leading-relaxed font-medium">
                Submit machining blueprints, speeds/feeds optimization requests, or work-hardening substrate questions.
              </p>
              <div className="flex items-center gap-4 pt-3 mt-auto border-t border-white/10">
                <a href="mailto:tech@lexustec.com" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
                  <i className="ri-mail-line" /> tech@lexustec.com
                </a>
              </div>
            </div>

            {/* HQ Telemetry Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 shrink-0">
                  <i className="ri-map-pin-line text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Corporate HQ Location</h4>
                  <p className="text-[11px] text-zinc-300 mt-1.5 leading-normal font-medium">
                    Gurugram, Haryana, India
                  </p>
                  <p className="text-[9px] text-zinc-400 uppercase tracking-wider mt-2 font-bold">
                    Mon – Fri, 09:00 AM – 06:00 PM IST (GMT+5:30)
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="h-full bg-white rounded-2xl shadow-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300">
              
              {/* Corner tech ornament line */}
              <div className="absolute top-0 right-0 w-20 h-[3px] bg-gradient-to-l from-primary via-blue-500 to-transparent" />
              <div className="absolute top-0 right-0 w-[3px] h-20 bg-gradient-to-b from-primary via-blue-500 to-transparent" />
              
              {isSuccess ? (
                // Success State View
                <div className="h-full flex flex-col items-center justify-center text-center py-10 md:py-14 animate-[fadeIn_0.5s_ease-out]">
                  <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                    <i className="ri-checkbox-circle-line text-4xl" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3">
                    Inquiry Dispatched Successfully
                  </h3>
                  <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-8 font-medium">
                    Your specifications have been routed to our machining specialists. A dedicated engineer will contact you within 24 business hours.
                  </p>
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                // Standard Form View
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Full Name <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        suppressHydrationWarning
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                          errors.name
                            ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                          <i className="ri-error-warning-line" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Corporate Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Corporate Email <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        suppressHydrationWarning
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="j.doe@company.com"
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                          errors.email
                            ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                          <i className="ri-error-warning-line" /> {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Phone Number <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        suppressHydrationWarning
                        type="text"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 00000 00000"
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                          errors.phone
                            ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                          <i className="ri-error-warning-line" /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Company Name <span className="text-red-500 font-normal">*</span>
                      </label>
                      <input
                        suppressHydrationWarning
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Acme Manufacturing Ltd."
                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                          errors.company
                            ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                        }`}
                      />
                      {errors.company && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                          <i className="ri-error-warning-line" /> {errors.company}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Target Department */}
                  <div className="space-y-1.5">
                    <label htmlFor="department" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Inquiry Department <span className="text-red-500 font-normal">*</span>
                    </label>
                    <select
                      suppressHydrationWarning
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all appearance-none cursor-pointer ${
                        errors.department
                          ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                          : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                      }`}
                      style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.25em 1.25em' }}
                    >
                      <option value="" className="text-slate-500">Select Department</option>
                      <option value="Sales" className="text-slate-900">Dealer Relations & Bulk Orders</option>
                      <option value="Technical" className="text-slate-900">Technical Tooling Design & Substrates</option>
                      <option value="Logistics" className="text-slate-900">Logistics & Order Dispatch SLAs</option>
                      <option value="General" className="text-slate-900">General Corporate Inquiries</option>
                    </select>
                    {errors.department && (
                      <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                        <i className="ri-error-warning-line" /> {errors.department}
                      </span>
                    )}
                  </div>

                  {/* Message Details */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Inquiry Details <span className="text-red-500 font-normal">*</span>
                    </label>
                    <textarea
                      suppressHydrationWarning
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Specify your substrate material, coating requirements, tolerance levels, or distributor region..."
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-xs text-slate-900 outline-none transition-all resize-none placeholder:text-slate-400 ${
                        errors.message
                          ? "border-red-300 focus:ring-2 focus:ring-red-500/20"
                          : "border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-slate-300"
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[9px] text-red-500 font-bold flex items-center gap-1 mt-1">
                        <i className="ri-error-warning-line" /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button & Security Footer */}
                  <div className="pt-4 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
                    <div className="flex items-center gap-2 text-[9px] sm:text-[10px] text-slate-500 font-medium bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                      <i className="ri-shield-check-line text-sm text-primary" />
                      <span>Data is secured using bank-grade encryption</span>
                    </div>
                    <button
                      suppressHydrationWarning
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.4)]"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <i className="ri-send-plane-2-line text-base" />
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
