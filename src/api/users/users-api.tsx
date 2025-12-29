import { apiClient, baseUrl } from "@/lib/api-client";

export const getUserApiFn = async () => {
  const response = await apiClient.get(baseUrl + "/users");
  return response;
};


export const getUserInfoApiFn = async (id: string) => {
  const response = await apiClient.get(`${baseUrl}/users/${id}`);
  return response;
}