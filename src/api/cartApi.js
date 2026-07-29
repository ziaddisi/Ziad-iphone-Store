import axiosClient from "./axiosClient";

export async function getCart() {
  const response = await axiosClient.get("/Carts");
  return response.data;
}

export async function addToCart(productId, count = 1) {
  const response = await axiosClient.post("/Carts", {
    ProductId: Number(productId),
    Count: Number(count),
  });
  return response.data;
}

export async function updateCartItem(id, count) {
  const response = await axiosClient.patch(`/Carts/${id}`, { count: Number(count) });
  return response.data;
}

export async function removeCartItem(id) {
  const response = await axiosClient.delete(`/Carts/${id}`);
  return response.data;
}

export async function clearCart() {
  const response = await axiosClient.delete("/Carts/clear");
  return response.data;
}
