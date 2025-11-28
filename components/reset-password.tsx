"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import api from "@/lib/axios";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token");
  const id = searchParams.get("id");

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

    const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    const { newPassword, confirmPassword } = formData;

    // 1. Validasi password kosong
    if (!newPassword || !confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: "Silakan isi semua field terlebih dahulu.",
      });
      return;
    }

    // 2. Validasi password tidak sama
    if (newPassword !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Kata sandi dan konfirmasi tidak cocok.",
      });
      return;
    }

    // 3. Pastikan token & id ada
    if (!token || !id) {
      Swal.fire({
        icon: "error",
        title: "Link Tidak Valid",
        text: "Token reset tidak ditemukan atau sudah kadaluarsa.",
      });
      return;
    }

    try {
      // 4. Kirim request ke backend Express
      const res = await api.post("/auth/reset", {
        id,
        token,
        password: newPassword, // backend hanya menerima key "password"
      });

      // 5. Tampilkan sukses & redirect
      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Kata sandi berhasil diubah.",
        showConfirmButton: false,
        timer: 1800,
      }).then(() => {
        router.push("/"); // kembali ke login
      });

    } catch (err: any) {
      if (err.response) {
        Swal.fire({
          icon: "error",
          title: "Gagal!",
          text: err.response.data.message || "Token tidak valid atau sudah kadaluarsa.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Terjadi Kesalahan",
          text: "Gagal menghubungi server. Coba lagi nanti.",
        });
      }
    }
  };


  return (
    <form onSubmit={handleReset} className="space-y-4 w-full max-w-sm">
      <input
        type="password"
        name="newPassword"
        placeholder="Kata Sandi Baru"
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] outline-none"
        value={formData.newPassword}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Konfirmasi Kata Sandi"
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d2b6f] outline-none"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
      />

      <button
        type="submit"
        className="w-full bg-[#1d2b6f] text-white py-3 rounded-md hover:bg-[#16215a] transition font-semibold"
      >
        Ubah Kata Sandi
      </button>

      <button
        type="button"
        onClick={() => router.push("/")}
        className="w-full text-[#1d2b6f] font-semibold hover:underline"
      >
        Kembali ke Login
      </button>
    </form>
  );
}
