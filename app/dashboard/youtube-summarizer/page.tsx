"use client";

import React, { useEffect } from "react";
import { Youtube, Sparkles, History, Clock, FileText, AlertCircle } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { useYouTube } from "@/features/youtube/hooks/useYouTube";
import YoutubeInput from "@/features/youtube/components/YoutubeInput";
import SummaryCard from "@/features/youtube/components/SummaryCard";

export default function YouTubeSummarizerPage() {
  const { summarize, result, loading, error, history, fetchHistory } = useYouTube();

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return (
    <div className="space-y-10 min-h-screen pb-20 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold uppercase tracking-wider border border-red-100 dark:border-red-800">
            <Youtube className="w-3.5 h-3.5" />
            Video Intelligence
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            YouTube <span className="text-red-600">Summarizer</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Extract precision insights from any video in seconds.</p>
        </div>
      </header>

      {/* Input Section */}
      <SlideIn direction="up">
        <YoutubeInput onSummarize={(url) => summarize({ url })} isLoading={loading} />
      </SlideIn>

      {/* Error Message */}
      {error && (
        <FadeIn>
          <div className="flex items-start gap-4 p-5 rounded-3xl bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-500/20 shadow-sm animate-in slide-in-from-top-2 duration-500">
            <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-black uppercase tracking-tight">Summarization Error</p>
              <p className="text-xs font-bold leading-relaxed">{error}</p>
            </div>
          </div>
        </FadeIn>
      )}

      {/* Result Section */}
      {result && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
            <Sparkles className="w-4 h-4 text-blue-500" />
            Latest Result
          </div>
          <SummaryCard summary={result} />
        </section>
      )}

      {/* Loading Skeleton */}
      {loading && !result && (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-red-600 animate-spin" />
          </div>
          <p className="text-lg font-bold text-gray-900 dark:text-white animate-pulse">Analyzing Video Content...</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Our AI is transcribing and distilling core insights.</p>
        </div>
      )}

      {/* History / Recent Summaries (Mock or Real) */}
      {!result && !loading && history.length > 0 && (
        <FadeIn className="space-y-6 pt-10">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-gray-400" />
            Recent Summaries
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.slice(0, 6).map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                onClick={() => {/* Load this summary */ }}
              >
                <div className="flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-xl relative overflow-hidden">
                    <img src={`https://img.youtube.com/vi/${item.video_id}/default.jpg`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{item.title}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1.5 mt-1">
                      <Clock className="w-3 h-3" />
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      )}

      {!result && !loading && history.length === 0 && (
        <FadeIn className="py-20 text-center">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-[2rem] flex items-center justify-center mx-auto text-gray-300 dark:text-gray-700">
              <FileText className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Save hours of watching</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Paste a YouTube link above to get started. We support podcasts, tutorials, and deep-dive technical videos.</p>
          </div>
        </FadeIn>
      )}
    </div>
  );
}

function Loader2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
