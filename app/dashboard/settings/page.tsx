"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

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

  // 🔥 state untuk modal
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalType, setModalType] = useState("error");

  const openModal = (msg: string, type: "error" | "success" = "error") => {
    setModalMsg(msg);
    setModalType(type);
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const { fullName, email, password, confirmPassword } = formData;

    if (!fullName || !email || !password || !confirmPassword) {
      openModal("Semua field wajib diisi!", "error");
      return;
    }

    if (password !== confirmPassword) {
      openModal("Kata sandi dan konfirmasi tidak cocok!", "error");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const emailExists = existingUsers.some(
      (user: any) => user.email === email.trim()
    );

    if (emailExists) {
      openModal("Email sudah terdaftar!", "error");
      return;
    }

    const newUser = {
      fullName: fullName.trim(),
      email: email.trim(),
      password: password.trim(),
    };

    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    openModal("Pendaftaran berhasil! Silakan login.", "success");
    setTimeout(() => router.push("/"), 1500);
  };

  return (
    <>
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Nama Lengkap"
          className="w-full p-3 border border-gray-300 rounded-md"
          value={formData.fullName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Alamat Email"
          className="w-full p-3 border border-gray-300 rounded-md"
          value={formData.email}
          onChange={handleChange}
        />

        {/* PASSWORD */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Kata Sandi"
            className="w-full p-3 border border-gray-300 rounded-md pr-12"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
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
            className="w-full p-3 border border-gray-300 rounded-md pr-12"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute inset-y-0 right-3 flex items-center"
          >
            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <button className="w-full bg-[#1d2b6f] text-white py-3 rounded-md">
          Daftar
        </button>

        <p className="text-center text-sm text-gray-600 mt-2">
          Sudah ada akun?{" "}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="font-semibold text-[#1d2b6f]"
          >
            Masuk Disini.
          </button>
        </p>
      </form>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-80 shadow-xl animate-[pop_0.25s_ease-out]">
            <p className="text-center font-medium text-gray-800 mb-4">
              {modalMsg}
            </p>

            <button
              onClick={closeModal}
              className={`w-full py-2 rounded-lg text-white font-semibold ${
                modalType === "error" ? "bg-red-600" : "bg-green-600"
              }`}
            >
              OK
            </button>
          </div>

          <style>{`
            @keyframes pop {
              0% { transform: scale(0.8); opacity: 0; }
              100% { transform: scale(1); opacity: 1; }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
