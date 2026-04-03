import { z } from "zod";
import { YouTubeSummary } from "@/types";

export const YouTubeUrlSchema = z.object({
  url: z.string().url("Invalid YouTube URL").regex(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/, "Not a valid YouTube video URL"),
});

export type YouTubeUrlInput = z.infer<typeof YouTubeUrlSchema>;

export const youtubeService = {
  async summarize(input: YouTubeUrlInput): Promise<YouTubeSummary> {
    const resp = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to summarize video");
    return data;
  },

  async getRecent(): Promise<YouTubeSummary[]> {
    const resp = await fetch("/api/summarize/recent");
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to fetch recent summaries");
    return data.summaries || [];
  }
};
