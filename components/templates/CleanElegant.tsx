import { ResumeContent } from "@/types";
import { Mail, Phone, MapPin, Linkedin, Globe, Award, BookOpen, Star } from "lucide-react";

export default function CleanElegant({ data }: { data: ResumeContent }) {
    return (
        <div className="min-h-full bg-[#FAF9F6] font-sans grid md:grid-cols-12 min-h-[1100px] text-slate-800 shadow-inner">
            {/* Sidebar - Left Column (4/12) */}
            <aside className="md:col-span-4 bg-white p-12 flex flex-col border-r border-slate-100">
                <div className="mb-14">
                    <h1 className="text-3xl font-black text-slate-900 mb-6 tracking-tight leading-none uppercase">
                        {data.personalInfo.fullName || "Your Name"}
                    </h1>
                    <div className="space-y-4">
                        {data.personalInfo.email && (
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                <Mail size={12} className="text-slate-900" />
                                {data.personalInfo.email}
                            </div>
                        )}
                        {data.personalInfo.phone && (
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                <Phone size={12} className="text-slate-900" />
                                {data.personalInfo.phone}
                            </div>
                        )}
                        {data.personalInfo.location && (
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                <MapPin size={12} className="text-slate-900" />
                                {data.personalInfo.location}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-14 flex-1">
                    {/* Expertise Section */}
                    {data.skills.length > 0 && (
                        <div>
                            <h2 className="text-[10px] font-black uppercase mb-8 tracking-[0.4em] text-slate-900 flex items-center gap-3">
                                <Star size={12} />
                                Expertise
                            </h2>
                            <div className="space-y-4">
                                {data.skills.map((s) => (
                                    <div key={s.id} className="group cursor-default">
                                        <div className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 group-hover:text-slate-900 transition-colors">
                                            {s.name}
                                        </div>
                                        <div className="w-full h-[1px] bg-slate-100 mt-2">
                                            <div className="w-2/3 h-full bg-slate-900"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education Section */}
                    {data.education.length > 0 && (
                        <div>
                            <h2 className="text-[10px] font-black uppercase mb-8 tracking-[0.4em] text-slate-900 flex items-center gap-3">
                                <BookOpen size={12} />
                                Education
                            </h2>
                            <div className="space-y-8">
                                {data.education.map((edu) => (
                                    <div key={edu.id} className="relative pl-4 border-l border-slate-100">
                                        <h3 className="font-black text-slate-900 text-xs uppercase mb-1">{edu.institution}</h3>
                                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wide">{edu.degree}</p>
                                        <p className="text-[9px] text-slate-400 font-black mt-2 uppercase tracking-widest">{edu.endDate}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-auto pt-10 text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
                    Premium Asset
                </div>
            </aside>

            {/* Main Content - Right Column (8/12) */}
            <main className="md:col-span-8 p-16 bg-[#FAF9F6]">
                <div className="max-w-3xl space-y-16">
                    {/* Summary Section */}
                    {data.summary && (
                        <section className="relative">
                            <h2 className="text-[10px] font-black uppercase mb-6 tracking-[0.4em] text-slate-400">Professional Mission</h2>
                            <p className="text-lg leading-relaxed text-slate-700 font-medium italic serif">
                                "{data.summary}"
                            </p>
                        </section>
                    )}

                    {/* Experience Section */}
                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-[10px] font-black uppercase mb-10 tracking-[0.4em] text-slate-400">Career Timeline</h2>
                            <div className="space-y-16">
                                {data.experience.map((exp) => (
                                    <div key={exp.id} className="relative group">
                                        <div className="flex flex-col mb-6">
                                            <div className="flex justify-between items-baseline mb-2">
                                                <h3 className="font-black text-slate-900 text-3xl tracking-tight leading-none group-hover:text-blue-600 transition-colors">
                                                    {exp.position}
                                                </h3>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">
                                                    {exp.startDate} – {exp.endDate}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 text-xs font-black text-slate-900 uppercase tracking-widest">
                                                <span>{exp.company}</span>
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                                                <span className="text-slate-400 italic">{exp.location}</span>
                                            </div>
                                        </div>
                                        {exp.description && (
                                            <div className="space-y-3 pl-2 border-l-2 border-slate-100 group-hover:border-blue-100 transition-all">
                                                {exp.description.split('\n').filter(l => l.trim()).map((line, i) => (
                                                    <p key={i} className="text-[14px] text-slate-600 leading-relaxed font-medium">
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
            </main>
        </div>
    );
}
