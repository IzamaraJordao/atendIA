import { api } from "../../../api";
import type { LoginDTO, LoginResponse } from "../types";


export const authService = {
  async login(data: LoginDTO) {
    const response = await api.post<LoginResponse>(
      "/auth/login",
      data
    );

    return response.data;
  },
};