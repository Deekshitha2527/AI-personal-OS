import { useResumeContext } from "./ResumeContext";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Sparkles, ChevronRight, ChevronLeft, User, Briefcase, GraduationCap, Wrench, FolderOpen } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import ExperienceForm from "./forms/ExperienceForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import ProjectsForm from "./forms/ProjectsForm";

export default function ResumeForm() {
    const { data, updatePersonalInfo, updateSummary } = useResumeContext();
    const [loadingSummary, setLoadingSummary] = useState(false);
    const [step, setStep] = useState(0);

    const steps = [
        { name: "Personal", icon: User },
        { name: "Experience", icon: Briefcase },
        { name: "Education", icon: GraduationCap },
        { name: "Skills", icon: Wrench },
        { name: "Projects", icon: FolderOpen },
    ];

    const handleEnhanceSummary = async () => {
        setLoadingSummary(true);
        try {
            const response = await fetch("/api/generate-resume", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "summary",
                    data: {
                        name: data.personalInfo.fullName,
                        roles: data.experience.map(e => e.position).join(", "),
                        skills: data.skills.map(s => s.name).join(", "),
                        summary: data.summary,
                    },
                }),
            });

            if (!response.ok) throw new Error("Enhanced failed");
            const result = await response.json();

            if (result.result && result.result.enhanced_summary) {
                updateSummary(result.result.enhanced_summary);
                toast.success("Summary enhanced!");
            } else {
                throw new Error("Invalid response format");
            }
        } catch {
            toast.error("Failed to enhance summary. Please try again.");
        } finally {
            setLoadingSummary(false);
        }
    };

    const nextStep = () => setStep(s => Math.min(s + 1, steps.length - 1));
    const prevStep = () => setStep(s => Math.max(s - 1, 0));

    return (
        <div className="flex flex-col h-full overflow-hidden">
            {/* Multi-step Navigation */}
            <div className="mb-8 overflow-x-auto pb-4 custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth">
                <div className="flex items-center gap-2 w-max min-w-full sm:w-auto">
                    {steps.map((s, i) => {
                        const Icon = s.icon;
                        const isCurrent = i === step;
                        const isPast = i < step;

                        return (
                            <button
                                key={i}
                                onClick={() => setStep(i)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex-shrink-0 ${
                                    isCurrent ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' :
                                    isPast ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{s.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pb-8 pr-4 custom-scrollbar">
                {step === 0 && (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Personal Info Section */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 font-black shrink-0">1</div>
                                <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Personal Information</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-5">
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Full Name</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        value={data.personalInfo.fullName || ''}
                                        onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                                        placeholder="e.g. Jane Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Email Address</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        type="email"
                                        value={data.personalInfo.email || ''}
                                        onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                                        placeholder="jane@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Phone Number</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        value={data.personalInfo.phone || ''}
                                        onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Current Location</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        value={data.personalInfo.location || ''}
                                        onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                                        placeholder="San Francisco, CA"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">LinkedIn Profile</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        value={data.personalInfo.linkedin || ''}
                                        onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
                                        placeholder="linkedin.com/in/janedoe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Portfolio / Website</Label>
                                    <Input
                                        className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                        value={data.personalInfo.website || ''}
                                        onChange={(e) => updatePersonalInfo({ website: e.target.value })}
                                        placeholder="janedoe.com"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Summary Section */}
                        <section className="space-y-8">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black shrink-0">2</div>
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Professional Summary</h3>
                                </div>
                                <Button
                                    onClick={handleEnhanceSummary}
                                    isLoading={loadingSummary}
                                    className="h-10 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-100 font-black text-[10px] uppercase tracking-widest transition-all group"
                                >
                                    <Sparkles className="w-3 h-3 mr-2 group-hover:rotate-12 transition-transform" />
                                    AI Enhance
                                </Button>
                            </div>
                            <div className="space-y-2">
                                <Textarea
                                    className="p-8 rounded-[2rem] border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-700 font-bold text-lg leading-relaxed resize-none"
                                    value={data.summary}
                                    onChange={(e) => updateSummary(e.target.value)}
                                    placeholder="Briefly state your professional objective..."
                                    rows={6}
                                />
                            </div>
                        </section>
                    </div>
                )}

                {step === 1 && <div className="animate-in fade-in slide-in-from-right-4 duration-500"><ExperienceForm /></div>}
                {step === 2 && <div className="animate-in fade-in slide-in-from-right-4 duration-500"><EducationForm /></div>}
                {step === 3 && <div className="animate-in fade-in slide-in-from-right-4 duration-500"><SkillsForm /></div>}
                {step === 4 && <div className="animate-in fade-in slide-in-from-right-4 duration-500"><ProjectsForm /></div>}
            </div>

            {/* Navigation Controls */}
            <div className="pt-8 pb-4 flex justify-end mt-auto border-t border-gray-50 shrink-0">
                {step < steps.length - 1 ? (
                    <Button
                        onClick={nextStep}
                        className="h-14 px-8 rounded-2xl bg-gray-900 hover:bg-black text-white font-black text-sm shadow-lg shadow-gray-200 transition-all flex items-center gap-3 active:scale-95"
                    >
                        Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                ) : (
                    <div className="flex items-center gap-2 text-green-500 font-black uppercase tracking-widest text-[10px] py-4">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        All Stages Complete
                    </div>
                )}
            </div>
        </div>
    );
}
