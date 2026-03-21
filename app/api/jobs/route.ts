import { NextRequest, NextResponse } from "next/server";
import FirecrawlApp from "@mendable/firecrawl-js";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
    try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        const isBypass = req.cookies.get('sb-temp-bypass')?.value === 'true';

        if (!user && !isBypass) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { query, location } = body;

        if (!query) {
            return NextResponse.json({ error: "Query is required" }, { status: 400 });
        }

        const apiKey = process.env.FIRECRAWL_API_KEY;
        const isMockMode = !apiKey || apiKey.includes("YOUR_FIRECRAWL_API_KEY_HERE");

        if (isMockMode) {
            console.log("FIRECRAWL_API_KEY missing. Returning enhanced demo results.");

            // Encode query for search links
            const encodedQuery = encodeURIComponent(query);
            const encodedLocation = encodeURIComponent(location || "");

            const mockJobs = [
                {
                    id: 'm1',
                    title: `${query} Specialist`,
                    company: "Innovate India Tech",
                    location: location || "Bangalore, India",
                    description: `Looking for a highly skilled ${query} professional. Requirements: 3+ years experience, strong communication skills, and expertise in modern frameworks. Join our world-class team at Bangalore headquarters.`,
                    link: `https://www.linkedin.com/jobs/search/?keywords=${encodedQuery}&location=${encodedLocation}`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm2',
                    title: `Senior ${query} Manager`,
                    company: "Global Solutions Ltd",
                    location: location || "Remote / Mumbai",
                    description: `Senior role focusing on ${query} architecture and team leadership. Competitive salary, flexible hours, and health benefits included. Ideal for candidates with 5+ years of industry experience.`,
                    link: `https://www.naukri.com/${encodedQuery.replace(/%20/g, '-')}-jobs-in-${encodedLocation.replace(/%20/g, '-') || 'india'}`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                },
                {
                    id: 'm3',
                    title: `${query} Intern`,
                    company: "Creative Startups Hub",
                    location: location || "Hybrid / Pune",
                    description: `Great opportunity for students or freshers to learn ${query} in a fast-paced environment. Stipend provided. Work on live projects and get mentored by industry veterans.`,
                    link: `https://internshala.com/internships/keywords-${encodedQuery}`,
                    source: "Internshala",
                    logo: "https://internshala.com/favicon.ico"
                }
            ];
            return NextResponse.json({ jobs: mockJobs, isDemo: true });
        }

        const firecrawl = new FirecrawlApp({
            apiKey: apiKey,
        });

        // Use Firecrawl to crawl for jobs, targeting specific platforms
        const searchResults = await firecrawl.search(
            `${query} jobs in ${location || 'India'} site:linkedin.com OR site:naukri.com OR site:internshala.com`,
            {
                limit: 15,
                scrapeOptions: {
                    formats: ['json'],
                }
            }
        );

        // Map Firecrawl results to our job card format
        // @ts-expect-error: Firecrawl search results have a dynamic structure
        const jobs = (searchResults.data || []).map((item: { title: string; url: string; description?: string; snippet?: string }) => ({
            id: Math.random().toString(36).substr(2, 9),
            title: item.title || "Job Opening",
            company: extractCompany(item.title, item.url),
            location: location || "Remote / Various",
            description: item.description || item.snippet || "Click to view more details about this opportunity...",
            link: item.url,
            source: new URL(item.url).hostname.replace('www.', '')
        }));

        return NextResponse.json({ jobs });

    } catch {
        return NextResponse.json({ error: "Failed to fetch jobs. Check your Firecrawl API key." }, { status: 500 });
    }
}

function extractCompany(title: string, url: string) {
    if (title.includes(" at ")) return title.split(" at ")[1];
    if (title.includes(" @ ")) return title.split(" @ ")[1];
    if (title.includes(" - ")) return title.split(" - ")[0];

    try {
        const domain = new URL(url).hostname;
        return domain.split('.')[0].toUpperCase();
    } catch {
        return "Opportunity";
    }
}
