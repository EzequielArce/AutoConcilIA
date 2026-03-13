import axios from "axios";

export const loginRequest = async (data: {
  email: string;
  password: string;
}) => {
  const response = await axios.post("http://localhost:3000/auth/login", data);
  return response.data;
};