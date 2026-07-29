import axiosClient from "./axiosClient";

export async function getProducts() {
  const response = await axiosClient.get("/Products", {
    params: { page: 1, limit: 100 },
  });
  return response.data;
}

export async function getProductById(id) {
  const response = await axiosClient.get(`/Products/${id}`);
  return response.data;
}
