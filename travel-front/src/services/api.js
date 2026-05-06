import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL || 'https://new-travel-8lxv.onrender.com';
const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl.replace(/\/$/, '')}/api`;

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

export default api;
