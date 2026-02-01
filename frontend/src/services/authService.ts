import api from "./api";
import { LoginData, RegistrationData, User } from "../types/task";

export const authService = {
  register: async (data: RegistrationData): Promise<{ user: User }> => {
    const response = await api.post<{ user: User }>("/auth/register", data);
    return response.data;
  },

  login: async (data: LoginData): Promise<{ user: User }> => {
    const response = await api.post<{ user: User }>("/auth/login", data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },

  getCurrentUser: async (): Promise<{ user: User }> => {
    const response = await api.get<{ user: User }>("/auth/profile");
    return response.data;
  }
};
