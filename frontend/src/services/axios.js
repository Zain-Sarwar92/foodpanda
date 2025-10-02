import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", // adjust if backend URL different
});

// Auto attach token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
