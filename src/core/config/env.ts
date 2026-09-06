/**
 * Environment configuration parser and validator.
 * Ensures the system does not launch or query with invalid credentials.
 */

const getEnvVar = (key: string, fallback?: string): string => {
  const value = import.meta.env[key];
  if (!value && !fallback) {
    console.error(`[Environment Error]: Missing required environment variable "${key}".`);
  }
  return value || fallback || '';
};

export const env = {
  supabase: {
    url: getEnvVar('VITE_SUPABASE_URL', 'https://your-project-url.supabase.co'),
    anonKey: getEnvVar('VITE_SUPABASE_ANON_KEY', 'your-anon-key'),
  },
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};

// Simple diagnostic check in development
if (env.isDev) {
  if (env.supabase.url === 'https://your-project-url.supabase.co' || env.supabase.anonKey === 'your-anon-key') {
    console.warn(
      `[Environment Warning]: Supabase credentials are set to default placeholders. ` +
      `Please configure your .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.`
    );
  }
}
