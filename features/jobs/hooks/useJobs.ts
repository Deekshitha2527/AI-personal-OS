import { useState, useCallback, useMemo } from "react";
import { Job } from "@/types";
import { jobService, JobSearchInput } from "../services/jobService";
import toast from "react-hot-toast";

export function useJobs() {
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState({
    remoteOnly: false,
    jobType: "All" as const,
  });

  const search = async (input: JobSearchInput) => {
    setLoading(true);
    setJobs([]);
    try {
      const data = await jobService.search(input);
      setJobs(data);
      if (data.length > 0) {
        toast.success(`Found ${data.length} matches!`);
      } else {
        toast.error("No jobs found for this query.");
      }
      return true;
    } catch (err: any) {
      toast.error(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesRemote = !filters.remoteOnly || job.location.toLowerCase().includes("remote");
      const matchesType = filters.jobType === "All" || job.title.includes(filters.jobType) || job.description.includes(filters.jobType);
      return matchesRemote && matchesType;
    });
  }, [jobs, filters]);

  return {
    search,
    jobs: filteredJobs,
    allJobs: jobs,
    loading,
    filters,
    setFilters,
  };
}
