import axios from "axios";
import { BASE_URL } from "./api/apiConfig";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const authData = localStorage.getItem("authData");
    if (authData) {
      const { token } = JSON.parse(authData);
      if (token) {
        config.headers["access-token"] = token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);
