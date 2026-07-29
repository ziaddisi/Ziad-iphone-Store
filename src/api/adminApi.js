import axiosClient from "./axiosClient";

export async function getAdminOrders(status = "Approved") {
  const response = await axiosClient.get("/admin/orders", {
    params: { status },
  });
  return response.data;
}

export async function getAdminUsers() {
  const response = await axiosClient.get("/admin/Manages/users");
  return response.data;
}
