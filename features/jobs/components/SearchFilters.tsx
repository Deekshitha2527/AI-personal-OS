"use client";

import React from "react";
import { Filter, Globe, Briefcase, LayoutGrid } from "lucide-react";

interface SearchFiltersProps {
  filters: { remoteOnly: boolean; jobType: string };
  setFilters: (filters: any) => void;
}

export default function SearchFilters({ filters, setFilters }: SearchFiltersProps) {
  const jobTypes = ["All", "Full-time", "Contract", "Internship"];

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-md animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center gap-3 pr-6 md:border-r border-gray-100 dark:border-gray-800">
        <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400">
          <Filter className="w-5 h-5" />
        </div>
        <span className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest">Filters</span>
      </div>

      <div className="flex flex-wrap items-center gap-4 flex-1">
        <button 
          onClick={() => setFilters({ ...filters, remoteOnly: !filters.remoteOnly })}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
            filters.remoteOnly 
            ? "bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-500/20" 
            : "bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-400 hover:border-purple-200 dark:hover:border-purple-900/30"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Remote Only
        </button>

        <div className="flex items-center gap-2">
           <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Type: </span>
           <div className="flex gap-1.5 p-1 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
              {jobTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setFilters({ ...filters, jobType: type })}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                    filters.jobType === type 
                    ? "bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm" 
                    : "text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {type}
                </button>
              ))}
           </div>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
         <LayoutGrid className="w-4 h-4" />
         Results Grid
      </div>
    </div>
  );
}
