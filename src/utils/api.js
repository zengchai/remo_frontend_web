// api.js
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  headers: {
    "Content-Type": "application/json", // Set default headers
  },
  withCredentials: true, // Keep if you need cookies
});
export default api;
