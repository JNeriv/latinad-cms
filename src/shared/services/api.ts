import axios from "axios";

const api = axios.create({
  baseURL: "/",
});

// Adjuntar el token en las request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si llega un 401, limpiar la sesión y avisar al contexto
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new CustomEvent("session:expired"));
    }
    return Promise.reject(error);
  },
);

export default api;
