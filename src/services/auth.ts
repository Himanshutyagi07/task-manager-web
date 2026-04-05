import api from "@/lib/axios";
import { AuthResponse } from "@/types";

export const login = async (credentials: any): Promise<AuthResponse> => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

export const register = async (credentials: any): Promise<AuthResponse> => {
  const { data } = await api.post("/auth/register", credentials);
  return data;
};

export const logout = async (): Promise<void> => {
  // We can just clear local storage usually, or call an endpoint if there is one
  // the backend provided doesn't do much on logout other than returning a message
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};
