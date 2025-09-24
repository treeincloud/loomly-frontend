import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // backend Rails
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor per aggiungere automaticamente il token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
