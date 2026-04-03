"use client";

import React from "react";
import { Bell, Search, User, LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "../ui/Button";
import { authService } from "@/lib/supabase/authService";
import toast from "react-hot-toast";

interface NavbarProps {
  user: any;
}

export default function Navbar({ user }: NavbarProps) {
  const handleSignOut = async () => {
    try {
      await authService.signOut();
      toast.success("Signed out successfully");
      window.location.href = "/login";
    } catch (error: any) {
      toast.error("Error signing out");
    }
  };

  return (
    <nav className="h-16 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10 transition-colors duration-300">
      <div className="flex items-center gap-4 text-gray-400">
        <div className="hidden md:flex items-center bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-gray-700">
          <Search className="w-4 h-4 mr-2" />
          <input 
            type="text" 
            placeholder="Search everything..." 
            className="bg-transparent border-none outline-none text-sm text-gray-600 dark:text-gray-300 w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Button variant="ghost" size="icon" className="relative text-gray-500">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </Button>
        
        <div className="h-8 w-[1px] bg-gray-100 dark:bg-gray-800 mx-2" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
              {user?.user_metadata?.full_name || user?.email?.split('@')[0]}
            </p>
            <p className="text-[10px] font-medium text-gray-500 dark:text-gray-400 tracking-wider uppercase">
              Pro Member
            </p>
          </div>
          <div className="group relative">
            <Button variant="outline" size="icon" className="rounded-full w-9 h-9 p-0 overflow-hidden border-gray-200 dark:border-gray-700">
              {user?.user_metadata?.avatar_url ? (
                <img src={user.user_metadata.avatar_url} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-gray-500" />
              )}
            </Button>
            
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 py-2">
              <button 
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
