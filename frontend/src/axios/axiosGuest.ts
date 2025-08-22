import axios from "axios";

const axiosGuest = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, 
  withCredentials: false,
  headers: {
    "Accept": "application/json",
  },
});

axiosGuest.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 🔴 Response interceptor
axiosGuest.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.error("Sunucu hatası:", error.response);
    }

    return Promise.reject(error);
  }
);

export default axiosGuest;
