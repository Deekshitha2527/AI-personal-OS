import { ResumeContent } from "@/types";
import { Mail, Phone, MapPin, Linkedin, Globe, Layers, Frame, Compass } from "lucide-react";

export default function Architect({ data }: { data: ResumeContent }) {
    const firstName = data.personalInfo.fullName?.split(' ')[0] || "Your";
    const restOfName = data.personalInfo.fullName?.split(' ').slice(1).join(' ') || "Name";

    return (
        <div className="p-16 min-h-full bg-[#FDFDFC] font-sans text-slate-900 border-[20px] border-slate-900 min-h-[1100px] relative overflow-hidden">
            {/* Background Structural Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 border-l border-slate-100"></div>

            {/* Asymmetric Header */}
            <header className="mb-24 relative">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.3em] mb-8">
                            <Compass size={10} /> Professional Portfolio
                        </div>
                        <h1 className="text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-6">
                            {firstName}<br />
                            <span className="text-slate-200">{restOfName}</span>
                        </h1>
                        <p className="text-sm font-black text-slate-400 uppercase tracking-[0.4em] ml-1">Structural Strategy & Design</p>
                    </div>

                    <div className="w-full md:w-64 space-y-6 text-right">
                        <div className="space-y-1">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-2">Connect</h4>
                            {data.personalInfo.email && <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">{data.personalInfo.email}</p>}
                            {data.personalInfo.phone && <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">{data.personalInfo.phone}</p>}
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-2">Base</h4>
                            {data.personalInfo.location && <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">{data.personalInfo.location}</p>}
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-16">
                {/* Left Column - Core Data (4/12) */}
                <div className="col-span-12 md:col-span-4 space-y-20">
                    {/* Summary - Creative Objective */}
                    {data.summary && (
                        <section>
                            <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-8">Mission</h2>
                            <p className="text-lg leading-relaxed text-slate-800 font-bold tracking-tight">
                                {data.summary}
                            </p>
                        </section>
                    )}

                    {/* Skills - Technical Stack */}
                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-10">Systems</h2>
                            <div className="space-y-6">
                                {data.skills.map((s) => (
                                    <div key={s.id} className="group overflow-hidden">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">{s.name}</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-100 overflow-hidden">
                                            <div className="w-4/5 h-full bg-slate-900 group-hover:bg-blue-600 transition-all duration-700"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education - Background */}
                    {data.education.length > 0 && (
                        <section>
                            <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-10">Roots</h2>
                            <div className="space-y-10">
                                {data.education.map((edu) => (
                                    <div key={edu.id} className="relative">
                                        <h3 className="font-black text-slate-900 text-sm uppercase mb-1 tracking-tight">{edu.institution}</h3>
                                        <p className="text-blue-600 text-[10px] font-black uppercase tracking-widest mb-3">{edu.degree}</p>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{edu.endDate}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column - Timeline (8/12) */}
                <div className="col-span-12 md:col-span-8 space-y-20">
                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-12">Professional Evolution</h2>
                            <div className="space-y-20">
                                {data.experience.map((exp) => (
                                    <div key={exp.id} className="relative group">
                                        <div className="flex flex-col mb-10">
                                            <div className="flex justify-between items-baseline mb-4">
                                                <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">
                                                    {exp.position}
                                                </h3>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{exp.startDate} – {exp.endDate}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Frame size={14} className="text-blue-600" />
                                                <span className="text-xs font-black text-slate-900 uppercase tracking-[0.25em]">{exp.company}</span>
                                                <span className="w-6 h-[2px] bg-slate-100"></span>
                                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{exp.location}</span>
                                            </div>
                                        </div>
                                        {exp.description && (
                                            <div className="grid grid-cols-1 gap-6 pl-6 border-l-4 border-slate-50 group-hover:border-blue-50 transition-all">
                                                {exp.description.split('\n').filter(l => l.trim()).map((line, i) => (
                                                    <p key={i} className="text-[15px] font-medium text-slate-600 leading-relaxed max-w-2xl">
                                                        {line.replace(/^[•\-\*]\s*/, '')}
                                                    </p>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>

            {/* Subtle Signature */}
            <div className="absolute bottom-10 right-10 flex items-center gap-4">
                <Layers size={16} className="text-slate-200" />
                <span className="text-[9px] font-black text-slate-200 tracking-[0.5em] uppercase">Structural Asset Ref 99</span>
            </div>
        </div>
    );
}
