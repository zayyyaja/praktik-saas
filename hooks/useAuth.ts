"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const token = res.data.token;

      localStorage.getItem("spmb_token")
      router.push("/dashboard");

      return { ok: true };
    } catch (err: any) {
      return {
        ok: false,
        error: err.response?.data?.error || "Login gagal",
      };
    } finally {
      setLoading(false);
    }
  }

  async function register(payload: { email: string; name: string; password: string }) {
    setLoading(true);
    try {
      await api.post("/auth/register", payload);
      return { ok: true };
    } catch (err: any) {
      return {
        ok: false,
        error: err.response?.data || "Registrasi gagal",
      };
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("spmb_token");
    router.push("/login");
  }

  return { loading, login, register, logout };
}
