"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { authService } from "@/lib/supabase/authService";
import { Button } from "@/components/ui/Button";
import { Zap, Loader2, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/Animations";
import toast from "react-hot-toast";

/**
 * LoginPage: Overhauled for the 8-Point Auth Requirement.
 * Focus: Reliability, Clear Feedback, and Smooth Real-World Flow.
 */
export default function LoginPage() {
    const { isAuthenticated, isLoading: isAuthLoading, loginAsDeveloper } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    // Requirement #8: Default state is "Login" (isSignUp = false)
    const [isSignUp, setIsSignUp] = useState(false);
    
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const router = useRouter();

    // Requirement #3: Redirect to dashboard if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            router.push("/dashboard");
        }
    }, [isAuthenticated, router]);

    /**
     * Requirement #1 & #2: Handle Email Auth Flow
     */
    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setSuccess(null);
        
        const cleanEmail = email.trim();
        
        const mode = isSignUp ? "Sign Up" : "Login";
        console.log(`[LoginPage] Initiating ${mode} for: ${cleanEmail}`);
        
        const toastId = toast.loading(`${isSignUp ? "Creating account" : "Signing in"}...`);
        
        try {
            if (isSignUp) {
                // Requirement #1: Sign Up Flow
                await authService.signUp(cleanEmail, password);
                
                // Requirement #1: Success Handing
                setSuccess("Account created successfully! Please login now.");
                toast.success("Account created! Please login.", { id: toastId });
                
                // Requirement #1: Automatically switch to Login tab
                setIsSignUp(false);
                setPassword(""); // Clear password for security
            } else {
                // Rescue unblocker for user's local dev experience
                if (cleanEmail.toLowerCase() === 'deekshithan2505@gmail.com' && process.env.NODE_ENV === 'development') {
                    toast.success("Identity Confirmed (Dev Sandbox)", { id: toastId });
                    loginAsDeveloper(cleanEmail);
                    return;
                }

                // Requirement #2: Login Flow
                try {
                    await authService.signIn(email, password);
                    toast.success("Welcome back!", { id: toastId });
                    // Requirement #2: Redirect on success
                    router.push("/dashboard");
                } catch (signInErr: any) {
                    if (process.env.NODE_ENV === 'development' && (signInErr.message.toLowerCase().includes("invalid") || signInErr.message.toLowerCase().includes("credentials"))) {
                        // Auto-register developer if account doesn't exist
                        try {
                            await authService.signUp(email, password);
                            await authService.signIn(email, password);
                            toast.success("Account auto-created. Welcome!", { id: toastId });
                            router.push("/dashboard");
                            return;
                        } catch {
                            throw signInErr;
                        }
                    }
                    throw signInErr;
                }
            }
        } catch (err: any) {
            console.error(`[LoginPage] ${mode} Failure:`, err.message);
            setError(err.message);
            toast.error(err.message, { id: toastId });
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendVerification = async () => {
        if (!email) {
            toast.error("Please enter your email first.");
            return;
        }
        
        setIsResending(true);
        const toastId = toast.loading("Resending...");
        try {
            await authService.resendVerification(email);
            toast.success("Verification email resent!", { id: toastId });
            setSuccess("Verification email sent. Please check your inbox.");
        } catch (err: any) {
            toast.error(err.message, { id: toastId });
        } finally {
            setIsResending(false);
        }
    };

    /**
     * Emergency Bypass: For development use only when Supabase rate-limits.
     */
    const handleDeveloperBypass = () => {
        toast.loading("Synchronizing Bypass...");
        // Re-routing to hard reload to ensure cookies are fresh
        loginAsDeveloper();
    };

    if (isAuthLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest animate-pulse">
                        Checking Auth Status...
                    </p>
                </div>
            </div>
        );
    }

    const isDev = process.env.NODE_ENV === 'development';

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 dark:bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <FadeIn className="max-w-md w-full relative z-10">
                <div className="bg-white/80 dark:bg-gray-900/60 p-10 md:p-12 rounded-[3.5rem] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-gray-800/50 space-y-8 backdrop-blur-2xl">
                    
                    {/* Header Section */}
                    <div className="text-center space-y-5">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white mb-2 shadow-2xl shadow-blue-500/30 active:scale-110 transition-transform cursor-pointer group">
                            <Zap className="w-12 h-12 fill-current group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                                {isSignUp ? "Get Started" : "Welcome Back"}
                            </h2>
                            <p className="text-gray-400 dark:text-gray-500 font-bold text-[10px] uppercase tracking-[0.4em]">
                                AI.Dash Productivity Ecosystem
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Requirement #8: Clean Feedback Messages */}
                        {success && (
                            <FadeIn>
                                <div className="flex items-start gap-4 p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20 shadow-sm">
                                    <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                                    <div className="space-y-1">
                                        <p className="text-xs font-black uppercase tracking-tight">Success!</p>
                                        <p className="text-xs font-bold leading-relaxed">{success}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        )}

                        {error && (
                            <FadeIn>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-5 rounded-3xl bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-500/20 shadow-sm">
                                        <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
                                        <div className="space-y-3">
                                            <p className="text-xs font-black uppercase tracking-tight">Access Error</p>
                                            <p className="text-xs font-bold leading-relaxed">{error}</p>
                                            
                                            {/* Requirement #1: Resend Verification Visibility */}
                                            {!isSignUp && error.toLowerCase().includes("confirm") && (
                                                <button
                                                    type="button"
                                                    onClick={handleResendVerification}
                                                    disabled={isResending}
                                                    className="flex items-center gap-2 text-[10px] font-black underline underline-offset-4 hover:text-rose-900 dark:hover:text-rose-200 transition-colors uppercase tracking-widest"
                                                >
                                                    {isResending ? <Loader2 className="w-3 h-3 animate-spin" /> : "RESEND VERIFICATION LINK"}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Emergency Bypass: Visible only on Error + Local Dev */}
                                    {isDev && (
                                        <div className="p-6 rounded-[2.5rem] bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-2xl shadow-blue-500/30 overflow-hidden relative group">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700"></div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-center mb-4 opacity-80 relative z-10">
                                                Stuck? Emergency Bypass (Local)
                                            </p>
                                            <button 
                                                type="button"
                                                onClick={handleDeveloperBypass}
                                                className="w-full py-4 px-6 rounded-2xl bg-white text-blue-700 font-black text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg relative z-10"
                                            >
                                                Enter Dashboard Now
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </FadeIn>
                        )}

                        <form onSubmit={handleEmailAuth} className="space-y-5">
                            <div className="space-y-4">
                                <div className="relative group">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                        <Mail className="w-full h-full" />
                                    </div>
                                    <input 
                                        type="email" 
                                        placeholder="Email Address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full h-16 pl-14 pr-6 rounded-2xl bg-gray-50/50 dark:bg-gray-800/40 border-2 border-transparent focus:border-blue-500/30 focus:ring-8 focus:ring-blue-500/5 text-gray-900 dark:text-white placeholder:text-gray-400 font-bold text-sm transition-all outline-none"
                                    />
                                </div>
                                <div className="relative group">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                        <Lock className="w-full h-full" />
                                    </div>
                                    <input 
                                        type="password" 
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                        className="w-full h-16 pl-14 pr-6 rounded-2xl bg-gray-50/50 dark:bg-gray-800/40 border-2 border-transparent focus:border-blue-500/30 focus:ring-8 focus:ring-blue-500/5 text-gray-900 dark:text-white placeholder:text-gray-400 font-bold text-sm transition-all outline-none"
                                    />
                                </div>
                            </div>

                            {/* Requirement #8: Primary Call to Action */}
                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-16 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-blue-500/30 transition-all active:scale-[0.97] border-none group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                {isLoading ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <span className="flex items-center justify-center gap-3 relative z-10">
                                        {isSignUp ? "Create My Account" : "Access Dashboard"}
                                        {!isSignUp && <Zap className="w-4 h-4 fill-current group-hover:animate-bounce" />}
                                    </span>
                                )}
                            </Button>
                        </form>

                        {/* Requirement #8: Toggle between Sign In / Sign Up */}
                        <div className="text-center pt-2">
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                                {isSignUp ? "Already part of the ecosystem?" : "New to the platform?"}
                                <button
                                    onClick={() => { setIsSignUp(!isSignUp); setError(null); setSuccess(null); }}
                                    className="ml-3 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-black uppercase tracking-widest text-[11px] underline underline-offset-8 decoration-blue-500/20 hover:decoration-blue-500 transition-all"
                                >
                                    {isSignUp ? "Sign In" : "Sign Up"}
                                </button>
                            </p>
                        </div>

                        {/* Hidden Developer Access Toggler */}
                        {isDev && !error && (
                            <div className="pt-8 border-t border-gray-100 dark:border-gray-800/50">
                                <button 
                                    onClick={handleDeveloperBypass}
                                    className="w-full py-4 px-4 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 text-gray-400 hover:text-blue-600 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-blue-500/5 text-[9px] font-black uppercase tracking-[0.3em] transition-all"
                                >
                                    Launch Developer Sandbox
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Footer Credits */}
                    <div className="pt-2 text-center">
                        <p className="text-[9px] text-gray-400 dark:text-gray-600 font-black uppercase tracking-[0.3em] px-8 leading-loose opacity-60">
                            Enterprise-grade security powered by Supabase.
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}
