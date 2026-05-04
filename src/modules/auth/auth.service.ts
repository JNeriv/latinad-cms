import api from "../../shared/services/api";
import type { LoginRequest, LoginResponse } from "./model/auth.model";

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/auth/login", credentials);
  return data;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
