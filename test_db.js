const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function testTables() {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    console.log("Checking 'notes' table...");
    const { error: notesError } = await supabase.from('notes').select('id').limit(1);
    console.log("Notes check:", notesError ? notesError.message : "OK");

    console.log("Checking 'summaries' table...");
    const { error: summariesError } = await supabase.from('summaries').select('id').limit(1);
    console.log("Summaries check:", summariesError ? summariesError.message : "NOT FOUND / ERROR");

    console.log("Checking 'jobs' table...");
    const { error: jobsError } = await supabase.from('jobs').select('id').limit(1);
    console.log("Jobs check:", jobsError ? jobsError.message : "NOT FOUND / ERROR");
}

testTables();
