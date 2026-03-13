import axios from "axios";

export const forgotPasswordRequest = async (data: string) => {
  const response = await axios.post("http://localhost:3000/auth/forgot-password", data);
  return response.data;
};