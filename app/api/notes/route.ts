import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export async function GET() {
    try {
        const supabase = createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Support for local development bypass
        const cookieStore = cookies();
        const isBypass = cookieStore.get('sb-temp-bypass')?.value === 'true';

        if (!user && isBypass) {
            user = { id: '00000000-0000-0000-0000-000000000000' } as any;
        }

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { data: notes, error } = await supabase
            .from('notes')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Supabase GET error:", error);
            // Return empty array instead of failing if table doesn't exist
            return NextResponse.json({ notes: [] });
        }

        return NextResponse.json({ notes });
    } catch (err: any) {
        console.error("GET notes error:", err);
        return NextResponse.json({ notes: [] }, { status: 200 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const supabase = createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Check for bypass cookie
        const isBypass = req.cookies.get('sb-temp-bypass')?.value === 'true';

        if (!user && isBypass) {
            // Use a stable dummy UUID for bypass mode
            user = { id: '00000000-0000-0000-0000-000000000000' } as any;
        }

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { title, content } = body;

        const { data, error } = await supabase
            .from('notes')
            .insert([{
                title,
                content,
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
