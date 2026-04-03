import { z } from "zod";
import { Job } from "@/types";

export const JobSearchSchema = z.object({
  query: z.string().min(1, "Search query is required"),
  location: z.string().optional(),
  remoteOnly: z.boolean().optional(),
  jobType: z.enum(["Full-time", "Part-time", "Contract", "Internship", "All"]).optional(),
});

export type JobSearchInput = z.infer<typeof JobSearchSchema>;

export const jobService = {
  async search(input: JobSearchInput): Promise<Job[]> {
    const resp = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Failed to find jobs");
    return data.jobs || [];
  },

  async saveJob(job: Job): Promise<void> {
    const resp = await fetch("/api/jobs/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    if (!resp.ok) throw new Error("Failed to save job");
  }
};
