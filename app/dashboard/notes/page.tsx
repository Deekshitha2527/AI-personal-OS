"use client";

import { useEffect, useState } from "react";
import { StickyNote, Plus, Loader2, Trash2, Edit3, X, Save } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { Button } from "@/components/ui/Button";
import toast from "react-hot-toast";

interface Note {
    id: string;
    title: string;
    content: string;
    created_at: string;
}

export default function NotesPage() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentNote, setCurrentNote] = useState<Note | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isViewMode, setIsViewMode] = useState(false);
    const [formData, setFormData] = useState({ title: "", content: "" });

    const fetchNotes = async () => {
        try {
            const resp = await fetch("/api/notes");
            const data = await resp.json();

            if (resp.ok) {
                setNotes(data.notes || []);
            } else {
                toast.error(`Load failed: ${data.details || data.error || "Unknown error"}`);
            }
        } catch (err: any) {
            toast.error("Failed to load notes: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.content.trim()) {
            toast.error("Please fill out both title and content");
            return;
        }

        setIsSaving(true);
        const { title, content } = formData;

        try {
            const url = currentNote ? `/api/notes/${currentNote.id}` : "/api/notes";
            const method = currentNote ? "PUT" : "POST";
            const resp = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, content }),
            });

            const data = await resp.json();
            console.log("DEBUG: Note save response:", { status: resp.status, data });

            if (resp.ok) {
                toast.success(currentNote ? "Note updated" : "Note created");
                setIsModalOpen(false);
                fetchNotes();
            } else {
                toast.error(`Failed: ${data.details || data.error || "Unknown error"}`);
            }
        } catch (err: any) {
            toast.error("Failed to save note: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this note?")) return;
        try {
            const resp = await fetch(`/api/notes/${id}`, { method: "DELETE" });
            if (resp.ok) {
                toast.success("Note deleted");
                setNotes(notes.filter(n => n.id !== id));
            }
        } catch {
            toast.error("Failed to delete");
        }
    };

    const openEdit = (note: Note) => {
        setCurrentNote(note);
        setFormData({ title: note.title, content: note.content });
        setIsViewMode(true);
        setIsModalOpen(true);
    };

    const openCreate = () => {
        setCurrentNote(null);
        setFormData({ title: "", content: "" });
        setIsViewMode(false);
        setIsModalOpen(true);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 dark:text-gray-400 font-medium transition-colors">Gathering your thoughts...</p>
            </div>
        );
    }

    return (
        <div className="space-y-16 pb-20">
            <header className="relative">
                <div className="absolute -top-24 -left-20 w-96 h-96 bg-indigo-100/30 rounded-full blur-[100px] -z-10 animate-pulse"></div>
                <SlideIn direction="left">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 bg-indigo-50 border border-indigo-100 shadow-sm">
                                <StickyNote className="w-3.5 h-3.5 mr-2" />
                                Personal Knowledge Base
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight transition-colors">
                                Notes <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600">Saver</span>
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 text-xl font-medium max-w-xl leading-relaxed transition-colors">
                                Organize your career goals, interview prep, and personal insights in one secure workspace.
                            </p>
                        </div>
                        <Button
                            onClick={openCreate}
                            className="h-16 px-10 rounded-[2rem] bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20 active:scale-95 group"
                        >
                            <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                            New Note
                        </Button>
                    </div>
                </SlideIn>
            </header>

            {notes.length === 0 ? (
                <FadeIn>
                    <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[4rem] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group transition-colors">
                        <div className="absolute inset-0 bg-indigo-50/10 dark:bg-indigo-900/10 backdrop-blur-3xl -z-10"></div>
                        <div className="w-24 h-24 rounded-[2.5rem] bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-8 shadow-inner border border-indigo-100/50 dark:border-indigo-900/50 group-hover:scale-110 transition-transform duration-500">
                            <Plus className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight transition-colors">Your scratchpad is empty</h2>
                        <p className="text-xl font-bold text-gray-400 dark:text-gray-500 max-w-sm mx-auto mb-12 leading-relaxed transition-colors">
                            Every great career starts with a single thought. Capture your first one right now.
                        </p>
                        <Button onClick={openCreate} variant="outline" className="h-14 px-10 rounded-2xl font-black text-indigo-600 border-indigo-100 hover:bg-indigo-50 transition-all">
                            Create First Note
                        </Button>
                    </div>
                </FadeIn>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {notes.map((note, i) => (
                        <FadeIn key={note.id} delay={i * 0.1}>
                            <div className="group bg-white dark:bg-gray-900 rounded-[3.5rem] border border-gray-100 dark:border-gray-800 p-2 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(79,70,229,0.15)] hover:border-indigo-200/50 transition-all duration-500 flex flex-col h-full cursor-default overflow-hidden relative">
                                <div className="p-10 pb-6 flex-1">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="w-16 h-16 rounded-[2rem] bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 flex items-center justify-center group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:rotate-12 transition-all duration-500 shadow-inner border border-gray-100 dark:border-gray-700">
                                            <StickyNote className="w-8 h-8" />
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                            <button onClick={() => openEdit(note)} className="w-10 h-10 bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
                                                <Edit3 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(note.id)} className="w-10 h-10 bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 transition-all">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">{note.title}</h3>
                                    <div className="text-gray-500 dark:text-gray-400 text-lg font-bold line-clamp-4 leading-relaxed whitespace-pre-wrap opacity-70 group-hover:opacity-100 transition-opacity">
                                        {note.content}
                                    </div>
                                </div>
                                <div className="px-10 py-6 bg-gray-50/30 dark:bg-gray-800/30 border-t border-gray-50/50 dark:border-gray-800/50 mt-auto flex items-center justify-between transition-colors">
                                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                        {new Date(note.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </span>
                                    <button onClick={() => openEdit(note)} className="text-indigo-600 font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                        Open Note
                                    </button>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-gray-900 w-full max-w-3xl max-h-[90vh] rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col relative transition-colors">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-gray-50 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-800/30 backdrop-blur-md relative overflow-hidden shrink-0 transition-colors">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100/30 dark:bg-indigo-900/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight relative z-10 transition-colors">
                                {currentNote ? "Refine Note" : "Capture Insight"}
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-12 h-12 bg-white dark:bg-gray-800 flex items-center justify-center rounded-[1.25rem] shadow-sm border border-gray-100 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white hover:scale-105 transition-all relative z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {isViewMode ? (
                            <div className="flex flex-col flex-1 min-h-0">
                                <div className="p-10 space-y-8 flex-1 overflow-y-auto custom-scrollbar">
                                    <div className="space-y-6">
                                        <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight transition-colors">{formData.title}</h3>
                                        <div className="w-12 h-1 bg-indigo-500 rounded-full" />
                                        <div className="text-gray-600 dark:text-gray-300 font-medium text-lg leading-relaxed whitespace-pre-wrap transition-colors">
                                            {formData.content}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 shrink-0 transition-colors">
                                    <Button
                                        onClick={() => setIsViewMode(false)}
                                        className="w-full h-18 rounded-[2rem] bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl shadow-2xl shadow-indigo-500/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98] group"
                                    >
                                        <Edit3 className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                        Edit Note
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSave} className="flex flex-col flex-1 min-h-0">
                                <div className="p-10 space-y-8 flex-1 overflow-y-auto custom-scrollbar">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] pl-2 flex items-center gap-2 transition-colors">
                                            <div className="w-1 h-3 bg-indigo-500 rounded-full" />
                                            Subject / Title
                                        </label>
                                        <input
                                            name="title"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="Enter a descriptive title..."
                                            className="w-full h-18 px-8 rounded-3xl border-none bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-4 focus:ring-indigo-500/5 transition-all text-gray-900 dark:text-white font-black text-xl placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] pl-2 flex items-center gap-2 transition-colors">
                                            <div className="w-1 h-3 bg-indigo-500 rounded-full opacity-50" />
                                            Content
                                        </label>
                                        <textarea
                                            name="content"
                                            value={formData.content}
                                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                            rows={10}
                                            placeholder="Start distilling your thoughts here..."
                                            className="w-full p-8 rounded-[3rem] border-none bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-4 focus:ring-indigo-500/5 transition-all text-gray-600 dark:text-gray-300 font-bold text-lg leading-relaxed resize-none placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                <div className="p-8 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 shrink-0 transition-colors">
                                    <div className="flex gap-4">
                                        {currentNote && (
                                            <Button
                                                type="button"
                                                onClick={() => {
                                                    setFormData({ title: currentNote.title, content: currentNote.content });
                                                    setIsViewMode(true);
                                                }}
                                                variant="outline"
                                                className="flex-1 h-18 rounded-[2rem] border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-[0.98]"
                                            >
                                                Cancel
                                            </Button>
                                        )}
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            disabled={isSaving}
                                            className="flex-[2] h-18 rounded-[2rem] bg-gray-900 hover:bg-black text-white font-black text-xl shadow-2xl shadow-gray-200 flex items-center justify-center gap-3 transition-all active:scale-[0.98] group"
                                        >
                                            {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />}
                                            Save Note
                                        </Button>
                                    </div>
                                    <p className="text-center text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-4 transition-colors">
                                        Autosaved to your secure cloud workspace
                                    </p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
