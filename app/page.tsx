"use client";

import Link from 'next/link';
import { ArrowRight, Sparkles, FileText, ShieldCheck, Zap, X } from 'lucide-react';
import { FadeIn, SlideIn } from '@/components/ui/Animations';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-20 border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 mb-8">
            Your Professional Career Assistant
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
            Build Professional <br />
            <span className="text-blue-600">
              Resumes in Seconds
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 font-medium mb-12">
            Create professional resumes, manage your notes, search for jobs, and summarize videos all in one simple dashboard.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard/resume-builder">
              <Button className="h-14 px-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2">
                Create My Resume
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" className="h-14 px-10 rounded-xl border-gray-200 font-bold text-lg hover:bg-gray-50 transition-all">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">Everything you need to <span className="text-blue-600">succeed</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "AI Writing Help",
                desc: "Our AI assistant helps you craft perfect descriptions for your experience and skills.",
                color: "blue"
              },
              {
                icon: ShieldCheck,
                title: "ATS Ready",
                desc: "All templates are optimized to pass through Applicant Tracking Systems with ease.",
                color: "indigo"
              },
              {
                icon: FileText,
                title: "Clean Templates",
                desc: "Choose from a variety of professional templates designed for any industry.",
                color: "purple"
              }
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-${f.color}-50 text-${f.color}-600`}>
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{f.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight mb-20">Loved by Professionals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                name: "Sarah Chen",
                role: "Software Engineer",
                content: "This builder is amazing. It made the entire process so much easier and I love the final result."
              },
              {
                name: "Marcus Thorne",
                role: "Product Manager",
                content: "Simple, clean, and effective. The AI suggestions were actually helpful and not just filler."
              },
              {
                name: "Elena Rodriguez",
                role: "Design Lead",
                content: "I'm usually very picky about layouts, but these templates are really well-structured and professional."
              }
            ].map((t, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col h-full">
                <p className="text-gray-600 text-base leading-relaxed mb-6 flex-1">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gray-900 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 tracking-tight italic">Ready to build your future?</h2>
          <Link href="/dashboard/resume-maker/builder">
            <Button className="h-16 px-12 rounded-xl bg-white text-gray-900 hover:bg-gray-100 font-bold text-lg shadow-xl shadow-white/5 transition-all">
              Build Your Resume Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
