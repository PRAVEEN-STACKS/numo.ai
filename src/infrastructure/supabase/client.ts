import { createClient } from '@supabase/supabase-js';
import { env } from '@/core/config/env';

export const supabase = createClient(env.supabase.url, env.supabase.anonKey);

// Shared Type Contracts representing Supabase Tables schema
export interface Profile {
  id: string;
  role: 'freelancer' | 'client' | 'admin';
  full_name: string;
  avatar_url?: string;
  bio?: string;
  skills?: string[];
  hourly_rate?: number;
  rating?: number;
  created_at: string;
}

export interface Job {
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
  location?: string;
  skills?: string[];
  postedAt?: string; // Optional field mapping standard for mock/db parity
  budget?: string;
  type?: string;
}

export interface Proposal {
  id: string;
  job_id: string;
  freelancer_id: string;
  bid_amount: number;
  cover_letter: string;
  status: 'pending' | 'accepted' | 'rejected';
  created_at: string;
}
