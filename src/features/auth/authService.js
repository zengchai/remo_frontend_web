// features/auth/authService.js
import api from "../../utils/api";

export const signin = async (email, password) => {
  const response = await api.post("/auth/signin", { email, password }, { withCredentials: true });
  return response;
};

export const signout = async () => {
  await api.post("/auth/signout");
};
