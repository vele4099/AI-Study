import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  timeout: 15000
});

export default api;
export function errorMessage(error) {
  return error.response?.data?.message || 'Could not reach the server. Check that the backend is running.';
}
