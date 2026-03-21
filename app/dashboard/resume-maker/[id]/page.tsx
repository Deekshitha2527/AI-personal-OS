"use client";

import { useEffect, useState, useRef } from "react";

import ResumePreview from "@/components/preview/ResumePreview";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, Edit3, Download, Loader2, Trash2 } from "lucide-react";
import { ResumeProvider } from "@/components/builder/ResumeContext";
import generatePDF from "react-to-pdf";
import { FadeIn } from "@/components/ui/Animations";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { ResumeContent } from "@/types";

// Internal component to handle preview with context
function ResumeViewer({ resumeId }: { resumeId: string }) {
    const [resumeData, setResumeData] = useState<ResumeContent | null>(null);
    const [loading, setLoading] = useState(true);
    const targetRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const response = await fetch(`/api/resumes/${resumeId}`);
                const data = await response.json();
                if (data.resume) {
                    setResumeData(data.resume.resume_data);
                }
            } catch {
                toast.error("Failed to load resume");
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, [resumeId]);

    const handleDownloadPdf = () => {
        if (targetRef.current) {
            generatePDF(targetRef, {
                filename: `${resumeData?.personalInfo?.fullName || 'resume'}.pdf`,
                page: {
                    margin: 0,
                    format: 'a4',
                }
            });
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this resume?")) return;

        try {
            const response = await fetch(`/api/resumes/${resumeId}`, {
                method: "DELETE"
            });
            if (response.ok) {
                toast.success("Resume deleted");
                router.push("/dashboard/resume-maker");
            }
        } catch {
            toast.error("Failed to delete");
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Preparing your document view...</p>
            </div>
        );
    }

    if (!resumeData) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900">Resume not found</h2>
                <Link href="/dashboard/resume-maker" className="text-blue-600 font-bold mt-4 inline-block">
                    Back to History
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <Link href="/dashboard/resume-maker" className="group flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to History
                </Link>

                <div className="flex gap-3 w-full md:w-auto">
                    <Button onClick={handleDelete} variant="outline" className="flex-1 md:flex-none h-12 px-6 rounded-xl border-red-100 text-red-500 hover:bg-red-50 font-bold transition-all">
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </Button>
                    <Link href={`/dashboard/resume-builder?id=${resumeId}`} className="flex-1 md:flex-none">
                        <Button variant="outline" className="w-full h-12 px-8 rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-bold transition-all border-none">
                            <Edit3 className="w-4 h-4 mr-2" /> Edit Resume
                        </Button>
                    </Link>
                    <Button onClick={handleDownloadPdf} className="flex-1 md:flex-none h-12 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/20 transition-all">
                        <Download className="w-4 h-4 mr-2" /> Download PDF
                    </Button>
                </div>
            </div>

            <FadeIn>
                <div className="flex justify-center bg-gray-50 p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-inner">
                    <div ref={targetRef} className="w-full max-w-[850px] bg-white shadow-2xl min-h-[1100px] rounded-sm overflow-hidden border border-gray-200">
                        {/* We use a static version of the preview or pass data directly */}
                        <ResumePreview data={resumeData} />
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}

export default function ResumePage({ params }: { params: { id: string } }) {
    return (
        <ResumeProvider>
            <ResumeViewer resumeId={params.id} />
        </ResumeProvider>
    );
}
