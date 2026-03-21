"use client";

import { useState, useEffect } from "react";
import { SlideIn, FadeIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";
import { Settings as SettingsIcon, User, Bell, Shield, PaintBucket, Save } from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
    const [theme, setTheme] = useState("light");
    const [notifications, setNotifications] = useState(true);
    const [displayName, setDisplayName] = useState("Developer User");

    useEffect(() => {
        // Load initial settings
        const savedTheme = localStorage.getItem("theme") || "light";
        const savedNotifications = localStorage.getItem("notifications") !== "false";
        const savedName = localStorage.getItem("displayName") || "Developer User";
        
        setTheme(savedTheme);
        setNotifications(savedNotifications);
        setDisplayName(savedName);
    }, []);

    useEffect(() => {
        // Apply theme immediately on change
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [theme]);

    const handleSave = () => {
        localStorage.setItem("theme", theme);
        localStorage.setItem("notifications", notifications.toString());
        localStorage.setItem("displayName", displayName);
        toast.success("Settings saved successfully!");
    };

    return (
        <div className="space-y-16 pb-20 max-w-4xl mx-auto">
            <header className="relative">
                <div className="absolute -top-24 -left-20 w-96 h-96 bg-gray-100/50 rounded-full blur-[100px] -z-10"></div>
                <SlideIn direction="left">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 bg-gray-50 border border-gray-100 shadow-sm">
                                <SettingsIcon className="w-3.5 h-3.5 mr-2" />
                                Configuration
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight">
                                Settings
                            </h1>
                            <p className="text-gray-500 text-xl font-medium max-w-xl leading-relaxed">
                                Manage your account preferences, general options, and application behavior.
                            </p>
                        </div>
                    </div>
                </SlideIn>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                
                {/* Settings Navigation */}
                <div className="md:col-span-1 space-y-2">
                    <button className="w-full flex items-center px-4 py-3 bg-gray-50 text-gray-900 rounded-xl font-bold text-sm transition-all shadow-sm border border-gray-100">
                        <User className="w-4 h-4 mr-3" />
                        Account
                    </button>
                    <button className="w-full flex items-center px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-semibold text-sm transition-all">
                        <PaintBucket className="w-4 h-4 mr-3" />
                        Appearance
                    </button>
                    <button className="w-full flex items-center px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-semibold text-sm transition-all">
                        <Bell className="w-4 h-4 mr-3" />
                        Notifications
                    </button>
                    <button className="w-full flex items-center px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-semibold text-sm transition-all">
                        <Shield className="w-4 h-4 mr-3" />
                        Privacy & Policy
                    </button>
                </div>

                {/* Settings Content */}
                <div className="md:col-span-3 space-y-10">
                    
                    {/* General Options Group */}
                    <FadeIn delay={0.1}>
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm relative overflow-hidden transition-colors">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">General Options</h2>
                            
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Display Name</label>
                                    <input 
                                        type="text" 
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-semibold outline-none dark:text-white"
                                    />
                                    <p className="text-xs text-gray-400 font-medium mt-1">This is your public display name within the application.</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                                    <input 
                                        type="email" 
                                        defaultValue="dev@local.bypass"
                                        disabled
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-100 text-gray-500 font-semibold outline-none cursor-not-allowed"
                                    />
                                    <p className="text-xs text-gray-400 font-medium mt-1">Email cannot be changed in developer bypass mode.</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Preferences Group */}
                    <FadeIn delay={0.2}>
                        <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 p-8 shadow-sm relative overflow-hidden transition-colors">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">Preferences</h2>
                            
                            <div className="space-y-6">
                                <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-800 pb-6">
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Email Notifications</h3>
                                        <p className="text-sm text-gray-500 font-medium mt-1">Receive updates about new features and activities.</p>
                                    </div>
                                    <button 
                                        onClick={() => setNotifications(!notifications)}
                                        className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-blue-600' : 'bg-gray-200'}`}
                                    >
                                        <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${notifications ? 'left-7' : 'left-1'}`}></div>
                                    </button>
                                </div>

                                <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-800 pb-6">
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Theme Preference</h3>
                                        <p className="text-sm text-gray-500 font-medium mt-1">Select your preferred application appearance.</p>
                                    </div>
                                    <div className="flex bg-gray-50 dark:bg-gray-800 rounded-lg p-1 border border-gray-100 dark:border-gray-700">
                                        <button 
                                            onClick={() => setTheme("light")}
                                            className={`px-3 py-1 text-sm font-bold rounded-md transition-all ${theme === 'light' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                                        >
                                            Light
                                        </button>
                                        <button 
                                            onClick={() => setTheme("dark")}
                                            className={`px-3 py-1 text-sm font-bold rounded-md transition-all ${theme === 'dark' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                                        >
                                            Dark
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <div className="flex justify-end gap-4 mt-8">
                            <Button variant="outline" className="px-6 py-2.5 rounded-xl font-bold">Cancel</Button>
                            <Button onClick={handleSave} className="px-8 py-2.5 rounded-xl font-bold bg-gray-900 text-white hover:bg-gray-800 flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                Save Changes
                            </Button>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </div>
    );
}
