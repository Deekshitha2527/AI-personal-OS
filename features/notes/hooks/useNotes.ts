import { useState, useEffect, useCallback, useMemo } from "react";
import { Note } from "@/types";
import { notesService, NoteInput } from "../services/notesService";
import toast from "react-hot-toast";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await notesService.getAll();
      setNotes(data);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           note.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = !selectedCategory || note.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [notes, searchQuery, selectedCategory]);

  const addNote = async (input: NoteInput) => {
    try {
      const newNote = await notesService.create(input);
      setNotes((prev) => [newNote, ...prev]);
      toast.success("Note created successfully");
      return true;
    } catch (err: any) {
      toast.error(err.message);
      return false;
    }
  };

  const updateNote = async (id: string, input: NoteInput) => {
    try {
      const updatedNote = await notesService.update(id, input);
      setNotes((prev) => prev.map((n) => (n.id === id ? updatedNote : n)));
      toast.success("Note updated successfully");
      return true;
    } catch (err: any) {
      toast.error(err.message);
      return false;
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await notesService.delete(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      toast.success("Note deleted");
      return true;
    } catch (err: any) {
      toast.error(err.message);
      return false;
    }
  };

  return {
    notes: filteredNotes,
    allNotes: notes,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addNote,
    updateNote,
    deleteNote,
    refresh: fetchNotes,
  };
}
