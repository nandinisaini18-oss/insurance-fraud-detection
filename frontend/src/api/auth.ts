// frontend/src/api/auth.ts
import API from "../api/Client"

export const register = (data: { username: string; password: string }) =>
  API.post("/auth/register", data);

export const login = (data: { username: string; password: string }) =>
  API.post("/auth/login", data);