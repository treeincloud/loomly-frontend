import api from "./api";

// Login → ottiene JWT dal backend
export const signIn = async (email, password) => {
  const response = await api.post("/users/sign_in", {
    user: { email, password },
  });

  const token = response.headers["authorization"];
  if (token) {
    localStorage.setItem("token", token);
  }

  return response.data;
};

// Registrazione
export const signUp = async (email, password, passwordConfirmation) => {
  const response = await api.post("/users", {
    user: { email, password, password_confirmation: passwordConfirmation },
  });

  return response.data;
};

// Profilo protetto
export const getProfile = async () => {
  const token = localStorage.getItem("token");
  const response = await api.get("/api/v1/profile", {
    headers: { Authorization: token },
  });
  return response.data;
};

// Logout
export const logout = async () => {
  const token = localStorage.getItem("token");
  await api.delete("/users/sign_out", {
    headers: { Authorization: token },
  });
  localStorage.removeItem("token");
};
