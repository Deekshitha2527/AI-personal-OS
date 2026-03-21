"use client";

import { useResumeContext } from "../ResumeContext";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Plus, Trash2, Sparkles, Briefcase } from "lucide-react";
import { Experience } from "@/types";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ExperienceForm() {
    const { data, addExperience, updateExperience, removeExperience } = useResumeContext();
    const [loadingId, setLoadingId] = useState<string | null>(null);

    const handleAdd = () => {
        addExperience({
            id: Date.now().toString(),
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            current: false,
            location: "",
            description: "",
        });
    };

    const handleEnhance = async (exp: Experience) => {
        if (!exp.description || exp.description.length < 10) {
            toast.error("Please enter at least a few words to enhance.");
            return;
        }

        setLoadingId(exp.id);
        try {
            const response = await fetch("/api/generate-resume", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    type: "experience",
                    data: {
                        company: exp.company,
                        position: exp.position,
                        description: exp.description,
                    },
                }),
            });

            if (!response.ok) throw new Error("Enhanced failed");
            const result = await response.json();

            if (result.result && result.result.enhanced_bullets) {
                updateExperience(exp.id, {
                    description: result.result.enhanced_bullets.map((b: string) => `• ${b}`).join("\n")
                });
                toast.success("Experience enhanced!");
            } else {
                throw new Error("Invalid response format");
            }
        } catch {
            toast.error("Failed to enhance experience. Please try again.");
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <section className="space-y-10 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Work Experience</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Detail your professional trajectory</p>
                </div>
                <Button
                    onClick={handleAdd}
                    className="h-12 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95 group"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    New Experience
                </Button>
            </div>

            <div className="space-y-8">
                {data.experience.map((exp: Experience, index: number) => (
                    <div key={exp.id} className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 relative group animate-in slide-in-from-bottom-2" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="absolute top-6 right-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gray-50 text-gray-400 flex items-center justify-center text-xs font-black border border-gray-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                {index + 1}
                            </div>
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="w-8 h-8 rounded-xl bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100/50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-5 mb-8">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Company / Organization</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                    placeholder="e.g. Google, Inc."
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Job Title / Seniority</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={exp.position}
                                    onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                                    placeholder="e.g. Lead Product Designer"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Timeframe (Start)</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                    placeholder="Jan 2020"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center mb-1">
                                    <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Timeframe (End)</Label>
                                    <label className="flex items-center gap-2 cursor-pointer group/check">
                                        <input
                                            type="checkbox"
                                            checked={exp.current}
                                            onChange={(e) => {
                                                updateExperience(exp.id, {
                                                    current: e.target.checked,
                                                    endDate: e.target.checked ? "Present" : ""
                                                })
                                            }}
                                            className="w-4 h-4 rounded border-gray-200 text-blue-600 focus:ring-blue-500/20"
                                        />
                                        <span className="text-[10px] font-black text-gray-400 group-hover/check:text-blue-500 transition-colors uppercase tracking-widest">Active Role</span>
                                    </label>
                                </div>
                                <Input
                                    className={`h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold ${exp.current ? "opacity-50 cursor-not-allowed" : ""}`}
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                    placeholder="Present"
                                    disabled={exp.current}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Impact & Responsibilities</Label>
                                <Button
                                    onClick={() => handleEnhance(exp)}
                                    isLoading={loadingId === exp.id}
                                    className="h-8 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 font-black text-[9px] uppercase tracking-widest transition-all group"
                                >
                                    <Sparkles className="w-3 h-3 mr-2 group-hover:rotate-12 transition-transform" />
                                    AI Refine
                                </Button>
                            </div>
                            <Textarea
                                className="p-8 rounded-[2rem] border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-700 font-bold text-lg leading-relaxed resize-none"
                                value={exp.description}
                                onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                                placeholder="State your key results and contributions..."
                                rows={6}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {data.experience.length === 0 && (
                <div className="text-center py-24 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-8 group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-gray-100 text-gray-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <Briefcase className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-black text-gray-400 mb-6 uppercase tracking-tight">Your career history is blank</h4>
                    <Button
                        onClick={handleAdd}
                        variant="outline"
                        className="h-12 px-8 rounded-2xl border-gray-200 font-black text-blue-600 hover:bg-blue-50 transition-all hover:border-blue-200"
                    >
                        Add First Experience
                    </Button>
                </div>
            )}
        </section>
    );
}
