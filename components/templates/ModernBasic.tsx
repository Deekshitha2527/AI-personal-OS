import { ResumeContent } from "@/types";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export default function ModernBasic({ data }: { data: ResumeContent }) {
    return (
        <div className="p-16 min-h-full bg-white font-sans text-gray-900">
            {/* Header section with refined branding */}
            <div className="w-full mb-16 border-b-2 border-slate-900 pb-10">
                <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase">
                    {data.personalInfo.fullName || "Your Name"}
                </h1>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                    {data.personalInfo.email && (
                        <span className="flex items-center gap-2">
                            <Mail size={12} className="text-blue-600" />
                            {data.personalInfo.email}
                        </span>
                    )}
                    {data.personalInfo.phone && (
                        <span className="flex items-center gap-2">
                            <Phone size={12} className="text-blue-600" />
                            {data.personalInfo.phone}
                        </span>
                    )}
                    {data.personalInfo.location && (
                        <span className="flex items-center gap-2">
                            <MapPin size={12} className="text-blue-600" />
                            {data.personalInfo.location}
                        </span>
                    )}
                    {data.personalInfo.linkedin && (
                        <span className="flex items-center gap-2">
                            <Linkedin size={12} className="text-blue-600" />
                            {data.personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                        </span>
                    )}
                    {data.personalInfo.website && (
                        <span className="flex items-center gap-2">
                            <Globe size={12} className="text-blue-600" />
                            {data.personalInfo.website.replace(/^https?:\/\/(www\.)?/, '')}
                        </span>
                    )}
                </div>
            </div>

            <div className="w-full space-y-12">
                {/* Summary Section */}
                {data.summary && (
                    <section>
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                            Objective
                            <div className="h-[1px] flex-1 bg-slate-100"></div>
                        </h2>
                        <p className="text-[15px] leading-relaxed text-slate-700 font-medium">
                            {data.summary}
                        </p>
                    </section>
                )}

                {/* Experience Section */}
                {data.experience.length > 0 && (
                    <section>
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.3em] mb-8 flex items-center gap-4">
                            Experience
                            <div className="h-[1px] flex-1 bg-slate-100"></div>
                        </h2>
                        <div className="space-y-10">
                            {data.experience.map((exp) => (
                                <div key={exp.id} className="group">
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-xl font-black text-slate-900">{exp.position}</h3>
                                        <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                                            {exp.startDate} — {exp.endDate}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-baseline mb-4">
                                        <span className="text-slate-500 font-bold uppercase tracking-wider text-sm">{exp.company}</span>
                                        <span className="text-xs text-slate-400 font-bold italic">{exp.location}</span>
                                    </div>
                                    {exp.description && (
                                        <ul className="space-y-3">
                                            {exp.description.split('\n').filter(l => l.trim()).map((line, i) => (
                                                <li key={i} className="text-[14px] text-slate-700 leading-relaxed flex gap-3">
                                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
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

                <div className="grid grid-cols-12 gap-12">
                    {/* Education Section */}
                    <div className="col-span-12 md:col-span-7">
                        {data.education.length > 0 && (
                            <section>
                                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                                    Education
                                    <div className="h-[1px] flex-1 bg-slate-100"></div>
                                </h2>
                                <div className="space-y-6">
                                    {data.education.map((edu) => (
                                        <div key={edu.id}>
                                            <div className="flex justify-between mb-1">
                                                <h3 className="font-black text-slate-900 text-base">{edu.institution}</h3>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{edu.endDate}</span>
                                            </div>
                                            <p className="text-slate-600 text-sm font-medium">{edu.degree} in {edu.fieldOfStudy}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Skills Section */}
                    <div className="col-span-12 md:col-span-5">
                        {data.skills.length > 0 && (
                            <section>
                                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                                    Expertise
                                    <div className="h-[1px] flex-1 bg-slate-100"></div>
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((s) => (
                                        <span key={s.id} className="px-3 py-1.5 bg-slate-900 text-white rounded-md text-[10px] font-black uppercase tracking-[0.15em]">
                                            {s.name}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
