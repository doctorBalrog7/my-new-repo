export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

// Default to mocks unless explicitly disabled.
export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
