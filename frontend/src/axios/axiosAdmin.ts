import axios from "axios";
import { toast } from "react-toastify";

const axiosAdmin = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/admin`, 
  withCredentials: false,
  headers: {
    "Accept": "application/json",
  },
});

axiosAdmin.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosAdmin.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        window.location.href = "/giris-yap";
      }
      console.error("Sunucu hatası:", error.response);
    }

    return Promise.reject(error);
  }
);

export default axiosAdmin;
