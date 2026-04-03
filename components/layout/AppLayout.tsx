"use client";

import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { FadeIn } from "../ui/Animations";

interface LayoutProps {
  children: React.ReactNode;
  user: any;
}

export default function AppLayout({ children, user }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar user={user} />
        <main className="flex-1 relative overflow-y-auto focus:outline-none scroll-smooth">
          <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <FadeIn>
              {children}
            </FadeIn>
          </div>
        </main>
      </div>
    </div>
  );
}
