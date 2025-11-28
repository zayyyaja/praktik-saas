"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle, Clock, AlertTriangle } from "lucide-react";

// IMPORT WAJIB – sesuaikan path
import NotifBox from "./NotifBox";

export default function PagePengumuman() {
  const [status, setStatus] = useState<"none" | "pending" | "accepted">("none");

  // Cek status dari localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setStatus(parsed.status || "pending");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* === Header === */}
      <section className="w-full bg-white border-b px-8 py-3 flex justify-between items-center">
        <p className="text-sm text-gray-700 font-medium">
          <b>Home / Pengumuman</b>
        </p>
      </section>

      {/* === Conditional Banner === */}
      {status === "accepted" ? (
        // ===================== LULUS =====================
        <section className="w-full relative mt-10 px-4 md:px-8 animate-fade-in">
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/lulus-banner.png"
              alt="Banner Lulus"
              className="w-full h-56 md:h-80 object-cover rounded-2xl"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <CheckCircle className="w-14 h-14 text-green-400 mb-4" />
              <h1 className="text-white text-2xl md:text-4xl font-extrabold">
                Selamat Anda Lulus!
              </h1>
              <p className="text-white text-sm md:text-lg opacity-90 mt-2">
                Anda telah berhasil lulus ujian dengan hasil memuaskan.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <h2 className="text-lg md:text-2xl font-bold text-[#1E3A8A]">
              Silakan Lanjut ke Tahap Daftar Ulang
            </h2>
            <button
              onClick={() => alert("Menuju ke halaman daftar ulang")}
              className="mt-4 inline-flex items-center gap-2 bg-[#1E3A8A] text-white px-8 py-3 rounded-full font-medium hover:bg-[#162d66] transition"
            >
              Daftar Ulang →
            </button>
          </div>
        </section>

      ) : status === "pending" ? (
        // ===================== PENDING =====================
        <section className="w-full mt-10 px-6 sm:px-10 flex flex-col items-center text-center">
          <Clock className="w-16 h-16 text-yellow-500 mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] mb-2">
            Berkas Kamu Sedang Diverifikasi
          </h1>
          <p className="text-gray-700 max-w-xl text-sm sm:text-base leading-relaxed">
            Terima kasih telah mengirimkan formulir pendaftaran ke{" "}
            <b>SMK TI BAZMA</b>. Tim kami sedang memeriksa kelengkapan berkas
            kamu. Mohon menunggu 1–2 hari kerja.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="bg-yellow-50 border border-yellow-200 px-6 py-4 rounded-lg shadow-sm">
              <p className="text-yellow-700 text-sm sm:text-base">
                ⏳ Status Saat Ini: <b>Menunggu Verifikasi Panitia</b>
              </p>
            </div>
          </div>
        </section>

      ) : (
        // ===================== BELUM DAFTAR =====================
        <section className="w-full mt-16 px-6 sm:px-10 flex flex-col items-center text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] mb-3">
            Belum Ada Pengumuman
          </h1>
          <p className="text-gray-700 text-sm sm:text-base max-w-xl">
            Kamu belum mengirimkan formulir pendaftaran.  
            Silakan melakukan pendaftaran terlebih dahulu untuk mendapatkan informasi.
          </p>
          <button
            onClick={() => (window.location.href = "/page-pendaftaran")}
            className="mt-6 bg-[#1E3A8A] text-white px-6 py-2 rounded-full hover:bg-[#162d66] transition"
          >
            Isi Formulir Sekarang →
          </button>
        </section>
      )}

      {/* === NOTIF BOX (MUNCUL KALAU SUDAH DAFTAR) === */}
      {status !== "none" && <NotifBox />}

      {/* === FOOTER CTA === */}
      <section className="mt-16 px-8">
        <div className="border-b border-gray-300 mb-6"></div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold">Informasi Lebih Lanjut</h3>
            <p className="text-sm text-gray-600">
              Hubungi kami untuk informasi lebih lanjut.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button
              onClick={() => alert("Menuju ke kontak")}
              className="inline-flex items-center gap-2 border border-[#1E3A8A] text-[#1E3A8A] px-5 py-2 rounded-full font-medium hover:bg-[#1E3A8A] hover:text-white transition"
            >
              Kontak
            </button>

            <button
              onClick={() =>
                window.open("https://wa.me/6285591575527", "_blank")
              }
              className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2 rounded-full font-medium hover:bg-[#1DA851] transition"
            >
              WhatsApp
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
