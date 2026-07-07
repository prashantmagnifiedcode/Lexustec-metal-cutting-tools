"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Verifying your email address...");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token found.");
      return;
    }

    const verifyEmail = async () => {
      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Verification failed");
        }

        setStatus("success");
        setMessage("Your email has been successfully verified! You can now log in.");
      } catch (err: any) {
        setStatus("error");
        setMessage(err.message || "An unexpected error occurred during verification.");
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="relative z-10 w-full max-w-md p-8 md:p-12 bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl text-center">
      <div className="mb-8">
        {status === "loading" && (
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto" />
        )}
        {status === "success" && (
          <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto text-3xl">
            <i className="ri-check-line"></i>
          </div>
        )}
        {status === "error" && (
          <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto text-3xl">
            <i className="ri-close-line"></i>
          </div>
        )}
      </div>

      <h1 className="text-2xl font-black tracking-tight mb-4">
        {status === "loading" ? "Verifying..." : status === "success" ? "Verified!" : "Verification Failed"}
      </h1>
      <p className="text-zinc-400 text-sm font-medium mb-8">{message}</p>

      {status !== "loading" && (
        <Link 
          href="/login"
          className="inline-block w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
        >
          Go to Login
        </Link>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-white relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1a2e] via-[#09090b] to-black opacity-80" />
      <Suspense fallback={<div className="text-white relative z-10">Loading...</div>}>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}
