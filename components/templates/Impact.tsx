import { ResumeContent } from "@/types";
import { Mail, Phone, MapPin, Linkedin, Globe, Shield, Target, Award, Briefcase } from "lucide-react";

export default function Impact({ data }: { data: ResumeContent }) {
    return (
        <div className="min-h-full bg-white font-sans grid md:grid-cols-12 min-h-[1100px] text-slate-800">
            {/* Sidebar - Bold Executive Pillar (4/12) */}
            <aside className="md:col-span-4 bg-slate-900 text-white p-12 flex flex-col">
                <div className="mb-16">
                    <div className="w-16 h-1 w-full bg-teal-500 mb-8 lowercase"></div>
                    <h1 className="text-4xl font-black tracking-tight leading-none mb-4 uppercase">
                        {data.personalInfo.fullName || "Your Name"}
                    </h1>
                    <p className="text-teal-400 font-black uppercase tracking-[0.25em] text-[10px] mb-10">Executive Strategy Specialist</p>

                    <div className="space-y-6 pt-10 border-t border-slate-800">
                        {data.personalInfo.email && (
                            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                                <Mail size={14} className="text-teal-500" />
                                {data.personalInfo.email}
                            </div>
                        )}
                        {data.personalInfo.phone && (
                            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                                <Phone size={14} className="text-teal-500" />
                                {data.personalInfo.phone}
                            </div>
                        )}
                        {data.personalInfo.location && (
                            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                                <MapPin size={14} className="text-teal-500" />
                                {data.personalInfo.location}
                            </div>
                        )}
                        {data.personalInfo.linkedin && (
                            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                                <Linkedin size={14} className="text-teal-500" />
                                {data.personalInfo.linkedin.split('/').pop()}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-16 flex-1">
                    {/* Skills - Core Competencies */}
                    {data.skills.length > 0 && (
                        <div>
                            <h2 className="text-[11px] font-black uppercase mb-8 tracking-[0.4em] text-teal-500">Core Competencies</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((s) => (
                                    <span key={s.id} className="px-3 py-1.5 bg-slate-800 text-teal-400 border border-slate-700 rounded text-[9px] font-black uppercase tracking-widest">
                                        {s.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education - Academic Foundation */}
                    {data.education.length > 0 && (
                        <div>
                            <h2 className="text-[11px] font-black uppercase mb-8 tracking-[0.4em] text-teal-500">Foundation</h2>
                            <div className="space-y-8">
                                {data.education.map((edu) => (
                                    <div key={edu.id} className="group cursor-default">
                                        <h3 className="font-black text-white text-xs uppercase mb-1">{edu.degree}</h3>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wide group-hover:text-teal-400 transition-colors">{edu.institution}</p>
                                        <p className="text-[9px] text-slate-600 font-black mt-2 uppercase tracking-widest">{edu.endDate}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-auto pt-10 text-[9px] font-black text-slate-700 uppercase tracking-[0.4em] flex items-center gap-3">
                    <Shield size={12} /> Confidential Draft
                </div>
            </aside>

            {/* Main Column (8/12) */}
            <main className="md:col-span-8 p-20 bg-white">
                <div className="max-w-3xl space-y-20">
                    {/* Summary - Impact Statement */}
                    {data.summary && (
                        <section className="relative">
                            <h2 className="text-[11px] font-black uppercase mb-8 tracking-[0.4em] text-slate-300">Executive Preview</h2>
                            <div className="bg-slate-50 p-10 rounded-3xl border-l-8 border-teal-500">
                                <p className="text-xl leading-relaxed text-slate-900 font-bold tracking-tight">
                                    "{data.summary}"
                                </p>
                            </div>
                        </section>
                    )}

                    {/* Experience - Strategic Value */}
                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-[11px] font-black uppercase mb-12 tracking-[0.4em] text-slate-300">Professional Value</h2>
                            <div className="space-y-16">
                                {data.experience.map((exp) => (
                                    <div key={exp.id} className="relative group">
                                        <div className="flex flex-col mb-8">
                                            <div className="flex justify-between items-baseline mb-3">
                                                <h3 className="font-black text-slate-900 text-3xl tracking-tighter uppercase leading-none group-hover:text-teal-600 transition-colors">
                                                    {exp.position}
                                                </h3>
                                                <span className="text-[10px] font-black text-teal-500 bg-teal-50 px-3 py-1.5 rounded-full uppercase tracking-widest border border-teal-100">
                                                    {exp.startDate} – {exp.endDate}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Briefcase size={12} className="text-slate-300" />
                                                <span className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">{exp.company}</span>
                                                <span className="text-slate-300">/</span>
                                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{exp.location}</span>
                                            </div>
                                        </div>
                                        {exp.description && (
                                            <ul className="space-y-4 relative">
                                                {exp.description.split('\n').filter(l => l.trim()).map((line, i) => (
                                                    <li key={i} className="text-[15px] text-slate-600 leading-relaxed font-medium flex gap-4 pr-10">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-2.5"></span>
                                                        {line.replace(/^[•\-\*]\s*/, '')}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}
