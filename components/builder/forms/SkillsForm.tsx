import { useResumeContext } from "../ResumeContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Plus, X, Wrench } from "lucide-react";
import { useState } from "react";

export default function SkillsForm() {
    const { data, addSkill, removeSkill } = useResumeContext();
    const [newSkill, setNewSkill] = useState("");

    const handleAdd = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!newSkill.trim()) return;

        addSkill({
            id: Date.now().toString(),
            name: newSkill.trim(),
        });
        setNewSkill("");
    };

    return (
        <section className="space-y-10 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Technical Arsenal</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your toolkit & core competencies</p>
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm space-y-8">
                <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Input
                            className="h-16 px-8 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold placeholder:text-gray-300"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            placeholder="Add a skill e.g. React, TypeScript, Leadership..."
                        />
                    </div>
                    <Button
                        type="submit"
                        className="h-16 px-10 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Add Skill
                    </Button>
                </form>

                <div className="flex flex-wrap gap-3">
                    {data.skills.map((skill, index) => (
                        <div
                            key={skill.id}
                            className="group flex items-center gap-3 bg-white border border-gray-100 pl-5 pr-3 py-3 rounded-2xl text-sm font-black text-gray-700 shadow-sm hover:shadow-md hover:border-blue-100 hover:-translate-y-0.5 transition-all duration-300 animate-in zoom-in-50"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <span className="tracking-tight">{skill.name}</span>
                            <button
                                onClick={() => removeSkill(skill.id)}
                                className="w-6 h-6 rounded-lg bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    ))}
                </div>

                {data.skills.length === 0 && (
                    <div className="text-center py-20 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-8 group">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-gray-100 text-gray-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                            <Wrench className="w-8 h-8" />
                        </div>
                        <h4 className="text-lg font-black text-gray-400 uppercase tracking-tight">No skills defined yet</h4>
                        <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mt-2">Start adding to build your profile</p>
                    </div>
                )}
            </div>
        </section>
    );
}
