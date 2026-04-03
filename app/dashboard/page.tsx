"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  StickyNote, 
  Youtube, 
  Search, 
  ArrowRight, 
  Plus, 
  Star,
  Clock,
  Zap,
  TrendingUp,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { createClient } from "@/lib/supabase/client";

const tools = [
  {
    name: "Notes Saver",
    description: "Store, organize, and search your career notes effortlessly with AI tagging.",
    href: "/dashboard/notes",
    icon: StickyNote,
    color: "indigo",
    stats: "24 New Today"
  },
  {
    name: "YouTube Summarizer",
    description: "Convert long videos into actionable bite-sized insights in seconds.",
    href: "/dashboard/youtube-summarizer",
    icon: Youtube,
    color: "red",
    stats: "5.2k Summaries"
  },
  {
    name: "AI Job Searcher",
    description: "Smart job filtering with relevance scoring tailored to your unique profile.",
    href: "/dashboard/job-search",
    icon: Search,
    color: "blue",
    stats: "150+ Matches"
  }
];

export default function DashboardHome() {
  const [user, setUser] = useState<any>(null);
  const [activities, setActivities] = useState<any[]>([]);
  const [toolStats, setToolStats] = useState({ notes: 0, summaries: 0, jobs: 0 });
  const supabase = createClient();

  useEffect(() => {
    const getData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        // Parallel fetching for performance
        const [notesRes, summariesRes, jobsRes] = await Promise.all([
          supabase.from('notes').select('*').limit(5).order('created_at', { ascending: false }),
          supabase.from('summaries').select('*').limit(5).order('created_at', { ascending: false }),
          supabase.from('jobs').select('*').limit(5).order('created_at', { ascending: false })
        ]);

        const combinedActivities: any[] = [];

        if (notesRes.data) {
          notesRes.data.forEach(n => combinedActivities.push({
            id: n.id,
            type: 'Note',
            text: n.title,
            time: new Date(n.created_at),
            icon: StickyNote,
            color: 'indigo'
          }));
        }

        if (summariesRes.data) {
          summariesRes.data.forEach(s => combinedActivities.push({
            id: s.id,
            type: 'Summary',
            text: s.title || `Video Summary: ${s.video_id}`,
            time: new Date(s.created_at),
            icon: Youtube,
            color: 'red'
          }));
        }

        if (jobsRes.data) {
          jobsRes.data.forEach(j => combinedActivities.push({
            id: j.id,
            type: 'Job',
            text: `${j.title} at ${j.company}`,
            time: new Date(j.created_at || Date.now()),
            icon: Search,
            color: 'blue'
          }));
        }

        // Sort by time descending
        setActivities(combinedActivities
          .sort((a, b) => b.time.getTime() - a.time.getTime())
          .slice(0, 8)
          .map(a => ({ ...a, timeLabel: formatDistanceToNow(a.time) }))
        );

        // Fetch counts for tool stats
        const [notesCount, summariesCount, jobsCount] = await Promise.all([
          supabase.from('notes').select('*', { count: 'exact', head: true }),
          supabase.from('summaries').select('*', { count: 'exact', head: true }),
          supabase.from('jobs').select('*', { count: 'exact', head: true })
        ]);

        setToolStats({
          notes: notesCount.count || 0,
          summaries: summariesCount.count || 0,
          jobs: jobsCount.count || 0
        });
      }
    };
    getData();
  }, [supabase]);

  // Simple relative time helper
  function formatDistanceToNow(date: Date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 0) return 'Just now';
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-2">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome back, <span className="text-blue-600 dark:text-blue-400">
              {user?.user_metadata?.full_name?.split(" ")[0] || "Leader"}
            </span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Your personal AI-powered productivity ecosystem is ready.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex">
            <Star className="w-4 h-4 mr-2 text-yellow-500" />
            Upgrade Plan
          </Button>
          <Button variant="premium">
            <Plus className="w-4 h-4 mr-2" />
            New Tool
          </Button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, idx) => (
          <FadeIn key={tool.name} delay={idx * 0.1}>
            <Link href={tool.href} className="group">
              <div className="h-full bg-white dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                {/* Background Accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-${tool.color}-500/5 rounded-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150`} />
                
                <div className={`w-12 h-12 rounded-xl bg-${tool.color}-50 dark:bg-${tool.color}-500/10 text-${tool.color}-600 dark:text-${tool.color}-400 flex items-center justify-center mb-6`}>
                  <tool.icon className="w-6 h-6" />
                </div>
                
                <div className="space-y-3 relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between relative z-10">
                  <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1.5" />
                    {tool.name === "Notes Saver" ? `${toolStats.notes} Notes` : tool.stats}
                  </p>
                  <div className="text-blue-600 dark:text-blue-400">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>

      {/* Recent Activity Mockup */}
      <div className="pt-6">
        <div className="bg-white dark:bg-gray-900/30 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              Recent Activity
            </h3>
            <Button variant="ghost" size="sm" className="text-xs">View All Activity</Button>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800/50">
            {activities.length > 0 ? (
              activities.map((activity, i) => (
                <div key={i} className="p-4 px-6 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors cursor-default animate-in slide-in-from-left duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl bg-${activity.color}-50 dark:bg-${activity.color}-500/10 text-${activity.color}-600 dark:text-${activity.color}-400 shadow-sm shadow-${activity.color}-500/5`}>
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {activity.type === 'note' ? `Created note: ${activity.text}` : activity.text}
                      </p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold tracking-widest">{activity.type}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500">{activity.timeLabel}</span>
                </div>
              ))
            ) : (
              <div className="p-12 text-center space-y-3">
                 <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto text-gray-300 dark:text-gray-700">
                   <Clock className="w-8 h-8" />
                 </div>
                 <p className="text-sm font-bold text-gray-500 dark:text-gray-400">No activity yet</p>
                 <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest">Start exploring your tools to see activity here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
