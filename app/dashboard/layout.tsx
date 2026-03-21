"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    StickyNote,
    Youtube,
    Search,
    LogOut,
    User,
    Sparkles,
    Settings
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { ResumeProvider } from "@/components/builder/ResumeContext";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            let { data: { user } } = await supabase.auth.getUser();
            
            // Handle development bypass
            const isBypass = document.cookie.includes('sb-temp-bypass=true');
            if (!user && isBypass) {
                user = { 
                    user_metadata: { full_name: 'Developer', avatar_url: null },
                    email: 'dev@local',
                    role: 'Developer Mode'
                } as any;
            }
            
            setUser(user);
        };
        getUser();
    }, [supabase]);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        document.cookie = "sb-temp-bypass=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        window.location.href = "/";
    };

    const navigation = [
        { name: "Dashboard Home", href: "/dashboard", icon: LayoutDashboard },
        { name: "Resume Maker", href: "/dashboard/resume-maker", icon: FileText },
        { name: "Note Book", href: "/dashboard/notes", icon: StickyNote },
        { name: "YouTube Summarizer", href: "/dashboard/youtube-summarizer", icon: Youtube },
        { name: "Job Searcher", href: "/dashboard/job-search", icon: Search },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ];

    return (
        <ResumeProvider>
            <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-950 selection:bg-blue-100 transition-colors">
                {/* Sidebar */}
                <aside className="w-72 flex-shrink-0 border-r border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 hidden md:flex md:flex-col relative z-20 transition-colors">
                    <div className="p-8 pb-4">
                        <Link href="/dashboard" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/10">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors">Resume.ai</span>
                            </div>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-6">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 group relative ${isActive
                                        ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm border border-gray-100 dark:border-gray-700"
                                        : "text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white hover:shadow-sm"
                                        }`}
                                >
                                    <item.icon
                                        className={`flex-shrink-0 mr-3 h-5 w-5 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                                            }`}
                                        aria-hidden="true"
                                    />
                                    <span className="truncate">{item.name}</span>
                                    {isActive && (
                                        <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Profile & Logout */}
                    <div className="p-6 border-t border-gray-100 dark:border-gray-800 mt-auto transition-colors">
                        <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl border border-gray-100 dark:border-gray-700 mb-4 flex items-center gap-3 transition-colors">
                            <div className="relative">
                                {user?.user_metadata?.avatar_url ? (
                                    <Image src={user.user_metadata.avatar_url} alt={user.user_metadata.full_name || ""} width={36} height={36} className="w-9 h-9 rounded-full object-cover" />
                                ) : (
                                    <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-gray-100 dark:border-gray-700">
                                        <User className="w-5 h-5" />
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                                <span className="text-sm font-bold text-gray-900 dark:text-white truncate transition-colors">{user?.user_metadata?.full_name || user?.email?.split('@')[0] || "User"}</span>
                                <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500 truncate uppercase mt-0.5">{user?.role || "Free Plan"}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleSignOut}
                            className="flex items-center justify-center w-full px-4 py-3 text-sm font-bold text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 rounded-xl transition-all duration-200 group border border-transparent"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                        </button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 relative overflow-y-auto focus:outline-none bg-white dark:bg-gray-950 transition-colors">
                    <div className="max-w-6xl mx-auto py-10 px-6 sm:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </ResumeProvider>
    );
}
