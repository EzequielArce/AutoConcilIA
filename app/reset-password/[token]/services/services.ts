import axios from "axios";
export const resetPasswordRequest = async (
  token: string,
  newPassword: string) => {
    const respone = await axios.post("http://localhost:3000/auth/reset-password", { token, newPassword });
    return respone.data;
  }