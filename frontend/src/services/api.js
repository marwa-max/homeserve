import axios from "axios";

// axios instance
const API = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  headers: {
    "Content-Type": "application/json",
  },
});

// add token automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===== AUTH =====
export const authAPI = {
  register: (data) => API.post("/auth/register", data),
  login: (data) => API.post("/auth/login", data),
  getMe: () => API.get("/auth/me"),
};

// ===== SERVICES =====
export const serviceAPI = {
  getServices: () => API.get("/services"),
  getServiceById: (id) => API.get(`/services/${id}`),
  createService: (data) => API.post("/services", data),
};

// ===== REQUESTS =====
export const requestAPI = {
  createRequest: (data) => API.post("/requests", data),
  getMyRequests: () => API.get("/requests/my-requests"),
};

export default API;
