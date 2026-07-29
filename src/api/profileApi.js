import axiosClient from "./axiosClient";

export async function changeEmail(newEmail) {
  const response = await axiosClient.patch("/Profile/change-email", {
    NewEmail: newEmail,
  });
  return response.data;
}

export async function changePassword(currentPassword, newPassword, confirmPassword) {
  const response = await axiosClient.patch("/Profile/change-password", {
    CurrentPassword: currentPassword,
    NewPassword: newPassword,
    ConfirmNewPassword: confirmPassword,
  });
  return response.data;
}
