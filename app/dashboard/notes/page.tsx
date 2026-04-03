"use client";

import React, { useState } from "react";
import { StickyNote, Plus, Search, Filter, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideIn } from "@/components/ui/Animations";
import { useNotes } from "@/features/notes/hooks/useNotes";
import NoteCard from "@/features/notes/components/NoteCard";
import NoteModal from "@/features/notes/components/NoteModal";
import { Note } from "@/types";

export default function NotesPage() {
  const { 
    notes, 
    loading, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    addNote,
    updateNote,
    deleteNote 
  } = useNotes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleSave = async (input: any) => {
    if (editingNote) {
      return await updateNote(editingNote.id, input);
    } else {
      return await addNote(input);
    }
  };

  const categories = ["All", "General", "Job Prep", "Tech Stack", "Goals", "Reflections"];

  return (
    <div className="space-y-8 min-h-screen pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider border border-indigo-100 dark:border-indigo-800">
            <Sparkles className="w-3 h-3" />
            AI-Enhanced Organization
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Notes <span className="text-blue-600">Saver</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Capture, organize, and retrieve your insights instantly.</p>
        </div>
        <Button variant="premium" className="h-12 px-8 rounded-2xl" onClick={handleCreate}>
          <Plus className="w-5 h-5 mr-2" />
          Create Note
        </Button>
      </header>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text"
            placeholder="Search titles, content, or tags..."
            className="w-full h-12 pl-12 pr-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === "All" ? null : cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                (selectedCategory === cat || (cat === "All" && !selectedCategory))
                ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20"
                : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-500 hover:border-blue-200 dark:hover:border-blue-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 rounded-3xl bg-gray-50 dark:bg-gray-900/50 animate-pulse border border-gray-100 dark:border-gray-800" />
          ))}
        </div>
      ) : notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note, idx) => (
            <FadeIn key={note.id} delay={idx * 0.05}>
              <NoteCard note={note} onEdit={handleEdit} onDelete={deleteNote} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <FadeIn>
          <div className="py-20 text-center bg-white dark:bg-gray-900/30 rounded-[3rem] border border-dashed border-gray-200 dark:border-gray-800">
            <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400">
              <StickyNote className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">No notes found</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Try a different search or create your first note.</p>
            <Button variant="outline" className="mt-6 font-bold" onClick={handleCreate}>Start Writing</Button>
          </div>
        </FadeIn>
      )}

      <NoteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave}
        initialData={editingNote}
      />
    </div>
  );
}
