import axiosClient from "./axiosClient";

export async function getCategories() {
  const response = await axiosClient.get("/Categories");
  return response.data;
}
