import { useState, useCallback } from "react";
import { YouTubeSummary } from "@/types";
import { youtubeService, YouTubeUrlInput } from "../services/youtubeService";
import toast from "react-hot-toast";

export function useYouTube() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<YouTubeSummary | null>(null);
  const [history, setHistory] = useState<YouTubeSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  const summarize = async (input: YouTubeUrlInput) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const data = await youtubeService.summarize(input);
      setResult(data);
      setHistory(prev => [data, ...prev]);
      toast.success("Summary generated!");
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = useCallback(async () => {
    try {
      const data = await youtubeService.getRecent();
      setHistory(data);
    } catch (err: any) {
      console.error(err.message);
    }
  }, []);

  return {
    summarize,
    result,
    loading,
    error,
    history,
    fetchHistory,
  };
}
