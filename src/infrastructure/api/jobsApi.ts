import { supabase, Job } from '../supabase/client';

export const jobsApi = {
  /**
   * Fetch all active/open jobs from Supabase.
   */
  async fetchJobs(): Promise<Job[]> {
    const { data, error } = await supabase
      .from('jobs')
      .select('*, profiles(full_name)')
      .eq('status', 'open')
      .order('posted_at', { ascending: false });

    if (error) {
      console.error('[Supabase API Error]: Failed to fetch jobs.', error);
      throw error;
    }
    return data || [];
  },

  /**
   * Post/insert a new job listing.
   */
  async createJob(newJob: Partial<Job>): Promise<Job> {
    const { data, error } = await supabase
      .from('jobs')
      .insert([newJob])
      .select();

    if (error) {
      console.error('[Supabase API Error]: Failed to create job.', error);
      throw error;
    }
    return data[0];
  }
};
