import axios from "axios";
import { User } from "@/app/types/interfaces";

export const signUpRequest = async (data: User) => {
  const response = await axios.post("http://localhost:3000/auth/register", data);
  return response.data;
};
