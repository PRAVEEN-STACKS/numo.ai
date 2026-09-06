import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase, Job } from "@/lib/supabase";

export const useJobs = () => {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*, profiles(full_name)")
        .eq("status", "open")
        .order("posted_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newJob: Partial<Job>) => {
      const { data, error } = await supabase
        .from("jobs")
        .insert([newJob])
        .select();

      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
};
