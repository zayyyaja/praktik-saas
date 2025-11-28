"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { gsap } from "gsap";
import { api } from "@/lib/axios"; // <- perbaiki import

export default function RegisterForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [popup, setPopup] = useState({
    type: "",
    message: "",
  });

  const openPopup = (msg: string, type: "success" | "error") => {
    setPopup({ type, message: msg });
  };

  const closePopup = () => {
    gsap.to("#popupBox", {
      scale: 0.8,
      opacity: 0,
      y: 40,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => setPopup({ type: "", message: "" }),
    });
  };

  useEffect(() => {
    if (popup.type) {
      gsap.fromTo(
        "#popupBox",
        { y: 40, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.7)" }
      );
    }
  }, [popup]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      openPopup("Password tidak sama!", "error");
      return;
    }

    try {
      // BACKEND EXPECTS: email, name, password
      const res = await api.post("/auth/register", {
        name: formData.fullName,   // ← perbaikan paling penting
        email: formData.email,
        password: formData.password,
      });

      openPopup("Berhasil daftar! Silakan login.", "success");

      setTimeout(() => router.push("/"), 1200);
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Terjadi error di server.";

      openPopup(msg, "error");
    }
  };

  return (
    <>
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Nama Lengkap"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f]"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Alamat Email"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f]"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* PASSWORD */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Kata Sandi"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] pr-12"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute inset-y-0 right-3 flex items-center"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            name="confirmPassword"
            placeholder="Konfirmasi Kata Sandi"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] pr-12"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirm((s) => !s)}
            className="absolute inset-y-0 right-3 flex items-center"
          >
            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-[#1d2b6f] text-white py-3 rounded-md hover:bg-[#16215a] transition font-semibold"
        >
          Daftar
        </button>

        <p className="text-center text-sm text-gray-600 mt-2">
          Sudah ada akun?{" "}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="font-semibold text-[#1d2b6f] hover:underline"
          >
            Masuk Disini.
          </button>
        </p>
      </form>

      {/* POPUP */}
      {popup.type && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]">
          <div
            id="popupBox"
            className="bg-white rounded-xl p-6 w-[320px] relative shadow-2xl opacity-0 scale-75"
          >
            <h2
              className={`text-lg font-semibold mb-2 ${
                popup.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {popup.type === "success" ? "Berhasil" : "Gagal"}
            </h2>

            <p className="text-gray-700 mb-4">{popup.message}</p>

            <button
              onClick={closePopup}
              className="w-full bg-[#1d2b6f] text-white py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
