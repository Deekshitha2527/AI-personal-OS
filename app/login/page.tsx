"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Sparkles, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/Animations";
import toast from "react-hot-toast";

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const supabase = createClient();
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                router.push("/dashboard");
            }
        };
        checkSession();
    }, [supabase, router]);

    const handleBypass = () => {
        setIsLoading(true);
        // Set the bypass cookie
        document.cookie = "sb-temp-bypass=true; path=/";
        
        toast.success("Development Mode Active");
        
        // Short delay for visual feedback
        setTimeout(() => {
            router.push("/dashboard");
        }, 800);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-50">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]"></div>
            </div>

            <FadeIn className="max-w-md w-full relative z-10">
                <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-gray-100 space-y-10">
                    <div className="text-center space-y-6">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white mb-4 shadow-2xl shadow-blue-500/30 animate-pulse-subtle">
                            <Sparkles className="w-12 h-12" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-5xl font-black text-gray-900 tracking-tighter">
                                Resume<span className="text-blue-600">.ai</span>
                            </h2>
                            <p className="text-gray-400 font-bold text-sm uppercase tracking-[0.3em]">
                                Developer Environment
                            </p>
                        </div>
                    </div>

                    <div className="bg-blue-50/50 p-8 rounded-[2.5rem] border border-blue-100/50 space-y-6">
                        <div className="flex items-center gap-3 text-blue-700">
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-sm font-black uppercase tracking-widest">Local Mode Active</span>
                        </div>
                        
                        <p className="text-gray-600 font-medium text-sm leading-relaxed">
                            Google Authentication is currently disabled for local development. Use the button below to enter the dashboard instantly.
                        </p>

                        <Button
                            onClick={handleBypass}
                            disabled={isLoading}
                            className="w-full h-20 rounded-2xl text-xl font-black bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 transition-all active:scale-95 group flex items-center justify-center gap-3"
                        >
                            {isLoading ? (
                                <Loader2 className="w-8 h-8 animate-spin" />
                            ) : (
                                <>
                                    Launch Dashboard
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </div>

                    <div className="pt-4 text-center">
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] px-8 leading-loose">
                            Persistence is handled via local session for this project phase.
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}
