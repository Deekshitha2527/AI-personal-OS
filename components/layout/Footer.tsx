"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
    const pathname = usePathname();
    const isDashboard = pathname?.startsWith("/dashboard");

    if (isDashboard) return null;

    return (
        <footer className="py-12 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 transition-colors">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                                <Zap className="w-4 h-4 fill-current" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                AI.Dash
                            </span>
                        </Link>
                        <p className="text-gray-500 dark:text-gray-400 max-w-xs font-medium text-sm leading-relaxed">
                            One unified dashboard to supercharge your workflow with AI-powered notes, video summaries, and career intelligence.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-100 dark:border-gray-800 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-100 dark:border-gray-800 transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div className="flex justify-start md:justify-end gap-16">
                        <div>
                            <h4 className="font-black text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-6">Suite</h4>
                            <ul className="space-y-4">
                                <li><Link href="/dashboard/notes" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors text-sm font-bold">Notes Saver</Link></li>
                                <li><Link href="/dashboard/youtube-summarizer" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors text-sm font-bold">Video Insight</Link></li>
                                <li><Link href="/dashboard/job-search" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors text-sm font-bold">Career Radar</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        © {new Date().getFullYear()} AI.Dash Productivity Suite.
                    </p>
                    <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
                        <a href="mailto:hello@aidash.ai" className="hover:text-blue-600 transition-colors">Support</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
