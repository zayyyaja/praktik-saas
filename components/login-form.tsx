"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // BACKEND KAMU RETURN:
      // { message, token, user }
      const { token } = res.data;

      if (!token) {
        setError("Token tidak ditemukan dalam respons server.");
        return;
      }

    localStorage.setItem("spmb_token", token);

// SET COOKIE biar middleware bisa baca
document.cookie = `spmb_token=${token}; path=/; max-age=86400; SameSite=Lax`;
  
router.push("/dashboard");

    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Tidak dapat terhubung ke server.";

      setError(msg);
    }
  };

  return (
    <>
      {/* POPUP ERROR */}
      {error && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
          <div className="bg-white px-6 py-5 rounded-xl shadow-xl w-[85%] max-w-sm animate-fade-in">
            <p className="text-red-600 font-semibold text-center mb-4">
              {error}
            </p>

            <button
              onClick={() => setError("")}
              className="w-full bg-[#1d2b6f] text-white py-2 rounded-lg font-semibold hover:bg-[#16215a]"
            >
              OK
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Kata Sandi"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] outline-none pr-12"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute inset-y-0 right-3 flex items-center"
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3l18 18" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 5c4 0 8 2.8 9.5 7-1.5 4.2-5.5 7-9.5 7s-8-2.8-9.5-7c1.5-4.2 5.5-7 9.5-7z" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => router.push("/kirim-password")}
            className="font-semibold text-[#1d2b6f] hover:underline"
          >
            Lupa kata sandi?
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-[#1d2b6f] text-white py-3 rounded-md hover:bg-[#16215a] transition font-semibold"
        >
          Masuk
        </button>

        <p className="text-center text-sm text-gray-600 mt-2">
          Belum Punya Akun?{" "}
          <button
            type="button"
            onClick={() => router.push("/register-form")}
            className="font-semibold text-[#1d2b6f] hover:underline"
          >
            Daftar Disini.
          </button>
        </p>
      </form>
    </>
  );
}
