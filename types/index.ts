export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  tags: string[];
  category?: string;
  created_at: string;
  updated_at: string;
}

export interface YouTubeSummary {
  id: string;
  user_id: string;
  video_id: string;
  video_url: string;
  title: string;
  summary: string;
  key_points: string[];
  insights: string[];
  transcript?: string;
  created_at: string;
}

export interface Job {
  id: string;
  user_id?: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary_range?: string;
  link: string;
  source: string;
  logo?: string;
  relevance_score?: number;
  tags?: string[];
  posted_at?: string;
  is_saved?: boolean;
}
