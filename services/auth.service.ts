import api from "../lib/axios";

// =====================
// REGISTER
// =====================
export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await api.post("/auth/register", data);
  return res.data;
}

// =====================
// LOGIN
// =====================
export async function loginUser(data: {
  email: string;
  password: string;
}) {
  const res = await api.post("/auth/login", data);

  // Simpan token
  if (typeof window !== "undefined") {
    localStorage.setItem("token", res.data.token);
  }

  return res.data;
}

// =====================
// FORGOT PASSWORD (send email)
// =====================
export async function sendResetEmail(email: string) {
  const res = await api.post("/auth/reset/forgot", { email });
  return res.data;
}

// =====================
// RESET PASSWORD (submit password baru via link email)
// =====================
export async function resetPassword(data: {
  id: string;
  token: string;
  password: string;
}) {
  const res = await api.post("/auth/reset", data);
  return res.data;
}
