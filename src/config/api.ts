/**
 * API CONFIGURATION
 *
 * Uses VITE_API_URL when explicitly provided; otherwise defaults to relative '/api'
 * which is proxied by Vite in local development and by Vercel rewrites (vercel.json) in production.
 */
function resolveApiBaseUrl(): string {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/$/, '');
  }

  return '';
}

export const API_BASE_URL = resolveApiBaseUrl();

export function apiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${cleanEndpoint}`;
}
