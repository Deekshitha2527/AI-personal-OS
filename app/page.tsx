"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { ArrowRight, Sparkles, StickyNote, Youtube, Search, Zap, CheckCircle2, Loader2 } from 'lucide-react';
import { FadeIn, SlideIn } from '@/components/ui/Animations';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white dark:bg-gray-950 transition-colors duration-300 opacity-0 animate-fade-in">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              AI.Dash
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">Features</Link>
            <div className="h-6 w-[1px] bg-gray-100 dark:bg-gray-800" />
            <Link href="/login">
              <Button variant="ghost" className="font-bold">Log in</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="premium">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 mb-8">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              The Next-Gen Productivity Suite
            </div>
          </FadeIn>

          <SlideIn direction="up">
            <h1 className="text-5xl md:text-8xl font-black tracking-tight text-gray-900 dark:text-white mb-8 leading-[1.1]">
              Supercharge Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                AI Workflow
              </span>
            </h1>
          </SlideIn>

          <FadeIn delay={0.2}>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400 font-medium mb-12 leading-relaxed">
              One unified dashboard to save smart notes, summarize complex videos, and track your career growth with AI-powered insights.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/dashboard">
                <Button className="h-14 px-10 text-lg shadow-2xl shadow-blue-500/20" variant="premium">
                  Launch Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" className="h-14 px-10 text-lg">
                  Explore Features
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-gray-50/50 dark:bg-gray-900/20 transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
              Three Powerful Tools. <br />
              <span className="text-blue-600 dark:text-blue-400">One Seamless Experience.</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Built for the modern professional who values speed and intelligence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: StickyNote,
                title: "Smart Notes",
                desc: "Capture ideas instantly. AI automatically tags and organizes your notes for effortless retrieval.",
                color: "indigo"
              },
              {
                icon: Youtube,
                title: "Video Insights",
                desc: "Don't watch hours of video. Get comprehensive summaries and key action items in seconds.",
                color: "red"
              },
              {
                icon: Search,
                title: "Career Radar",
                desc: "Intelligent job matching that actually understands your skills and career trajectory.",
                color: "blue"
              }
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 h-full group">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-${f.color}-50 dark:bg-${f.color}-500/10 text-${f.color}-600 dark:text-${f.color}-400 group-hover:scale-110 transition-transform`}>
                    <f.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{f.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="bg-gray-900 dark:bg-blue-600 p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-10 tracking-tight leading-tight relative z-10">
              Ready to work <br /> at the speed of AI?
            </h2>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button className="h-16 px-12 rounded-2xl bg-white text-gray-900 hover:bg-gray-100 font-bold text-lg shadow-xl transition-all">
                  Get Started for Free
                </Button>
              </Link>
            </div>
            
            {/* Minimalist Trust Badges */}
            <div className="mt-12 pt-12 border-t border-white/10 flex flex-wrap justify-center gap-8 opacity-50 grayscale contrast-125 relative z-10">
              {['Security First', 'Privacy Focused', 'No Credit Card Required', '24/7 Support'].map(badge => (
                <div key={badge} className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest">
                  <CheckCircle2 className="w-3 h-3" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-400 font-medium">© 2026 AI.Dash Productivity Suite. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
