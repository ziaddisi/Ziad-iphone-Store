import axiosClient from "./axiosClient";

export async function loginUser(email, password) {
  const response = await axiosClient.post("/auth/Account/Login", { email, password });
  return response.data;
}

export async function registerUser(formData) {
  const response = await axiosClient.post("/auth/Account/Register", formData);
  return response.data;
}
