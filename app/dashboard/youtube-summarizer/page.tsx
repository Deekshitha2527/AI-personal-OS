"use client";

import { useState } from "react";
import NextImage from "next/image";
import {
    Youtube,
    Loader2,
    Sparkles,
    Play,
    CheckCircle2,
    AlertCircle,
    Copy
} from "lucide-react";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

interface SummaryResult {
    shortSummary: string;
    keyHighlights: string[];
    conclusion: string;
    thumbnail: string;
    videoId: string;
}

export default function YouTubeSummarizer() {
    const [url, setUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<SummaryResult | null>(null);

    const handleSummarize = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        setIsLoading(true);
        setResult(null);

        try {
            const resp = await fetch("/api/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
            });

            if (!resp.ok) {
                const err = await resp.json();
                throw new Error(err.error || "Failed to summarize");
            }

            const data = await resp.json();
            setResult(data);
            toast.success("Video summarized successfully!");
        } catch (err) {
            toast.error((err as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard!");
    };

    return (
        <div className="space-y-16 pb-20">
            <header className="relative">
                <div className="absolute -top-24 -right-20 w-96 h-96 bg-red-100/30 rounded-full blur-[100px] -z-10 animate-pulse"></div>
                <SlideIn direction="left">
                    <div className="space-y-4">
                        <div className="inline-flex items-center rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-600 bg-red-50 border border-red-100 shadow-sm">
                            <Youtube className="w-3.5 h-3.5 mr-2" />
                            Video Intelligence
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight transition-colors">
                            YouTube <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-orange-600">Summarizer</span>
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-xl font-medium max-w-2xl leading-relaxed transition-colors">
                            Turn hours of video into minutes of precise reading. AI-powered extraction of core insights, conclusions, and key moments.
                        </p>
                    </div>
                </SlideIn>
            </header>

            <section className="bg-white dark:bg-gray-900 p-2 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] overflow-hidden relative z-10 transition-colors">
                <form onSubmit={handleSummarize} className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1 relative">
                        <div className="absolute left-8 top-1/2 -translate-y-1/2 text-red-600">
                            <Youtube className="w-6 h-6" />
                        </div>
                        <input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="Paste your YouTube video URL here..."
                            className="w-full h-20 pl-20 pr-8 rounded-[2.5rem] border-none bg-gray-50/50 dark:bg-gray-800/50 focus:bg-white dark:focus:bg-gray-800 focus:ring-4 focus:ring-red-500/5 transition-all font-black text-xl text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600"
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={isLoading || !url}
                        className="h-20 px-12 rounded-[2.5rem] bg-red-600 hover:bg-black text-white font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-red-500/20 transition-all active:scale-95 group"
                    >
                        {isLoading ? (
                            <Loader2 className="w-7 h-7 animate-spin" />
                        ) : (
                            <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform" />
                        )}
                        {isLoading ? "Analyzing..." : "Summarize"}
                    </Button>
                </form>
            </section>

            {isLoading && (
                <FadeIn>
                    <div className="py-32 text-center space-y-6 bg-white dark:bg-gray-900 rounded-[4rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden transition-colors">
                        <div className="absolute inset-0 bg-red-50/10 dark:bg-red-900/10 backdrop-blur-3xl -z-10"></div>
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-20 animate-pulse scale-150"></div>
                            <div className="w-24 h-24 rounded-[2.5rem] bg-red-50 dark:bg-red-900/30 flex items-center justify-center relative z-10 mx-auto">
                                <Loader2 className="w-12 h-12 text-red-600 animate-spin" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight transition-colors">Transcribing & Distilling</h2>
                        <p className="text-xl font-bold text-gray-400 dark:text-gray-500 max-w-sm mx-auto leading-relaxed transition-colors">
                            Our AI is watching the video to find the most important nuggets of wisdom.
                        </p>
                    </div>
                </FadeIn>
            )}

            {result && (
                <FadeIn className="space-y-12 pb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left: Video Preview & Short Summary */}
                        <div className="lg:col-span-1 space-y-10">
                            <div className="bg-white dark:bg-gray-900 p-3 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-gray-800 overflow-hidden group transition-colors">
                                <a
                                    href={`https://www.youtube.com/watch?v=${result.videoId}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block relative aspect-video rounded-[2.2rem] overflow-hidden bg-black"
                                >
                                    <NextImage
                                        src={result.thumbnail}
                                        alt="Video Thumbnail"
                                        fill
                                        className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-all duration-700"
                                        unoptimized
                                    />
                                    <div className="absolute inset-0 bg-red-900/10 group-hover:bg-transparent transition-colors"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-20 h-20 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl transform transition-all group-hover:scale-110 group-hover:rotate-12">
                                            <Play className="w-10 h-10 ml-1.5" />
                                        </div>
                                    </div>
                                </a>
                            </div>

                            <div className="bg-white dark:bg-gray-900 p-10 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden transition-colors">
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-50 dark:bg-red-900/20 rounded-full blur-3xl -z-10"></div>
                                <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-500" />
                                    The Core Essence
                                </h3>
                                <p className="text-gray-900 dark:text-white text-xl font-bold leading-relaxed transition-colors">
                                    &quot;{result.shortSummary}&quot;
                                </p>
                            </div>
                        </div>

                        {/* Right: Key Highlights */}
                        <div className="lg:col-span-2 space-y-10">
                            <div className="bg-white dark:bg-gray-900 p-12 rounded-[4rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group transition-colors">
                                <div className="flex justify-between items-center mb-12">
                                    <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-4 transition-colors">
                                        <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-[1.25rem] flex items-center justify-center transition-colors">
                                            <CheckCircle2 className="w-8 h-8" />
                                        </div>
                                        Key Takeaways
                                    </h3>
                                    <button
                                        onClick={() => copyToClipboard(result.keyHighlights.join("\n"))}
                                        className="h-12 px-6 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-2xl text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border border-gray-100 dark:border-gray-700"
                                    >
                                        <Copy className="w-3.5 h-3.5" />
                                        Copy All
                                    </button>
                                </div>
                                <div className="space-y-8">
                                    {result.keyHighlights.map((point: string, i: number) => (
                                        <FadeIn key={i} delay={i * 0.1}>
                                            <div className="flex gap-6 group/item">
                                                <div className="shrink-0 w-10 h-10 rounded-2xl bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 flex items-center justify-center text-xs font-black group-hover/item:bg-indigo-600 group-hover/item:text-white group-hover/item:scale-110 transition-all duration-300">
                                                    {i + 1}
                                                </div>
                                                <p className="text-gray-600 dark:text-gray-300 font-bold text-xl leading-relaxed pt-1 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">
                                                    {point}
                                                </p>
                                            </div>
                                        </FadeIn>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-[120px] opacity-10 -ml-48 -mt-48 animate-pulse"></div>
                                <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    Final Synthesis
                                </h3>
                                <p className="text-gray-300 font-bold text-2xl leading-relaxed relative z-10 group-hover:text-white transition-colors">
                                    {result.conclusion}
                                </p>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            )}

            {!result && !isLoading && (
                <FadeIn>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">
                        {[
                            { title: "Velocity", desc: "Skip the fluff. Get to the value in seconds, not hours.", icon: "shuttle", color: "red" },
                            { title: "Precision", desc: "Our AI extracts high-fidelity insights with extreme accuracy.", icon: "target", color: "blue" },
                            { title: "Connectivity", desc: "Seamlessly move insights into your personal knowledge base.", icon: "link", color: "purple" }
                        ].map((tip, i) => (
                            <div key={i} className="group p-10 rounded-[3rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-red-100 dark:hover:border-red-900/30 hover:shadow-xl transition-all duration-500">
                                <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-2xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform"></div>
                                <h4 className="text-xl font-black text-gray-900 dark:text-white mb-3 tracking-tight transition-colors">{tip.title}</h4>
                                <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed transition-colors">{tip.desc}</p>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            )}
        </div>
    );
}
