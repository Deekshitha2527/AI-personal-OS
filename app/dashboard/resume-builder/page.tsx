"use client";

import ResumeForm from "@/components/builder/ResumeForm";
import ResumePreview from "@/components/preview/ResumePreview";
import { useState, useRef, Suspense, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Download, Sparkles, Save, ArrowLeft, Loader2, ChevronRight, Layout } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import generatePDF from "react-to-pdf";
import { useResumeContext } from "@/components/builder/ResumeContext";
import TemplateSwitcher from "@/components/builder/TemplateSwitcher";
import toast from "react-hot-toast";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function BuilderContent() {
    const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
    const targetRef = useRef<HTMLDivElement>(null);
    const { data, setData, setTemplateId } = useResumeContext();
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();
    const router = useRouter();
    const resumeId = searchParams.get('id');

    const loadResume = useCallback(async (id: string) => {
        setIsLoading(true);
        try {
            // Bypass mode check for local storage
            if (document.cookie.includes('sb-temp-bypass=true') && id.startsWith('mock-resume-')) {
                const localResumes = JSON.parse(localStorage.getItem('bypass_resumes') || '[]');
                const found = localResumes.find((r: any) => r.id === id);
                if (found && found.resume_data) {
                    setData(found.resume_data);
                }
                return;
            }

            const response = await fetch(`/api/resumes/${id}`);
            if (response.ok) {
                const result = await response.json();
                if (result.resume?.resume_data) {
                    setData(result.resume.resume_data);
                }
            }
        } catch {
            toast.error("Could not load resume data");
        } finally {
            setIsLoading(false);
        }
    }, [setData]);

    useEffect(() => {
        const template = searchParams.get('template');
        if (template) {
            setTemplateId(template);
        }

        if (resumeId) {
            loadResume(resumeId);
        }
    }, [searchParams, setTemplateId, resumeId, loadResume]);

    const handleDownloadPdf = () => {
        if (targetRef.current) {
            generatePDF(targetRef, {
                filename: `${data.personalInfo.fullName || 'resume'}.pdf`,
                page: {
                    margin: 0,
                    format: 'a4',
                }
            });
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const response = await fetch("/api/resumes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: data.personalInfo.fullName || "My Resume",
                    personal_info: data.personalInfo,
                    education: data.education,
                    experience: data.experience,
                    skills: data.skills,
                    projects: data.projects,
                    template_id: data.templateId
                }),
            });

            if (!response.ok) throw new Error("Save failed");
            
            // Bypass mode save to local storage
            if (document.cookie.includes('sb-temp-bypass=true')) {
                const localResumes = JSON.parse(localStorage.getItem('bypass_resumes') || '[]');
                localResumes.push({
                    id: 'mock-resume-' + Date.now(),
                    title: data.personalInfo.fullName || "My Resume",
                    created_at: new Date().toISOString(),
                    resume_data: data
                });
                localStorage.setItem('bypass_resumes', JSON.stringify(localResumes));
            }

            toast.success("Resume saved successfully!");
            router.push("/dashboard/resume-maker");
        } catch {
            toast.error("Failed to save resume.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Fetching your data...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-10">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                    <Link href="/dashboard/resume-maker" className="group flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-blue-600 transition-colors mb-4">
                        <ArrowLeft className="w-3.5 h-3.5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Documents
                    </Link>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tighter flex items-center gap-4">
                        Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Builder</span>
                    </h1>
                </div>

                <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                    <Button
                        onClick={handleSave}
                        className="flex-1 md:flex-none h-14 px-8 rounded-2xl bg-gray-900 hover:bg-black text-white font-black text-sm shadow-xl shadow-gray-200 transition-all flex items-center justify-center gap-2"
                        isLoading={isSaving}
                    >
                        <Save className="w-4 h-4" /> Save Draft
                    </Button>
                    <Button
                        onClick={handleDownloadPdf}
                        className="flex-1 md:flex-none h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                    >
                        <Download className="w-4 h-4" /> Export PDF
                    </Button>
                </div>
            </header>

            <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-14rem)] min-h-[600px]">
                {/* Mobile Tabs */}
                <div className="lg:hidden flex p-2 bg-gray-100/50 rounded-2xl w-full border border-gray-100">
                    <button
                        onClick={() => setActiveTab('edit')}
                        className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'edit' ? 'bg-white shadow-xl text-blue-600' : 'text-gray-400'}`}
                    >
                        Form Editor
                    </button>
                    <button
                        onClick={() => setActiveTab('preview')}
                        className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'preview' ? 'bg-white shadow-xl text-blue-600' : 'text-gray-400'}`}
                    >
                        Live View
                    </button>
                </div>

                {/* Left Side - Editor */}
                <div className={`flex-1 flex flex-col bg-white rounded-[3rem] border border-gray-100 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden ${activeTab === 'edit' ? 'flex' : 'hidden lg:flex'}`}>
                    <div className="px-10 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/20 backdrop-blur-sm">
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-[0.2em] flex items-center gap-2">
                            Edit Resume
                        </h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-10 custom-scrollbar scroll-smooth">
                        <ResumeForm />
                    </div>
                </div>

                {/* Right Side - Preview */}
                <div className={`flex-[1.2] flex flex-col bg-gray-900 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden relative ${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'}`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-10 -mr-32 -mt-32"></div>

                    <div className="px-10 py-6 border-b border-white/5 flex justify-between items-center bg-white/5 backdrop-blur-md relative z-10">
                        <h2 className="text-sm font-black text-white/50 uppercase tracking-[0.2em] flex items-center gap-3">
                            <Layout size={16} /> Resume Preview
                        </h2>
                        <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest border border-white/5">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                            Live Sync
                        </div>
                    </div>

                    <TemplateSwitcher />

                    <div className="flex-1 overflow-y-auto p-10 flex items-start justify-center custom-scrollbar bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px]">
                        <div ref={targetRef} className="w-full max-w-[800px] bg-white shadow-2xl min-h-[1100px] transition-all duration-700 hover:scale-[1.01] print:shadow-none print:m-0 print:p-0 rounded-sm overflow-hidden mb-10 origin-top">
                            <ResumePreview />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function BuilderPage() {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Initializing Builder...</p>
            </div>
        }>
            <BuilderContent />
        </Suspense>
    );
}
