import { NextRequest, NextResponse } from "next/server";
import FirecrawlApp from "@mendable/firecrawl-js";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const JobSearchSchema = z.object({
    query: z.string().min(1),
    location: z.string().optional(),
    remoteOnly: z.boolean().optional(),
    jobType: z.string().optional(),
});

export async function POST(req: NextRequest) {
    try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        const isBypassed = process.env.NODE_ENV === 'development' && req.cookies.get('sb-temp-bypass')?.value === 'true';

        if (!user && !isBypassed) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validation = JobSearchSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
        }

        const { query, location, remoteOnly, jobType } = validation.data;

        const apiKey = process.env.FIRECRAWL_API_KEY;
        const isMockMode = !apiKey || apiKey.includes("YOUR_FIRECRAWL_API_KEY_HERE");

        if (isMockMode) {
            const encodedQuery = encodeURIComponent(query);
            const encodedLocation = encodeURIComponent(location || "");

            const mockJobs = [
                {
                    id: 'm1',
                    title: `${query} Specialist`,
                    company: "Innovate India Tech",
                    location: location || "Bangalore, India",
                    description: `Experience a premium ${query} role at India's leading tech hub. Focus on high-impact projects with cutting-edge technology.`,
                    link: `https://linkedin.com`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm2',
                    title: `Senior ${query} Manager`,
                    company: "Global Solutions",
                    location: "Remote",
                    description: `Lead architectural design and team growth in a fully ${remoteOnly ? 'remote' : 'hybrid'} environment. Competitive salary.`,
                    link: `https://naukri.com`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                },
                {
                    id: 'm3',
                    title: `${query} Lead`,
                    company: "NextGen SaaS",
                    location: location || "Pune, India",
                    description: `Join a fast-paced team building the next generation of AI productivity tools.`,
                    link: `https://internshala.com`,
                    source: "Internshala",
                    logo: "https://internshala.com/favicon.ico"
                },
                {
                    id: 'm4',
                    title: `Junior ${query}`,
                    company: "TCS Digital",
                    location: location || "Chennai, India",
                    description: `Entry-level opportunity for freshers. Excellent training program with mentorship from industry veterans.`,
                    link: `https://linkedin.com`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm5',
                    title: `${query} Consultant`,
                    company: "Deloitte India",
                    location: location || "Mumbai, India",
                    description: `Work with Fortune 500 clients on digital transformation projects. Premium benefits package included.`,
                    link: `https://naukri.com`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                },
                {
                    id: 'm6',
                    title: `${query} Intern`,
                    company: "Flipkart",
                    location: location || "Bangalore, India",
                    description: `6-month paid internship with PPO opportunity. Work on real-world e-commerce challenges at scale.`,
                    link: `https://internshala.com`,
                    source: "Internshala",
                    logo: "https://internshala.com/favicon.ico"
                },
                {
                    id: 'm7',
                    title: `Principal ${query}`,
                    company: "Microsoft India",
                    location: location || "Hyderabad, India",
                    description: `Lead cross-functional teams in building cloud-first solutions. 15+ LPA with stock options.`,
                    link: `https://linkedin.com`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm8',
                    title: `${query} - Contract`,
                    company: "Wipro",
                    location: "Remote",
                    description: `12-month contract role with potential for extension. Flexible hours and remote-first culture.`,
                    link: `https://naukri.com`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                },
                {
                    id: 'm9',
                    title: `${query} Engineer`,
                    company: "Amazon Development Centre",
                    location: location || "Bangalore, India",
                    description: `Build systems at massive scale. Ownership-driven culture with Day 1 mentality. Great compensation.`,
                    link: `https://linkedin.com`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm10',
                    title: `${query} Analyst`,
                    company: "Razorpay",
                    location: location || "Bangalore, India",
                    description: `Join India's leading fintech unicorn. Work on payments infrastructure serving millions of businesses.`,
                    link: `https://naukri.com`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                },
                {
                    id: 'm11',
                    title: `${query} Associate`,
                    company: "CRED",
                    location: "Remote",
                    description: `Work at one of India's most design-driven startups. Premium work culture with top-tier perks.`,
                    link: `https://linkedin.com`,
                    source: "LinkedIn",
                    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                },
                {
                    id: 'm12',
                    title: `Head of ${query}`,
                    company: "Zerodha",
                    location: location || "Bangalore, India",
                    description: `Leadership role at India's #1 stockbroking platform. Define strategy and build world-class teams.`,
                    link: `https://naukri.com`,
                    source: "Naukri",
                    logo: "https://static.naukimg.com/s/4/100/i/naukri_logo.png"
                }
            ];

            // Simple filtering logic for mock
            let filtered = mockJobs;
            if (remoteOnly) filtered = filtered.filter(j => j.location.toLowerCase() === 'remote');
            if (jobType && jobType !== 'All') filtered = filtered.filter(j => j.title.includes(jobType));

            return NextResponse.json({ jobs: filtered });
        }

        const firecrawl = new FirecrawlApp({ apiKey: apiKey });
        const searchResults = await firecrawl.search(
            `${query} ${jobType !== 'All' ? jobType : ''} jobs in ${location || 'India'} ${remoteOnly ? 'remote' : ''}`,
            { limit: 12 }
        );

        const jobs = ((searchResults as any).data || []).map((item: any) => ({
            id: Math.random().toString(36).substr(2, 9),
            title: item.title || "Job Opening",
            company: item.metadata?.company || "Tech Company",
            location: item.metadata?.location || location || "Remote / Global",
            description: item.snippets?.[0] || item.description || "Click to view more details...",
            link: item.url,
            source: new URL(item.url || "https://linkedin.com").hostname.replace('www.', '')
        }));

        return NextResponse.json({ jobs });

    } catch (error: any) {
        console.error("Job Search API error:", error);
        return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
    }
}
