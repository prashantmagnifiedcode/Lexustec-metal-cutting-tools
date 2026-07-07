"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { z } from "zod";
import Logo from "@/components/Logo";
import { SignInSchema, SignUpSchema } from "@/lib/validations/auth";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        SignInSchema.parse({ email, password });
        const res = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (res?.error) {
          setError(res.error === "CredentialsSignin" ? "Invalid email or password." : res.error);
        } else {
          router.push("/dashboard");
          router.refresh();
        }
      } else {
        SignUpSchema.parse({ email, password });
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || "Registration failed");
        }
        
        setSuccess("Registration successful! Please check your email to verify your account.");
        setEmail("");
        setPassword("");
        // Optionally switch back to login after a few seconds
        setTimeout(() => {
          setIsLogin(true);
          setSuccess("");
        }, 5000);
      }
    } catch (err: any) {
      console.log(err);
      if (err instanceof z.ZodError) {
        setError(err.errors[0].message);
      } else {
        setError(err.message || "An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError("");
    setSuccess("");
    setEmail("");
    setPassword("");
  };

  return (
    // The `fixed inset-0 z-[100]` forces the login page to cover the global layout (header/footer)
    <div className="fixed inset-0 z-[100] flex w-full h-full bg-zinc-950 font-sans overflow-hidden">
      
      {/* ── LEFT SIDE: Cinematic Brand Environment ── */}
      <div className="hidden lg:flex relative w-1/2 h-full flex-col justify-between overflow-hidden bg-zinc-950 border-r border-zinc-800/50">
        
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <Image
            src={`${IMAGE_BASE_URL}/hero_inserts.png`} // Re-using a premium asset
            alt="LexusTec Precision Machining"
            fill
            className="object-cover object-center opacity-40 scale-105"
            priority
          />
          {/* Complex Gradient Overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-950/80 to-primary/20 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/50" />
          
          {/* Tech Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
        </div>

        {/* Top Content (Logo) */}
        <div className="relative z-10 p-12">
          <Logo size="lg" forceDarkAsset={true} />
        </div>

        {/* Bottom Content (Branding / Tech Text) */}
        <div className="relative z-10 p-12 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-primary/20 bg-primary/10 backdrop-blur-md self-start">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Portal Access</span>
          </div>
          
          <div>
            <h1 className="text-4xl xl:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
              Login at <br className="hidden xl:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">LexusTec</span>
            </h1>
            <p className="text-zinc-400 font-medium leading-relaxed max-w-md text-[15px]">
              Welcome back to your central hub. Sign in to access your account, manage your precision tool fleets, and connect with our engineering team.
            </p>
          </div>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Architecture</span>
              <span className="text-sm font-bold text-white">LexusTec OS v4.2</span>
            </div>
            <div className="w-[1px] h-8 bg-zinc-800" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Encryption</span>
              <span className="text-sm font-bold text-white">AES-256 GCM</span>
            </div>
          </div>
        </div>
        
        {/* Decorative ambient glows */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      </div>

      {/* ── RIGHT SIDE: Premium Authentication Panel ── */}
      <div className="w-full lg:w-1/2 h-full flex flex-col items-center justify-center bg-white dark:bg-zinc-950 relative">
        
        {/* Mobile Logo (visible only on small screens) */}
        <div className="absolute top-8 left-8 lg:hidden">
          <Logo size="md" />
        </div>
        
        {/* Back to Home Link */}
        <Link 
          href="/" 
          className="absolute top-8 right-8 flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors group"
        >
          <span className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">Back to Website</span>
          <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 transition-colors">
            <i className="ri-close-line text-lg" />
          </div>
        </Link>

        {/* Auth Form Container */}
        <div className="w-full max-w-[440px] px-8 py-10 flex flex-col gap-8 relative z-10">
          
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              {isLogin ? "Welcome back" : "Create Account"}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
              {isLogin 
                ? "Enter your credentials to access the LexusTec portal." 
                : "Join our secure platform to access the portal."}
            </p>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl text-center font-semibold">
              {error}
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-xl text-center font-semibold">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Email / ID Input */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 ml-1">
                Employee ID / Email
              </label>
              <div className="relative group">
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. OP-8492 or email@lexustec.com"
                  className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors">
                  <i className="ri-user-3-line" />
                </div>
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 ml-1">
                Secure Password
              </label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-zinc-50 dark:bg-zinc-900/50 border-2 border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm font-semibold text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 focus:outline-none transition-colors cursor-pointer"
                  tabIndex={-1}
                >
                  <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                </button>
              </div>
              {!isLogin && (
                <p className="text-[10px] text-zinc-500 leading-tight mt-1 ml-1">
                  Must contain at least 8 chars, one uppercase, one lowercase, one number, and one special character.
                </p>
              )}
            </div>

            {/* Options Row (Only for Login) */}
            {isLogin && (
              <div className="flex items-center justify-between mt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 rounded-[6px] border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 group-hover:border-primary transition-colors">
                    <input type="checkbox" className="peer sr-only" />
                    <i className="ri-check-line text-white opacity-0 peer-checked:opacity-100 absolute pointer-events-none text-xs font-bold" />
                    <div className="absolute inset-0 rounded-[4px] bg-primary scale-0 peer-checked:scale-100 transition-transform duration-200" />
                  </div>
                  <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400 select-none">Remember me</span>
                </label>

                <Link href="/forgot-password" className="text-xs font-bold text-primary hover:text-blue-500 transition-colors">
                  Forgot password?
                </Link>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 w-full relative group overflow-hidden bg-charcoal dark:bg-white text-white dark:text-charcoal rounded-xl px-4 py-4 font-black text-sm transition-all duration-300 active:scale-[0.98] shadow-lg shadow-black/10 dark:shadow-white/10 flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {/* Button gradient hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-white">
                {isLoading ? (
                  <>
                    <i className="ri-loader-4-line animate-spin text-lg" />
                    {isLogin ? "Authenticating..." : "Creating Account..."}
                  </>
                ) : (
                  <>
                    {isLogin ? "Sign In" : "Sign Up"}
                    <i className="ri-arrow-right-line" />
                  </>
                )}
              </span>
            </button>
          </form>
          
          <div className="text-center mt-4 flex flex-col gap-3">
            <p className="text-xs text-zinc-500 font-medium">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button 
                type="button"
                onClick={toggleMode}
                className="font-bold text-zinc-800 dark:text-zinc-300 hover:text-primary transition-colors border-b border-zinc-300 dark:border-zinc-700 hover:border-primary pb-0.5"
              >
                {isLogin ? "Create an account" : "Sign In"}
              </button>
            </p>
            <p className="text-xs text-zinc-500 font-medium">
              Need advanced access? <Link href="/contact" className="font-bold text-zinc-800 dark:text-zinc-300 hover:text-primary transition-colors border-b border-zinc-300 dark:border-zinc-700 hover:border-primary pb-0.5">Contact administrator</Link>
            </p>
          </div>

        </div>
        
      </div>
      
    </div>
  );
}
