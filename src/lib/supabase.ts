import { createClient } from '@supabase/supabase-js';

// These should be set in your .env file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project-url.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Types for our database tables
export type Profile = {
  id: string;
  role: 'freelancer' | 'client' | 'admin';
  full_name: string;
  avatar_url?: string;
  bio?: string;
  skills?: string[];
  hourly_rate?: number;
  rating?: number;
  created_at: string;
};

export type Job = {
  id: string;
  client_id: string;
  title: string;
  description: string;
  category: string;
  budget_type: 'fixed' | 'hourly';
  budget_min?: number;
  budget_max?: number;
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  posted_at: string;
};

export type Proposal = {
  id: string;
  job_id: string;
  freelancer_id: string;
  bid_amount: number;
  cover_letter: string;
  status: 'pending' | 'accepted' | 'rejected';
  created_at: string;
};
