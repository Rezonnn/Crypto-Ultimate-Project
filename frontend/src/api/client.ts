
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete api.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
}

const stored = localStorage.getItem("token");
if (stored) {
  setAuthToken(stored);
}

export default api;
