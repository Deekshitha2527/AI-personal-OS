"use client";

import { useState } from "react";
import {
    Search,
    MapPin,
    Briefcase,
    Loader2,
    Sparkles,
    Building2,
    Filter,
    ArrowRight,
    Globe
} from "lucide-react";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    link: string;
    source: string;
    logo?: string;
}

export default function JobSearch() {
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [jobs, setJobs] = useState<Job[]>([]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;

        setIsLoading(true);
        setJobs([]);

        try {
            const resp = await fetch("/api/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query, location }),
            });

            if (!resp.ok) throw new Error("Search failed");

            const data = await resp.json();
            setJobs(data.jobs || []);
            if (data.jobs?.length === 0) {
                toast.error("No jobs found for this query.");
            } else {
                toast.success(`Found ${data.jobs.length} job listings!`);
            }
        } catch {
            toast.error("Job search failed. Please check your Firecrawl API key.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-16 pb-20">
            <header className="relative">
                <div className="absolute -top-24 -left-20 w-96 h-96 bg-purple-100/20 rounded-full blur-[100px] -z-10"></div>
                <SlideIn direction="left">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-purple-600 bg-purple-50 border border-purple-100 shadow-sm">
                                <Search className="w-3.5 h-3.5 mr-2" />
                                Live Web Scan Active
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight transition-colors">
                                AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600">Job Search</span>
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium max-w-xl leading-relaxed transition-colors">
                                Let AI scan the entire web for your next big break. We find hidden opportunities from company pages and job boards.
                            </p>
                        </div>
                    </div>
                </SlideIn>
            </header>

            <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-4 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 shadow-[0_30px_60px_-15px_rgba(147,51,234,0.1)] relative z-10 transition-colors">
                <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4 p-2">
                    <div className="flex-1 relative group">
                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Job title, keywords, or company..."
                            className="w-full h-18 pl-16 pr-6 rounded-[2rem] border-none bg-gray-50/50 dark:bg-gray-800/50 focus:bg-white dark:focus:bg-gray-800 focus:ring-4 focus:ring-purple-500/5 transition-all font-bold text-lg text-gray-900 dark:text-white placeholder:text-gray-400 placeholder:font-medium"
                        />
                    </div>

                    <div className="lg:w-80 relative group">
                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <input
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Location..."
                            className="w-full h-18 pl-16 pr-6 rounded-[2rem] border-none bg-gray-50/50 dark:bg-gray-800/50 focus:bg-white dark:focus:bg-gray-800 focus:ring-4 focus:ring-purple-500/5 transition-all font-bold text-lg text-gray-900 dark:text-white placeholder:text-gray-400 placeholder:font-medium"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading || !query}
                        className="h-18 px-12 rounded-[2rem] bg-purple-600 hover:bg-purple-700 text-white font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-purple-500/20 active:scale-95 group"
                    >
                        {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />}
                        {isLoading ? "Analyzing..." : "Find My Job"}
                    </Button>
                </form>
            </section>

            {isLoading && (
                <div className="space-y-10">
                    <div className="flex items-center justify-center gap-4 text-purple-600 font-bold bg-purple-50/50 py-4 rounded-[2rem] border border-purple-100/50 animate-pulse">
                        <Globe className="w-5 h-5 animate-spin" />
                        <span className="tracking-widest uppercase text-xs font-black">Scanning Global Repositories & Job Boards...</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-[3rem] border border-gray-100 p-10 h-80 animate-pulse">
                                <div className="w-16 h-16 bg-gray-50 rounded-2xl mb-8" />
                                <div className="h-8 bg-gray-50 rounded-full w-3/4 mb-6" />
                                <div className="h-5 bg-gray-50 rounded-full w-1/2 mb-4" />
                                <div className="h-4 bg-gray-50 rounded-full w-full opacity-50" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {jobs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {jobs.map((job, i) => (
                        <FadeIn key={job.id} delay={i * 0.05}>
                            <div className="group bg-white dark:bg-gray-900 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 p-2 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(147,51,234,0.15)] hover:border-purple-200/50 transition-all duration-500 flex flex-col h-full cursor-default overflow-hidden">
                                <div className="p-10 pb-6 flex-1">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="w-18 h-18 rounded-[2rem] bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 dark:text-gray-500 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/30 group-hover:rotate-6 transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700 shadow-inner">
                                            {job.logo ? (
                                                <img
                                                    src={job.logo}
                                                    alt={job.company}
                                                    className="w-full h-full object-contain p-3"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).style.display = 'none';
                                                    }}
                                                />
                                            ) : (
                                                <Building2 className="w-8 h-8 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                                            )}
                                        </div>
                                        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-all shadow-sm">
                                            <Globe className="w-3.5 h-3.5" />
                                            {job.source}
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors tracking-tight">
                                        {job.title}
                                    </h3>
                                    <p className="text-purple-600 dark:text-purple-400 font-black mb-6 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity">
                                        <Building2 className="w-4 h-4" />
                                        {job.company}
                                    </p>

                                    <p className="text-gray-500 dark:text-gray-400 text-lg font-bold line-clamp-3 mb-8 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                                        {job.description}
                                    </p>
                                </div>

                                <div className="px-10 py-8 bg-gray-50/30 dark:bg-gray-800/30 border-t border-gray-50/50 dark:border-gray-800/50 mt-auto transition-colors">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center text-xs font-black text-gray-400 gap-2 tracking-tight">
                                            <MapPin className="w-4 h-4 text-purple-400" />
                                            {job.location}
                                        </div>
                                        <a
                                            href={job.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm font-black text-purple-600 hover:text-purple-700 transition-all hover:translate-x-1"
                                        >
                                            View Opportunity
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            )}

            {!isLoading && jobs.length === 0 && (
                <FadeIn>
                    <div className="text-center py-32 px-12 bg-gray-50/50 dark:bg-gray-900/50 rounded-[4rem] border border-dashed border-gray-200 dark:border-gray-800 relative overflow-hidden group transition-colors">
                        <div className="absolute inset-0 bg-white/40 dark:bg-gray-950/40 backdrop-blur-3xl -z-10"></div>
                        <div className="w-24 h-24 rounded-[2.5rem] bg-white dark:bg-gray-800 text-gray-300 dark:text-gray-600 flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-gray-200 dark:shadow-none group-hover:scale-110 transition-transform duration-500">
                            <Filter className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight transition-colors">Discover Hidden Roles</h2>
                        <p className="text-xl font-bold text-gray-400 dark:text-gray-500 max-w-md mx-auto leading-relaxed transition-colors">
                            Enter a title and location. Our AI will dig deep to find the best matches for your profile.
                        </p>
                        <div className="mt-12 flex justify-center gap-4 flex-wrap">
                            {["React Engineer", "Product Designer", "Data Scientist"].map((label) => (
                                <span key={label} className="px-6 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-sm font-black text-gray-400 dark:text-gray-500 shadow-sm cursor-pointer hover:border-purple-200 dark:hover:border-purple-800 hover:text-purple-600 dark:hover:text-purple-400 transition-all">
                                    {label}
                                </span>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            )}
        </div>
    );
}
