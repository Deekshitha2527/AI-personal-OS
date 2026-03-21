"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import {
    FileText,
    StickyNote,
    Youtube,
    Search,
    ArrowRight,
    Plus,
    Sparkles,
    TrendingUp,
    Zap,
    Clock,
    Target
} from "lucide-react";
import Link from "next/link";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";

interface Resume {
    id: string;
    created_at: string;
    title?: string;
    personal_info?: {
        fullName?: string;
    };
}

export default function DashboardHome() {
    const [user, setUser] = useState<any>(null);
    const [recentResumes, setRecentResumes] = useState<Resume[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const getData = async () => {
            let { data: { user } } = await supabase.auth.getUser();
            
            // Handle development bypass
            const isBypass = document.cookie.includes('sb-temp-bypass=true');
            if (!user && isBypass) {
                user = { id: '00000000-0000-0000-0000-000000000000', user_metadata: { full_name: 'Developer' } } as any;
            }
            
            setUser(user);

            const { data: resumes } = await supabase
                .from('resumes')
                .select('id, created_at, title, personal_info')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false })
                .limit(3);

            if (resumes) setRecentResumes(resumes);
            setIsLoading(false);
        };
        getData();
    }, [supabase]);

    const tools = [
        {
            name: "Resume Maker",
            description: "Build and manage your professional resumes.",
            href: "/dashboard/resume-maker",
            icon: FileText,
            color: "blue",
            cta: "Get Started"
        },
        {
            name: "Job Searcher",
            description: "Find your next career opportunity.",
            href: "/dashboard/job-search",
            icon: Search,
            color: "purple",
            cta: "Search Now"
        },
        {
            name: "YouTube Summarizer",
            description: "Get key takeaways from any YouTube video.",
            href: "/dashboard/youtube-summarizer",
            icon: Youtube,
            color: "red",
            cta: "Summarize"
        },
        {
            name: "Note Book",
            description: "A simple place to keep your career notes.",
            href: "/dashboard/notes",
            icon: StickyNote,
            color: "indigo",
            cta: "Open Notes"
        }
    ];

    return (
        <div className="space-y-12 pb-20">
            {/* Hero Section */}
            <header>
                <div className="space-y-4 max-w-2xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors">
                        Welcome back, <br />
                        <span className="text-blue-600 dark:text-blue-400 transition-colors">
                            {user?.user_metadata?.full_name?.split(" ")[0] || "there"}
                        </span>
                    </h1>
                    <p className="text-gray-500 text-lg font-medium opacity-80">
                        What would you like to work on today?
                    </p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Content Area */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex items-center justify-between px-4">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors">
                            Tools
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {tools.map((tool) => (
                            <Link key={tool.name} href={tool.href} className="group block">
                                <div className="h-full bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300">
                                    <div className={`w-12 h-12 rounded-xl bg-${tool.color}-50 dark:bg-${tool.color}-900/30 text-${tool.color}-600 dark:text-${tool.color}-400 flex items-center justify-center mb-6 transition-colors`}>
                                        <tool.icon className="w-6 h-6" />
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {tool.name}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed transition-colors">
                                        {tool.description}
                                    </p>

                                    <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest transition-colors">
                                        {tool.cta}
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Sidebar: Recent Resumes */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-6 transition-colors">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors">Recent Resumes</h3>
                            <Link href="/dashboard/resume-maker" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                                View All
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {!isLoading && recentResumes.map((resume) => (
                                <Link key={resume.id} href={`/dashboard/resume-maker/builder?id=${resume.id}`} className="block">
                                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-400 dark:text-gray-500 flex items-center justify-center group-hover:bg-blue-50 dark:group-hover:bg-blue-900/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-bold text-gray-900 dark:text-white truncate transition-colors">
                                                    {resume.title || resume.personal_info?.fullName || "Untitled Resume"}
                                                </p>
                                                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium flex items-center gap-2 transition-colors">
                                                    <Clock className="w-3 h-3" />
                                                    {new Date(resume.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                            {recentResumes.length === 0 && !isLoading && (
                                <div className="text-center py-8 bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-100 dark:border-gray-700 transition-colors">
                                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500">No resumes yet</p>
                                </div>
                            )}
                        </div>

                        <Link href="/dashboard/resume-builder" className="block">
                            <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all">
                                <Plus className="w-4 h-4" />
                                Create New Resume
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
