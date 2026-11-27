const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

export const API_BASE_URL = configuredApiUrl
  ? configuredApiUrl.endsWith("/api")
    ? configuredApiUrl
    : `${configuredApiUrl}/api`
  : "/api";
