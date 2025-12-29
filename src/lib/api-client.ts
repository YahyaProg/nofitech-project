import axios from "axios";
import { STORAGE_KEYS } from "@/constants/storage-key";
import Cookies from 'js-cookie'
const authConfig = {
  storageTokenKeyName: STORAGE_KEYS.ACCESS_TOKEN,
  refreshToken: STORAGE_KEYS.REFRESH_TOKEN, // logout | refreshToken
};
export const baseUrl = process.env.APP_APIURL;
export const apiClient = axios.create({
  baseURL: baseUrl || "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});
export const getRefreshToken = () => {
  let token = "";
  if (localStorage.get(authConfig?.refreshToken)) {
    token = localStorage.get(authConfig?.refreshToken) || "";

    return token;
  }
};
apiClient.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? Cookies.get("token") : null;

  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    switch (err?.response?.status) {
      case 401:
        if (!originalRequest._retry) {
          try {
            const refreshToken = getRefreshToken();
            const { data } = await axios.post(
              baseUrl + "/api/v1/Auth/RefreshToken",
              {
                token: refreshToken,
              }
            );
            const newToken = data?.data?.token?.accesstoken;
            const newRefreshToken = data?.data?.token?.refreshToken;
          
            Cookies.set("token",newToken, {
              path: "/", // مسیر دسترسی
              secure: true,
            });
            localStorage.set(authConfig.refreshToken, newRefreshToken);

     
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return axios(originalRequest);
          } catch (_error) {
          
          }
        }
        Cookies.remove(authConfig?.storageTokenKeyName);
        localStorage.remove("userData");
        window.location.replace("/Auth/login");
        break;
      case 400:
        console.log(err?.response?.status);
    }
    return Promise.reject(err);
  }
);
