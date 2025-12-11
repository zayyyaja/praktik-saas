"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useSearchParams();

  const token = params.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirm) {
      setMessage("Password tidak sama.");
      return;
    }

    try {
      const res = await api.post(`/auth/reset-password`, {
        token,
        newPassword,
      });

      setMessage("Password berhasil direset. Silakan login.");
      setTimeout(() => router.push("/"), 1500);
    } catch (err: any) {
      setMessage(
        err.response?.data?.message || "Gagal mereset password."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#1d2b6f]">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-xl font-semibold text-[#1d2b6f] text-center mb-4">
          Reset Password
        </h2>

        {message && (
          <div className="p-3 text-sm text-center bg-blue-100 text-blue-700 rounded mb-3">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Password Baru"
            className="w-full p-3 border rounded-lg"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Konfirmasi Password"
            className="w-full p-3 border rounded-lg"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-[#1d2b6f] text-white py-3 rounded-lg hover:bg-[#16225a]"
          >
            Reset Password
          </button>
        </form>

      </div>
    </div>
  );
}
