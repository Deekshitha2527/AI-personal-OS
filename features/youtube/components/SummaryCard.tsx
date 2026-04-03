"use client";

import React from "react";
import NextImage from "next/image";
import { 
  CheckCircle2, 
  Copy, 
  Play, 
  Sparkles, 
  FileText, 
  Download,
  AlertCircle
} from "lucide-react";
import { YouTubeSummary } from "@/types";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

interface SummaryCardProps {
  summary: YouTubeSummary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    const content = `Video: ${summary.title}\nURL: ${summary.video_url}\n\nSummary:\n${summary.summary}\n\nKey Points:\n- ${summary.key_points.join("\n- ")}\n\nInsights:\n- ${summary.insights.join("\n- ")}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `summary-${summary.video_id}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Summary downloaded!");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar: Metadata & Quick Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-900 p-3 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden group">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
              <NextImage 
                src={`https://img.youtube.com/vi/${summary.video_id}/maxresdefault.jpg`}
                alt="Thumbnail"
                fill
                className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <a href={summary.video_url} target="_blank" rel="noopener noreferrer">
                  <div className="w-14 h-14 bg-red-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                </a>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <h4 className="font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight">
                {summary.title}
              </h4>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Video Intelligence Report
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
            <h3 className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" />
              The Essence
            </h3>
            <p className="text-gray-700 dark:text-gray-300 font-semibold leading-relaxed">
              &quot;{summary.summary}&quot;
            </p>
          </div>
          
          <div className="flex gap-2">
             <Button variant="secondary" className="flex-1 rounded-xl h-12" onClick={() => copyToClipboard(summary.summary)}>
               <Copy className="w-4 h-4 mr-2" />
               Copy
             </Button>
             <Button variant="outline" className="flex-1 rounded-xl h-12" onClick={handleDownload}>
               <Download className="w-4 h-4 mr-2" />
               Export
             </Button>
          </div>
        </div>

        {/* Main Content: Highlights & Insights */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
                Key Highlights
              </h3>
            </div>
            <div className="space-y-6">
              {summary.key_points.map((point, i) => (
                <div key={i} className="flex gap-4 group/item">
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 flex items-center justify-center text-xs font-black group-hover/item:bg-blue-600 group-hover/item:text-white transition-all">
                    {i + 1}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 font-bold text-lg leading-relaxed group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-950 dark:bg-blue-900/10 p-8 md:p-10 rounded-[2.5rem] text-white/90 border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:scale-125 transition-transform duration-700" />
            <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Advanced Insights
            </h3>
            <div className="space-y-4 relative z-10">
              {summary.insights.map((insight, i) => (
                <div key={i} className="flex gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5" />
                   <p className="font-semibold text-lg leading-relaxed italic">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
