"use client";

import React from "react";
import { Building2, MapPin, Globe, ArrowRight, Bookmark } from "lucide-react";
import { Job } from "@/types";
import { Button } from "@/components/ui/Button";

interface JobCardProps {
  job: Job;
  onSave?: (job: Job) => void;
}

export default function JobCard({ job, onSave }: JobCardProps) {
  return (
    <div className="group bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm hover:shadow-xl hover:border-purple-200/50 dark:hover:border-purple-900/30 transition-all duration-500 flex flex-col h-full relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/30 transition-colors border border-gray-100 dark:border-gray-700 overflow-hidden shadow-inner shrink-0">
          {job.logo ? (
            <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-2" />
          ) : (
            <Building2 className="w-8 h-8 group-hover:text-purple-600 dark:group-hover:text-purple-400" />
          )}
        </div>
        <div className="flex items-center gap-2">
           <span className="px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-800 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-gray-100 dark:border-gray-700 flex items-center gap-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
             <Globe className="w-3 h-3" />
             {job.source}
           </span>
           <button 
             onClick={() => onSave?.(job)}
             className="w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 border border-gray-100 dark:border-gray-700 shadow-sm transition-all active:scale-90"
           >
             <Bookmark className="w-4 h-4" />
           </button>
        </div>
      </div>

      <div className="flex-1 space-y-4">
        <div>
          <h3 className="text-xl font-black text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors tracking-tight">
            {job.title}
          </h3>
          <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5" />
            {job.company}
          </p>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed font-medium">
          {job.description}
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between gap-4">
        <div className="flex items-center text-xs font-bold text-gray-400 gap-1.5">
          <MapPin className="w-4 h-4 text-purple-400" />
          {job.location}
        </div>
        <a 
          href={job.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-black text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-all hover:translate-x-1"
        >
          View Role
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
