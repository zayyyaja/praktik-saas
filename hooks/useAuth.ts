"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });

      const token = res.data.token; // backend kamu pakai `token`
      if (!token) return { ok: false, error: "Token tidak ditemukan!" };

      localStorage.setItem("spmb_token", token);

      router.push("/dashboard");
      return { ok: true };
    } catch (err: any) {
      console.log("Login Error:", err);
      return {
        ok: false,
        error: err.response?.data?.message || "Login gagal",
      };
    } finally {
      setLoading(false);
    }
  }

  return { loading, login };
}
