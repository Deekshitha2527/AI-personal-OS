import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { z } from "zod";

const NoteSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
  category: z.string().optional(),
});

export async function GET() {
    try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { data: notes, error } = await supabase
            .from('notes')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Supabase GET error:", error);
            return NextResponse.json({ error: "Database fetch failed" }, { status: 500 });
        }

        return NextResponse.json({ notes });
    } catch (err: any) {
        console.error("GET notes error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validation = NoteSchema.safeParse(body);
        
        if (!validation.success) {
            return NextResponse.json({ error: "Invalid data", details: validation.error.format() }, { status: 400 });
        }

        const { title, content, tags, category } = validation.data;

        const { data, error } = await supabase
            .from('notes')
            .insert([{
                title,
                content,
                tags: tags || [],
                category: category || "General",
                user_id: user.id
            }])
            .select()
            .single();

        if (error) {
            console.error("Supabase POST error:", error);
            return NextResponse.json({ error: "Database error" }, { status: 500 });
        }

        return NextResponse.json({ note: data });
    } catch (err: any) {
        console.error("POST notes error:", err);
        return NextResponse.json({ error: "Failed to create note" }, { status: 500 });
    }
}
