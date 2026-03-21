"use client";

import { useResumeContext } from "./ResumeContext";
import { TEMPLATES } from "@/lib/templates-config";
import { Layout } from "lucide-react";

export default function TemplateSwitcher() {
    const { data, setTemplateId } = useResumeContext();
    const templateId = data.templateId;

    return (
        <div className="px-6 py-4 border-b border-white/5 bg-white/5 backdrop-blur-md relative z-10">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Layout size={16} className="text-blue-400" />
                    </div>
                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Design Options</h3>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-white/30 uppercase tracking-widest">
                    <span>{TEMPLATES.length} Styles</span>
                </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar-horizontal scroll-smooth">
                {TEMPLATES.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setTemplateId(t.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                            templateId === t.id 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                    >
                        {t.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
