"use client";

import React, { useState } from "react";
import { Search, MapPin, Briefcase, Sparkles, Building2, Globe, Layout, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { useJobs } from "@/features/jobs/hooks/useJobs";
import JobCard from "@/features/jobs/components/JobCard";
import SearchFilters from "@/features/jobs/components/SearchFilters";

export default function JobSearchPage() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const { search, jobs, loading, filters, setFilters } = useJobs();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    search({ query, location, remoteOnly: filters.remoteOnly, jobType: filters.jobType as any });
  };

  return (
    <div className="space-y-12 min-h-screen pb-20 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[10px] font-bold uppercase tracking-wider border border-purple-100 dark:border-purple-800">
            <Send className="w-3.5 h-3.5" />
            Live Web Extraction
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            AI <span className="text-purple-600">Job Search</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Scour the web for your next breakthrough opportunity.</p>
        </div>
      </header>

      {/* Hero Search Section */}
      <section className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-4 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl hover:border-purple-100/50">
        <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-purple-600">
              <Briefcase className="w-6 h-6" />
            </div>
            <input 
              type="text" 
              placeholder="Job title or keywords..."
              className="w-full h-18 pl-16 pr-4 bg-transparent border-none outline-none font-bold text-lg text-gray-900 dark:text-white placeholder:text-gray-400"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="lg:w-72 relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-purple-600">
              <MapPin className="w-6 h-6" />
            </div>
            <input 
              type="text" 
              placeholder="City or Remote..."
              className="w-full h-18 pl-16 pr-4 bg-transparent border-none outline-none font-bold text-lg text-gray-900 dark:text-white placeholder:text-gray-400"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <Button 
            type="submit" 
            variant="premium" 
            className="h-18 px-12 rounded-[2rem] text-lg"
            isLoading={loading}
          >
            {!loading && <Send className="w-5 h-5 mr-3" />}
            {loading ? "Scanning..." : "Find Jobs"}
          </Button>
        </form>
      </section>

      {/* Filters */}
      <SearchFilters filters={filters} setFilters={setFilters} />

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {[1, 2, 3].map(i => (
             <div key={i} className="h-96 rounded-[3rem] bg-gray-50 dark:bg-gray-900/50 animate-pulse border border-gray-100 dark:border-gray-800" />
           ))}
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job, idx) => (
            <FadeIn key={job.id} delay={idx * 0.05}>
              <JobCard job={job} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <FadeIn className="py-24 text-center">
           <div className="max-w-md mx-auto space-y-6">
              <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-[2.5rem] flex items-center justify-center mx-auto text-gray-300 dark:text-gray-700">
                <Search className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Start your search</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                We'll scan Linkedin, Naukri, and hundreds of other boards to find the best roles. Try searching for &quot;Frontend Engineer&quot;.
              </p>
           </div>
        </FadeIn>
      )}
    </div>
  );
}
