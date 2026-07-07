import { api } from "./client";

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("@atendia:token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});