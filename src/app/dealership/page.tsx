"use client";

import React, { useState, FormEvent, useEffect } from "react";
import Image from "next/image";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

// Types
interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
}

const heroSlides: HeroSlide[] = [
  {
    image: `${IMAGE_BASE_URL}/hero_inserts.png`,
    title: "Authorized Dealership Network",
    subtitle: "Distribute German-engineered indexable inserts and high-feed turning solutions to industrial machine shops.",
  },
  {
    image: `${IMAGE_BASE_URL}/hero_carbide.png`,
    title: "Premium Solid Carbide Tools",
    subtitle: "Supply high-performance endmills and ballnose cutters machined to micron-level tolerances.",
  },
  {
    image: `${IMAGE_BASE_URL}/about_factory.png`,
    title: "Global Supply Chain Scale",
    subtitle: "Leverage our automated logistics, 24-hour shipping SLAs, and direct engineering support.",
  },
];

interface OnboardingStep {
  number: string;
  title: string;
  duration: string;
  shortDesc: string;
  detailedDesc: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface BenefitTabContent {
  tabName: string;
  tabIcon: React.ReactNode;
  metric: string;
  metricLabel: string;
  blueprintTitle: string;
  blueprintDesc: string;
  blueprintIcon: React.ReactNode;
  items: {
    title: string;
    description: string;
    badge: string;
    points: string[];
  }[];
}

// Data
const benefitTabs: BenefitTabContent[] = [
  {
    tabName: "Profit & Custom Solutions",
    tabIcon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    metric: "35%+",
    metricLabel: "Average Retail Margin",
    blueprintTitle: "Commercial Profitability",
    blueprintDesc: "Tier-based discount matrix designed to scale alongside your distribution quotas.",
    blueprintIcon: (
      <svg className="w-24 h-24 text-primary/10 absolute -right-4 -bottom-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    items: [
      {
        title: "Tier-Based Margin Structure",
        description: "Scale your profits as you grow. Get high volume discounts, end-of-year rebates, and flexible wholesale pricing tiers.",
        badge: "Tiered Pricing",
        points: ["Up to 35% margin on core products", "Annual sales target rebates", "Protected price sheets"],
      },
      {
        title: "Custom Tool Engineering",
        description: "Provide customized tooling solutions for your key industrial accounts. Our German design lab produces bespoke blueprints.",
        badge: "Custom Orders",
        points: ["2D/3D blueprint design in 48 hours", "Bespoke carbide grades & coatings", "Low setup MOQs for custom inserts"],
      },
    ],
  },
  {
    tabName: "Substrate & Catalog Breadth",
    tabIcon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    metric: "0.2μm",
    metricLabel: "Sub-Micron Grain Substrate",
    blueprintTitle: "Material Quality Controls",
    blueprintDesc: "German-sourced micrograin carbide materials coated with advanced thermal multi-layer PVD shieldings.",
    blueprintIcon: (
      <svg className="w-24 h-24 text-primary/10 absolute -right-4 -bottom-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
      </svg>
    ),
    items: [
      {
        title: "German-Sourced WC Substrates",
        description: "Distribute tools made to stand high feed rates. Micrograin tungsten carbide alloys protect against micro-chipping.",
        badge: "Sub-Micron Grain",
        points: ["Exceptional wear resistance in HRC 60+", "Balinit® custom PVD coatings", "Extended tool life in titanium & alloys"],
      },
      {
        title: "Complete Tooling Inventory",
        description: "No need to manage multiple suppliers. Access turning inserts, grooving inserts, solid carbide reamers, and adaptors.",
        badge: "15k+ SKU Catalog",
        points: ["All major insert profiles (CNMG, WNMG, etc.)", "Comprehensive tap series (HSS/HSS-E)", "Standard & extended length tool holders"],
      },
    ],
  },
  {
    tabName: "Logistics & Tech SLA",
    tabIcon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    metric: "24h",
    metricLabel: "Automated Dispatch SLA",
    blueprintTitle: "Supply Chain Precision",
    blueprintDesc: "German automated warehousing ensuring in-stock items are shipped within 24 hours of PO validation.",
    blueprintIcon: (
      <svg className="w-24 h-24 text-primary/10 absolute -right-4 -bottom-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    items: [
      {
        title: "24-Hour Dispatch SLA Guarantee",
        description: "Protect your customer trust with lightning fast supply lines. In-stock products ship next-day from dispatch.",
        badge: "Logistics Speed",
        points: ["German central hub fulfillment", "Real-time EDI stock tracking", "FOB/DDP terms available"],
      },
      {
        title: "CAD/CAM Specification Assets",
        description: "Equip your distributors with full marketing setups. We provide 3D CAD step files, speeds/feeds calculators, and custom brochures.",
        badge: "Engineering Support",
        points: ["ISO standard tooling codes", "Warm customer leads redirected to you", "Joint customer tooling trials"],
      },
    ],
  },
];

const onboardingSteps: OnboardingStep[] = [
  {
    number: "01",
    title: "Application Submission",
    duration: "10 Minutes",
    shortDesc: "Tell us about your distribution reach, targets, and business size.",
    detailedDesc: "Submit our digital dealership inquiry form below. Provide baseline information about your current logistics capacity, commercial territory, and the typical cutting tool categories requested by your customers.",
  },
  {
    number: "02",
    title: "Evaluation & Consultation",
    duration: "24-48 Hours",
    shortDesc: "Our regional business development team reviews your application.",
    detailedDesc: "We evaluate regional distribution coverage and set up an introductory virtual call. During this consultation, we discuss margins, localized market opportunities, target clientele, and supply quotas.",
  },
  {
    number: "03",
    title: "Agreement & Onboarding",
    duration: "3-5 Days",
    shortDesc: "Finalize partner agreements and receive technical documentation.",
    detailedDesc: "Sign the dealer distribution agreement, set up credit parameters, and access the dealer portal. We provide high-resolution product images, CAD/CAM library profiles, and full product pricing catalogs.",
  },
  {
    number: "04",
    title: "Launch & Growth",
    duration: "Instant",
    shortDesc: "Place initial stock orders and get direct sales support.",
    detailedDesc: "Place your first inventory stocking order and benefit from immediate co-marketing programs, specialized regional technical support, and warm customer inquiries routed directly to your business.",
  },
];

const faqs: FAQItem[] = [
  {
    question: "What is the minimum initial order quantity (MOQ) to qualify as a dealer?",
    answer: "To ensure active dedication and secure premium wholesale margins, we establish a first-time setup order minimum of $5,000 USD. Subsequent orders have flexible, low MOQ thresholds designed to help you maintain continuous stock levels without straining cash flow.",
  },
  {
    question: "Do you offer exclusive regional dealership rights?",
    answer: "Yes, territory exclusivity is available for highly qualified partners. Exclusivity is evaluated based on regional market size, distribution capacity, and committing to predefined annual sales targets. Contact our channel sales team using the inquiry form below to check current availability in your region.",
  },
  {
    question: "What level of technical and sales training does LexusTec provide?",
    answer: "We offer comprehensive onboarding training for your sales staff. This includes tool selection workshops, feed and speed optimization metrics, workpiece material considerations (e.g., machining aerospace alloys or hardened steel), and real-world application troubleshooting.",
  },
  {
    question: "How are shipping costs, import customs, and logistics managed?",
    answer: "We support multiple shipping modes including EXW, FOB, and DDP depending on destination. Our automated logistics hub in Germany handles direct packaging. For in-stock items, products are packed and dispatched within 24 hours. Transit times vary depending on the destination and shipping terms.",
  },
  {
    question: "Can we order customized, non-standard tools for our key industrial clients?",
    answer: "Absolutely. LexusTec has a specialized design and production department that creates bespoke Solid Carbide tooling and indexable inserts. Dealers submit blueprint designs or application specs, and our engineering team produces standard prototypes and final custom tools with specialized coatings.",
  },
];

export default function DealershipPage() {
  // States
  const [activeStep, setActiveStep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [activeBenefitTab, setActiveBenefitTab] = useState<number>(0);

  // Auto-scroll slides
  useEffect(() => {
    if (isHeroHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHeroHovered]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Form State
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    businessType: "",
    experience: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Handlers
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.companyName.trim()) errors.companyName = "Company name is required";
    if (!formData.contactName.trim()) errors.contactName = "Primary contact is required";
    if (!formData.email.trim()) {
      errors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.country.trim()) errors.country = "Target region/country is required";
    if (!formData.businessType) errors.businessType = "Please select your business type";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      // Find the first element with an error and scroll to it
      const firstErrorKey = Object.keys(formErrors)[0];
      if (firstErrorKey) {
        const element = document.getElementsByName(firstErrorKey)[0];
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      return;
    }

    setIsSubmitting(true);

    // Simulate network submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleResetForm = () => {
    setFormData({
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      country: "",
      businessType: "",
      experience: "",
      message: "",
    });
    setFormErrors({});
    setIsSuccess(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col overflow-hidden">
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(-4deg); }
          50% { transform: translateY(-12px) rotate(-2deg); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) rotate(4deg); }
          50% { transform: translateY(-16px) rotate(6deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.08); }
        }
        @keyframes laser-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-float-slow {
          animation: float-slow 7s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 6s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 40s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        .animate-laser-sweep {
          animation: laser-sweep 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* 1. Full-Width Auto-Scrolling Cover Image Hero Container */}
      <section 
        className="group relative w-full h-[360px] md:h-[450px] bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-200/10 dark:border-zinc-800/50 animate-fade-in"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
      >
        {/* Background Slides */}
        {heroSlides.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover object-center opacity-30 dark:opacity-20 mix-blend-overlay grayscale"
                priority={idx === 0}
              />
            </div>
          );
        })}

        {/* Background Layer 2: Gradient Overlay (positioned absolutely to mask and fade boundaries) */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/95 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40 pointer-events-none z-10" />

        {/* Background Layer 3: Rotating Calibration Dial (positioned absolutely) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] border border-primary/15 dark:border-primary/25 rounded-full animate-spin-slow opacity-50 pointer-events-none z-10">
          <div className="absolute inset-12 border border-dashed border-zinc-500/10 dark:border-zinc-700/20 rounded-full" />
          <div className="absolute inset-28 border border-zinc-500/5 dark:border-zinc-700/10 rounded-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-primary/40 dark:bg-primary/60 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-indigo-500/40 dark:bg-indigo-500/60 rounded-full" />
        </div>

        {/* Ambient Radial Glow Blurs */}
        <div className="absolute top-12 left-1/4 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[130px] animate-pulse-slow pointer-events-none z-10" />
        <div className="absolute bottom-12 right-1/4 w-[400px] h-[300px] bg-indigo-500/10 rounded-full blur-[110px] animate-pulse-slow pointer-events-none z-10" style={{ animationDelay: "2s" }} />

        {/* Horizontal Laser Line & Lexustec Tech Watermark */}
        <div className="absolute top-[45%] left-0 right-0 w-full pointer-events-none z-10 select-none overflow-hidden flex flex-col items-center justify-center">
          {/* Laser Glow Line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[0.5px]" />
          <div className="absolute w-[300px] h-[30px] bg-primary/15 rounded-full blur-[20px]" />
          
          {/* Watermark text */}
          <span className="text-[55px] sm:text-[80px] md:text-[110px] font-black tracking-[0.18em] text-white/10 dark:text-white/[0.07] uppercase select-none leading-none -mt-[28px] sm:-mt-[40px] md:-mt-[55px]">
            LEXUSTEC
          </span>
        </div>

        {/* Center Text Panel */}
        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full text-white pb-28 sm:pb-36">
          
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.15] mb-5 max-w-3xl drop-shadow-md">
            {heroSlides[currentSlide].title}
          </h1>
          
          <p className="text-xs md:text-sm text-zinc-300 max-w-2xl mb-8 leading-relaxed font-semibold drop-shadow min-h-[40px] flex items-center justify-center">
            {heroSlides[currentSlide].subtitle}
          </p>

        </div>

        {/* Absolutely Positioned Buttons Container */}
        <div className="absolute bottom-22 sm:bottom-28 left-1/2 -translate-x-1/2 flex flex-row items-center justify-center gap-3 w-full max-w-[90%] sm:w-auto z-30">
          <button
            onClick={() => {
              const formElement = document.getElementById("apply-form");
              formElement?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-1/2 sm:w-auto px-5 py-2.5 sm:px-8 sm:py-3.5 bg-primary hover:bg-primary/95 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 active:scale-95 cursor-pointer text-center"
          >
            Apply for Dealership
          </button>
          <a
            href="#faq"
            className="w-1/2 sm:w-auto px-5 py-2.5 sm:px-8 sm:py-3.5 bg-zinc-900/60 hover:bg-zinc-800/80 backdrop-blur-md border border-zinc-800 text-zinc-200 font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 text-center"
          >
            Review FAQ
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* User Access Controls: Left & Right Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-zinc-950/40 backdrop-blur-xs text-white border border-white/10 hover:bg-primary hover:border-primary hover:scale-105 transition-all duration-300 active:scale-95 md:opacity-0 md:group-hover:opacity-100 focus:outline-none cursor-pointer group/btn"
          aria-label="Previous slide"
        >
          <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-zinc-950/40 backdrop-blur-xs text-white border border-white/10 hover:bg-primary hover:border-primary hover:scale-105 transition-all duration-300 active:scale-95 md:opacity-0 md:group-hover:opacity-100 focus:outline-none cursor-pointer group/btn"
          aria-label="Next slide"
        >
          <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* User Access Controls: Bottom Indicator Dots */}
        <div className="absolute bottom-15 sm:bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroSlides.map((_, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-5 bg-primary" : "w-1.5 bg-zinc-600 hover:bg-zinc-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            );
          })}
        </div>

        {/* 2. Glassmorphic Telemetry Stats Footer Overlay */}
        <div className="absolute bottom-0 left-0 right-0 w-full bg-zinc-950/70 border-t border-white/10 backdrop-blur-md z-20 py-2.5 sm:py-3 px-6 select-none">
          <div className="max-w-5xl mx-auto grid grid-cols-4 gap-2 md:gap-4 text-center divide-x divide-white/5">
            {/* Stat 1 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04]">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">99.8%</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Quality Accuracy</div>
            </div>
            {/* Stat 2 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">24h</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Dispatch Guarantee</div>
            </div>
            {/* Stat 3 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">15k+</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Active Catalog items</div>
            </div>
            {/* Stat 4 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">12+</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Regional Hubs</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Partner with us - High-Tech Tabbed Visual Dashboard */}
      <section className="relative w-full py-20 mb-0 overflow-hidden bg-transparent">
        {/* Background Accent: 50% Top header background color */}
        <div className="absolute top-0 left-0 right-0 h-[30%] md:h-[35%] bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-200/50 dark:border-zinc-800/40 pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-4">
              Why Partner with LexusTec?
            </h2>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
              Explore our core distributor pillars. Click the strategic tabs below to interact with LexusTec quality controls and financial advantages.
            </p>
          </div>

          {/* Dynamic Tab Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 max-w-3xl mx-auto">
            {benefitTabs.map((tab, idx) => {
              const isActive = activeBenefitTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveBenefitTab(idx)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-bold transition-all duration-350 cursor-pointer ${
                    isActive
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/10"
                      : "bg-white/80 dark:bg-zinc-900/60 border-zinc-200/60 dark:border-zinc-800/60 text-zinc-650 dark:text-zinc-350 hover:bg-white dark:hover:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  {tab.tabIcon}
                  {tab.tabName}
                </button>
              );
            })}
          </div>

          {/* Interactive Showcase Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Blueprint Visual Dashboard Card */}
            <div className="lg:col-span-5 bg-zinc-900 dark:bg-zinc-900/90 text-white border border-zinc-800 dark:border-zinc-800/80 rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[350px]">
              {/* Tech Grid Backdrop */}
              <div 
                className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#1294D2_1.5px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
              />
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary bg-primary/10 border border-primary/20 rounded px-2.5 py-1">
                  Metric Dashboard
                </span>
                <div className="mt-8 flex items-baseline gap-1">
                  <span className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 tracking-tight">
                    {benefitTabs[activeBenefitTab].metric}
                  </span>
                </div>
                <div className="text-xs font-bold text-zinc-400 mt-2">
                  {benefitTabs[activeBenefitTab].metricLabel}
                </div>
              </div>

              <div className="relative z-10 mt-8">
                <h4 className="text-sm font-extrabold text-zinc-100 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {benefitTabs[activeBenefitTab].blueprintTitle}
                </h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold mt-2.5">
                  {benefitTabs[activeBenefitTab].blueprintDesc}
                </p>
              </div>

              {/* Blueprint Vector Icon Overlay */}
              {benefitTabs[activeBenefitTab].blueprintIcon}
            </div>

            {/* Right Column: Detailed Benefit Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              {benefitTabs[activeBenefitTab].items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-zinc-900/85 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 rounded-3xl p-6 flex-1 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[9px] font-extrabold tracking-wider uppercase bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700 font-black text-sm">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-zinc-950 dark:text-zinc-50 mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-300 leading-relaxed font-semibold">
                      {item.description}
                    </p>
                  </div>

                  {/* Bullet Spec Checklist */}
                  <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/60">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Onboarding Roadmap Section */}
      <section className="relative w-full py-20 bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-200/50 dark:border-zinc-800/40 mb-24 overflow-hidden z-0 isolate">
        
        {/* Parallax Background Image */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none z-0 bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('${IMAGE_BASE_URL}/lexustec_dealer.png')` }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-4">
              Our Partnership Roadmap
            </h2>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
              We make distributor onboarding simple and transparent. Click the timeline steps below to view detailed procedural expectations.
            </p>
          </div>

          {/* Interactive Steps Controls */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {onboardingSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-350 cursor-pointer ${
                    isActive
                      ? "bg-white dark:bg-zinc-900 border-primary shadow-lg shadow-primary/5 -translate-y-0.5"
                      : "bg-white/40 dark:bg-zinc-900/20 border-zinc-200/60 dark:border-zinc-800/60 hover:bg-white/90 dark:hover:bg-zinc-900/60"
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span
                      className={`text-xs font-black px-2 py-0.5 rounded ${
                        isActive
                          ? "bg-primary text-white"
                          : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 flex items-center gap-1 uppercase">
                      <svg className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {step.duration}
                    </span>
                  </div>
                  <h4
                    className={`text-sm font-bold mb-2 transition-colors ${
                      isActive ? "text-primary" : "text-zinc-900 dark:text-zinc-200"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium line-clamp-2">
                    {step.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Step Details Panel */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-md transition-all duration-500 min-h-[160px] flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary font-black text-2xl">
              {onboardingSteps[activeStep].number}
            </div>
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {onboardingSteps[activeStep].title}
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-semibold border border-indigo-500/20">
                  Duration: {onboardingSteps[activeStep].duration}
                </span>
              </div>
              <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                {onboardingSteps[activeStep].detailedDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Combined Form & FAQ Section */}
      <section className="relative w-full py-20 mb-24 scroll-mt-28 overflow-hidden z-0 isolate bg-transparent">
                {/* 20% Height Background Accent Panel with Scrolling Image */}
        <div className="absolute top-0 left-0 right-0 h-[20%] bg-zinc-950 border-b border-zinc-200/10 dark:border-zinc-800/50 pointer-events-none z-0 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full opacity-65 dark:opacity-45 pointer-events-none z-0">
            <Image
              src={`${IMAGE_BASE_URL}/lexustec_dealer.png`}
              alt="LexusTec Dealership Network"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          
          {/* Dark Gradient Overlays (matching Hero section but with softer center opacity) */}
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/40 to-zinc-950/95 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/30 pointer-events-none z-10" />

          {/* Brand Watermark Overlay (matching Hero style) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-20">
            {/* Laser Line */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[0.5px]" />
            <div className="absolute w-[200px] h-[20px] bg-primary/15 rounded-full blur-[15px]" />
            {/* Watermark text */}
            <span className="text-[40px] sm:text-[60px] md:text-[85px] font-black tracking-[0.18em] text-white/10 dark:text-white/[0.07] uppercase leading-none -mt-[20px] sm:-mt-[30px] md:-mt-[42px]">
              LEXUSTEC
            </span>
          </div>

          {/* Technical Grid Backdrop */}
          <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07] bg-[radial-gradient(#1294D2_1.5px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-20" />
        </div>


        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Section */}
          <div id="apply-form" className="lg:col-span-7 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/80 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden scroll-mt-28 transition-all duration-300 hover:border-primary/30">
            {/* Subtle Glow behind form */}
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

            {isSuccess ? (
              <div className="text-center py-12 px-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-3">
                  Application Received Successfully
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed mb-8 font-medium">
                  Thank you for applying to join the LexusTec authorized partner network. Our regional sales team will review your business profile and contact you within 24 to 48 business hours.
                </p>
                <button
                  onClick={handleResetForm}
                  className="px-6 py-2.5 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-xl transition-all duration-300"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 text-left">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-3">
                    Partner Inquiry Form
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    Complete the secure fields below. Our channel development leads will analyze your request and follow up promptly.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="companyName" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="e.g. Acme Machining Tooling Ltd."
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.companyName
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.companyName && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.companyName}</span>
                      )}
                    </div>

                    {/* Primary Contact */}
                    <div className="space-y-1.5">
                      <label htmlFor="contactName" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Primary Contact Person *
                      </label>
                      <input
                        type="text"
                        id="contactName"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.contactName
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.contactName && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.contactName}</span>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. partners@company.com"
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.email
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.email && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.email}</span>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +1 (555) 000-0000"
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.phone
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.phone && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.phone}</span>
                      )}
                    </div>

                    {/* Target Country/Region */}
                    <div className="space-y-1.5">
                      <label htmlFor="country" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Target Distribution Region *
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        placeholder="e.g. North America, Germany, Japan"
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.country
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.country && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.country}</span>
                      )}
                    </div>

                    {/* Business Type */}
                    <div className="space-y-1.5">
                      <label htmlFor="businessType" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Business Entity Type *
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.businessType
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      >
                        <option value="">Select Option</option>
                        <option value="Distributor">Master Industrial Distributor</option>
                        <option value="Retailer">Regional Tooling Supplier / Retailer</option>
                        <option value="Agent">Commissioning Agent / Representative</option>
                        <option value="Integrator">CNC Systems Integrator</option>
                        <option value="Other">Other Category</option>
                      </select>
                      {formErrors.businessType && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.businessType}</span>
                      )}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-1.5">
                    <label htmlFor="experience" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Existing Brands / Categories Distributed (Optional)
                    </label>
                    <input
                      type="text"
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="e.g. Sandvik, Kennametal, Kyocera inserts, solid tooling"
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Additional Comments / Distribution Strategy Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share any details about your commercial sales team, target sectors, and tooling experience."
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-primary hover:bg-primary/90 text-white border border-primary/20 hover:border-primary/50 text-xs font-extrabold tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Validating and Routing Profile...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right Column: FAQ Section */}
          <div id="faq" className="lg:col-span-5 w-full scroll-mt-28">
            <div className="mb-8 text-left">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-zinc-300 dark:text-zinc-400 leading-relaxed font-medium">
                Learn more about MOQ, shipping, exclusivity, and engineering capabilities.
              </p>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:border-primary/20"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left py-4 px-5 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none transition-colors hover:text-primary dark:hover:text-primary cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className={`text-zinc-400 dark:text-zinc-500 transition-transform duration-350 ${isOpen ? "rotate-180 text-primary" : ""}`}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    <div
                      className={`transition-all duration-350 ease-in-out ${
                        isOpen ? "max-h-72 border-t border-zinc-100 dark:border-zinc-800" : "max-h-0"
                      } overflow-hidden`}
                    >
                      <div className="p-5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium bg-zinc-50/50 dark:bg-zinc-900/45">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 6. Footer / CTA Accent Banner */}
      <section className="relative w-full py-12 bg-zinc-950 text-white overflow-hidden border-t border-zinc-900 z-10 isolate">
        
        {/* Background Image Watermark */}
        <div className="absolute inset-0 w-full h-full opacity-15 pointer-events-none mix-blend-overlay">
          <Image
            src={`${IMAGE_BASE_URL}/lexustec_dealer.png`}
            alt="LexusTec Automated Machining"
            fill
            className="object-cover object-center grayscale"
            sizes="100vw"
          />
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[350px] h-[200px] bg-primary/15 rounded-full blur-[90px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[300px] h-[180px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none z-0" />

        {/* Technical Dotted Grid */}
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#1294D2_1.5px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left Column: Text Content */}
          <div className="text-left max-w-2xl space-y-3">
            {/* Authorized Partner Tag */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-[9px] font-black uppercase tracking-wider">
              <span className="w-1.2 h-1.2 rounded-full bg-primary" />
              Authorized Partner Program
            </span>
            
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-300">
              Partner with LexusTec Today
            </h2>
            
            <p className="text-xs text-zinc-400 leading-relaxed font-semibold max-w-lg">
              Elevate your precision cutting tool inventory with German-engineered industrial tooling solutions. Our channel managers are ready to support your business expansion.
            </p>
          </div>

          {/* Right Column: CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full md:w-auto shrink-0">
            <button
              onClick={() => {
                const formElement = document.getElementById("apply-form");
                formElement?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="w-full sm:w-auto px-6 py-3.5 bg-primary hover:bg-primary/90 text-white border border-primary/20 hover:border-primary/50 text-xs font-extrabold tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5 group/btn"
            >
              Get Started Now
              <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <a
              href="mailto:partners@lexustec.com"
              className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 text-zinc-350 hover:text-white border border-white/10 hover:border-white/25 text-xs font-extrabold tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-center"
            >
              Email Channel Sales
            </a>
          </div>
          
        </div>
      </section>
    </div>
  );
}
