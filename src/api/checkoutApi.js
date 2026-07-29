import axiosClient from "./axiosClient";

export async function createCheckout(paymentMethod) {
  const response = await axiosClient.post("/Checkouts", {
    PaymentMethod: paymentMethod,
  });
  return { success: true, status: response.status };
}
