import { api } from "./api";

// 🚀 CHECK + GET REGISTRATION
export async function getMyRegistration() {
  const res = await api.get("/pendaftaran/me");
  return res.data;
}

// 🚀 BUAT REGISTRASI BARU
export async function createRegistration() {
  const res = await api.post("/pendaftaran");
  return res.data;
}

// 🚀 AUTO SAVE FORM
export async function autosaveRegistration(
  id: number,
  payload: any
) {
  const res = await api.put(`/pendaftaran/${id}`, payload);
  return res.data;
}
