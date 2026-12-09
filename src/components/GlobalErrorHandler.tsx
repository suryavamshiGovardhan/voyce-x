import { useEffect } from 'react';
import { toast } from 'sonner';

export function GlobalErrorHandler() {
  useEffect(() => {
    const originalFetch = window.fetch;
    let lastUnauthorizedNotice = 0;

    window.fetch = async function(...args) {
      try {
        const response = await originalFetch.apply(this, args);

        const request = args[0];
        const requestUrl = typeof request === 'string'
          ? request
          : request instanceof URL
            ? request.href
            : request.url;
        if (
          response.status === 401 &&
          requestUrl.includes('supabase.co') &&
          Date.now() - lastUnauthorizedNotice > 5000
        ) {
          lastUnauthorizedNotice = Date.now();
          toast.error("This request didn’t complete. Your saved work has not been cleared. Try again or sign in if prompted.");
        }

        return response;
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error('Network error:', error);
        }
        throw error;
      }
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  return null;
}
