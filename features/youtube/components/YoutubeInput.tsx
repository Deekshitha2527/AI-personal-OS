"use client";

import React, { useState } from "react";
import { Youtube, Sparkles, Loader2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { YouTubeUrlSchema } from "../services/youtubeService";

interface YoutubeInputProps {
  onSummarize: (url: string) => void;
  isLoading: boolean;
}

export default function YoutubeInput({ onSummarize, isLoading }: YoutubeInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = YouTubeUrlSchema.safeParse({ url });
    if (!validation.success) {
      setError(validation.error.issues?.[0]?.message || "Invalid URL format");
      return;
    }

    onSummarize(url);
  };

  return (
    <div className="space-y-2">
      <form
        onSubmit={handleSubmit}
        className="relative group bg-white dark:bg-gray-900 p-2 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row gap-2 transition-all hover:shadow-xl hover:border-red-100 dark:hover:border-red-900/30"
      >
        <div className="flex-1 relative">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-red-600 transition-transform group-focus-within:scale-110">
            <Youtube className="w-6 h-6" />
          </div>
          <input
            type="text"
            placeholder="Paste YouTube URL (e.g. https://youtube.com/watch?v=...)"
            className="w-full h-14 pl-16 pr-4 bg-transparent border-none outline-none text-gray-900 dark:text-white font-bold placeholder:text-gray-300 dark:placeholder:text-gray-600 text-lg"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }}
          />
        </div>
        <Button
          type="submit"
          variant="premium"
          disabled={isLoading || !url}
          className="h-14 px-8 rounded-2xl md:min-w-[180px] text-lg"
          isLoading={isLoading}
        >
          {!isLoading && <Sparkles className="w-5 h-5 mr-3" />}
          {isLoading ? "Analyzing..." : "Summarize"}
        </Button>
      </form>
      {error && (
        <p className="text-xs font-bold text-red-500 pl-6 flex items-center gap-1 animate-in fade-in duration-300">
          <LinkIcon className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}
