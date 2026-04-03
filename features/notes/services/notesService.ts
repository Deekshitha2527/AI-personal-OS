import { Note } from "@/types";
import { z } from "zod";

export const NoteSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  content: z.string().min(1, "Content is required"),
  tags: z.array(z.string()).optional(),
  category: z.string().optional(),
});

export type NoteInput = z.infer<typeof NoteSchema>;

export const notesService = {
  async getAll(): Promise<Note[]> {
    if (typeof window !== 'undefined' && localStorage.getItem('dev_bypass') === 'true') {
      return JSON.parse(localStorage.getItem('mock_notes') || '[]');
    }

    const resp = await fetch("/api/notes");
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to fetch notes");
    return data.notes || [];
  },

  async create(note: NoteInput): Promise<Note> {
    if (typeof window !== 'undefined' && localStorage.getItem('dev_bypass') === 'true') {
      const notes = JSON.parse(localStorage.getItem('mock_notes') || '[]');
      const newNote = { ...note, id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString(), user_id: 'dev-user-0000' } as Note;
      localStorage.setItem('mock_notes', JSON.stringify([newNote, ...notes]));
      return newNote;
    }

    const resp = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to create note");
    return data.note;
  },

  async update(id: string, note: NoteInput): Promise<Note> {
    if (typeof window !== 'undefined' && localStorage.getItem('dev_bypass') === 'true') {
      const notes = JSON.parse(localStorage.getItem('mock_notes') || '[]');
      const index = notes.findIndex((n: Note) => n.id === id);
      if (index === -1) throw new Error("Mock note not found");
      const updatedNote = { ...notes[index], ...note };
      notes[index] = updatedNote;
      localStorage.setItem('mock_notes', JSON.stringify(notes));
      return updatedNote;
    }

    const resp = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to update note");
    return data.note;
  },

  async delete(id: string): Promise<void> {
    if (typeof window !== 'undefined' && localStorage.getItem('dev_bypass') === 'true') {
      const notes = JSON.parse(localStorage.getItem('mock_notes') || '[]');
      localStorage.setItem('mock_notes', JSON.stringify(notes.filter((n: Note) => n.id !== id)));
      return;
    }

    const resp = await fetch(`/api/notes/${id}`, { method: "DELETE" });
    if (!resp.ok) {
      const data = await resp.json();
      throw new Error(data.error || "Failed to delete note");
    }
  },
};
