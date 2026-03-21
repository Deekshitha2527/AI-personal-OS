import { useResumeContext } from "../ResumeContext";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Plus, Trash2, FolderOpen } from "lucide-react";
import { Project } from "@/types";

export default function ProjectsForm() {
    const { data, addProject, updateProject, removeProject } = useResumeContext();

    const handleAdd = () => {
        addProject({
            id: Date.now().toString(),
            name: "",
            description: "",
            url: "",
            technologies: [],
        });
    };

    return (
        <section className="space-y-10 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">Personal & Professional Projects</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showcase your practical expertise</p>
                </div>
                <Button
                    onClick={handleAdd}
                    className="h-12 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95 group"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    New Project
                </Button>
            </div>

            <div className="space-y-8">
                {data.projects.map((proj: Project, index: number) => (
                    <div key={proj.id} className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-500 relative group animate-in slide-in-from-bottom-2" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="absolute top-6 right-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gray-50 text-gray-400 flex items-center justify-center text-xs font-black border border-gray-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                {index + 1}
                            </div>
                            <button
                                onClick={() => removeProject(proj.id)}
                                className="w-8 h-8 rounded-xl bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100/50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-5 mb-8">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Project Identifier</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={proj.name}
                                    onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                                    placeholder="e.g. AI Resume Maker"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Live Demo / Repository URL</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={proj.url || ""}
                                    onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                                    placeholder="github.com/user/repo"
                                />
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Project Narrative</Label>
                                <Textarea
                                    className="p-8 rounded-[2rem] border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-700 font-bold text-lg leading-relaxed resize-none"
                                    value={proj.description}
                                    onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                                    placeholder="Describe the problem solved and your technical approach..."
                                    rows={4}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Stack Used (Comma Separated)</Label>
                                <Input
                                    className="h-14 px-6 rounded-2xl border-gray-100 bg-gray-50 focus:bg-white transition-all text-gray-900 font-bold"
                                    value={proj.technologies.join(", ")}
                                    onChange={(e) => updateProject(proj.id, { technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
                                    placeholder="React, Next.js, Tailwind, Supabase..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {data.projects.length === 0 && (
                <div className="text-center py-24 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-8 group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-gray-100 text-gray-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <FolderOpen className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-black text-gray-400 mb-6 uppercase tracking-tight">No projects in your portfolio</h4>
                    <Button
                        onClick={handleAdd}
                        variant="outline"
                        className="h-12 px-8 rounded-2xl border-gray-200 font-black text-blue-600 hover:bg-blue-50 transition-all hover:border-blue-200"
                    >
                        Add First Project
                    </Button>
                </div>
            )}
        </section>
    );
}
