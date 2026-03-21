"use client";

import { useResumeContext } from "../ResumeContext";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { Education } from "@/types";

export default function EducationForm() {
    const { data, addEducation, updateEducation, removeEducation } = useResumeContext();

    const handleAdd = () => {
        addEducation({
            id: Date.now().toString(),
            institution: "",
            degree: "",
            fieldOfStudy: "",
            startDate: "",
            endDate: "",
            current: false,
        });
    };

    return (
        <section className="space-y-10 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Academic Background</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your educational journey & credentials</p>
                </div>
                <Button
                    onClick={handleAdd}
                    className="h-12 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95 group"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    Add Education
                </Button>
            </div>

            <div className="space-y-8">
                {data.education.map((edu: Education, index: number) => (
                    <div key={edu.id} className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-500 relative group animate-in slide-in-from-bottom-2" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="absolute top-6 right-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gray-50 text-gray-400 flex items-center justify-center text-xs font-black border border-gray-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                {index + 1}
                            </div>
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="w-8 h-8 rounded-xl bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100/50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Institution / University</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={edu.institution}
                                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                                    placeholder="e.g. Stanford University"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Degree Type</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                    placeholder="e.g. Bachelor of Science"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Field of Study</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={edu.fieldOfStudy}
                                    onChange={(e) => updateEducation(edu.id, { fieldOfStudy: e.target.value })}
                                    placeholder="e.g. Computer Science"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Start Date</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={edu.startDate}
                                    onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                                    placeholder="Sep 2018"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">End Date / Graduation</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={edu.endDate}
                                    onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                                    placeholder="May 2022"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {data.education.length === 0 && (
                <div className="text-center py-24 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-8 group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-gray-100 text-gray-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <GraduationCap className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-black text-gray-400 mb-6 uppercase tracking-tight">No education history found</h4>
                    <Button
                        onClick={handleAdd}
                        variant="outline"
                        className="h-12 px-8 rounded-2xl border-gray-200 font-black text-blue-600 hover:bg-blue-50 transition-all hover:border-blue-200"
                    >
                        Add First Institution
                    </Button>
                </div>
            )}
        </section>
    );
}
