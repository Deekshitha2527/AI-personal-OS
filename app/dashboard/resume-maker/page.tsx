"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, FileText, Loader2, Sparkles, Clock, ChevronRight, Trash2, Search, Filter, MoreVertical, Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import toast from "react-hot-toast";

interface Resume {
    id: string;
    created_at: string;
    title?: string;
    personal_info?: {
        fullName?: string;
        email?: string;
        jobTitle?: string;
    };
    template_id?: string;
}

export default function ResumeHistoryPage() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchResumes = useCallback(async () => {
        try {
            const response = await fetch("/api/resumes");
            if (response.ok) {
                const data = await response.json();
                let fetchedResumes = data.resumes || [];
                
                if (document.cookie.includes('sb-temp-bypass=true')) {
                    const localResumes = JSON.parse(localStorage.getItem('bypass_resumes') || '[]');
                    fetchedResumes = [...localResumes, ...fetchedResumes];
                }
                
                setResumes(fetchedResumes);
            }
        } catch {
            toast.error("Could not load resumes");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchResumes();
    }, [fetchResumes]);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this resume? This action cannot be undone.")) return;

        try {
            // Delete from bypass storage if applicable
            if (document.cookie.includes('sb-temp-bypass=true') && id.startsWith('mock-resume-')) {
                const localResumes = JSON.parse(localStorage.getItem('bypass_resumes') || '[]');
                const filtered = localResumes.filter((r: any) => r.id !== id);
                localStorage.setItem('bypass_resumes', JSON.stringify(filtered));
                setResumes(resumes.filter(r => r.id !== id));
                toast.success("Resume deleted locally");
                return;
            }

            const response = await fetch(`/api/resumes/${id}`, {
                method: "DELETE",
            });
            if (response.ok) {
                toast.success("Resume deleted successfully");
                setResumes(resumes.filter(r => r.id !== id));
            } else {
                toast.error("Failed to delete resume");
            }
        } catch {
            toast.error("An error occurred while deleting");
        }
    };

    const filteredResumes = resumes.filter(r =>
    (r.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.personal_info?.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        "Untitled Asset".toLowerCase().includes(searchQuery.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="relative">
                    <div className="w-20 h-20 rounded-full border-4 border-blue-50 dark:border-blue-900/30 border-t-blue-600 animate-spin"></div>
                    <FileText className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-600" />
                </div>
                <p className="mt-8 text-gray-500 dark:text-gray-400 font-black uppercase tracking-widest text-xs transition-colors">Accessing your archives...</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 pb-20 animate-in fade-in duration-700">
            <header className="relative">
                <div className="absolute -top-24 -right-20 w-96 h-96 bg-purple-100/30 rounded-full blur-[100px] -z-10"></div>
                <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-100/20 rounded-full blur-[80px] -z-10"></div>

                <SlideIn direction="down">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                        <div className="space-y-4">
                            <div className="inline-flex items-center rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-100 dark:border-blue-800 shadow-sm transition-colors">
                                <Sparkles className="w-3.5 h-3.5 mr-2" />
                                Career Assets Manager
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight shrink-0 transition-colors">
                                Document <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Vault</span>
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium max-w-xl leading-relaxed transition-colors">
                                Curate, refine, and deploy your professional identities. Each resume is a strategic gateway to your next move.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                            <div className="relative group min-w-[300px]">
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-blue-500 transition-colors" />
                                <Input
                                    className="h-16 pl-14 pr-6 rounded-[1.5rem] border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm focus:ring-4 focus:ring-blue-50 dark:focus:ring-blue-900/30 transition-all font-bold text-gray-900 dark:text-white"
                                    placeholder="Search your vault..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <Link href="/dashboard/resume-builder">
                                <Button className="h-16 px-8 rounded-[1.5rem] bg-blue-600 hover:bg-blue-700 text-white font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/20 active:scale-95 group whitespace-nowrap">
                                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                                    New Document
                                </Button>
                            </Link>
                        </div>
                    </div>
                </SlideIn>
            </header>

            {resumes.length === 0 ? (
                <FadeIn>
                    <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[4rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/20 dark:from-blue-900/10 to-transparent -z-10"></div>
                        <div className="w-24 h-24 rounded-[2.5rem] bg-white dark:bg-gray-800 text-blue-600 flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-blue-100 dark:shadow-none border border-blue-50 dark:border-blue-900/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                            <FileText className="w-10 h-10" />
                        </div>
                        <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-6 tracking-tight transition-colors">Empty Vault</h2>
                        <p className="text-xl font-bold text-gray-400 dark:text-gray-500 max-w-md mx-auto mb-12 leading-relaxed transition-colors">
                            Your professional journey starts here. Build a resume that demands attention and opens doors.
                        </p>
                        <Link href="/dashboard/resume-builder">
                            <Button className="h-16 px-12 rounded-2xl bg-gray-900 hover:bg-black text-white font-black text-lg shadow-xl shadow-gray-200 transition-all active:scale-95">
                                Start Building Now
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </FadeIn>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredResumes.map((resume, i) => (
                        <FadeIn key={resume.id} delay={i * 0.05}>
                            <div className="group bg-white dark:bg-gray-900 rounded-[3rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:border-blue-100/50 dark:hover:border-blue-900/50 transition-all duration-500 flex flex-col h-full relative overflow-hidden">
                                {/* Visual Badge */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 dark:bg-gray-800 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-all duration-700"></div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="w-16 h-16 rounded-[1.5rem] bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner border border-gray-100 dark:border-gray-700 group-hover:scale-110 group-hover:rotate-6">
                                            <FileText className="w-8 h-8" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleDelete(resume.id)}
                                                className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-all border border-gray-100 dark:border-gray-700"
                                                title="Delete Resume"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-10">
                                        <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 leading-tight">
                                            {resume.title || resume.personal_info?.fullName || "Untitled Asset"}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-xl text-[10px] font-black text-gray-400 dark:text-gray-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-all uppercase tracking-widest border border-gray-100/50 dark:border-gray-700/50">
                                                <Clock className="w-3.5 h-3.5" />
                                                {new Date(resume.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                            {resume.template_id && (
                                                <span className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl text-[10px] font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest border border-indigo-100/50 dark:border-indigo-900/50">
                                                    {resume.template_id} Template
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <Link href={`/dashboard/resume-builder?id=${resume.id}`} className="w-full">
                                            <Button className="w-full h-14 rounded-2xl bg-gray-900 hover:bg-black text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-gray-100 group/btn">
                                                Edit Content
                                                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                        <div className="grid grid-cols-2 gap-3">
                                            <Link href={`/dashboard/resume-maker/${resume.id}`} className="w-full">
                                                <Button variant="outline" className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center gap-2">
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                    Review
                                                </Button>
                                            </Link>
                                            <Button variant="outline" className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all flex items-center gap-2">
                                                <Download className="w-3.5 h-3.5" />
                                                Export
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}

                    {filteredResumes.length === 0 && searchQuery && (
                        <div className="col-span-full text-center py-20 bg-gray-50/50 dark:bg-gray-900/50 rounded-[3rem] border-2 border-dashed border-gray-100 dark:border-gray-800 transition-colors">
                            <p className="text-gray-400 dark:text-gray-500 font-bold text-lg transition-colors">No documents matching "{searchQuery}"</p>
                            <Button
                                variant="ghost"
                                onClick={() => setSearchQuery("")}
                                className="text-blue-600 font-black mt-2"
                            >
                                Clear search
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
