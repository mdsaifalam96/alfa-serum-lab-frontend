// API Configuration
// Update this URL after deploying your MERN backend
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  bookings: `${API_BASE_URL}/api/bookings`,
  contacts: `${API_BASE_URL}/api/contacts`,
  tests: `${API_BASE_URL}/api/tests`,
  results: `${API_BASE_URL}/api/results`,
  blog: `${API_BASE_URL}/api/blog`,
  health: `${API_BASE_URL}/api/health`,
};
