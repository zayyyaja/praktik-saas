"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import "animate.css";
import { ChevronDown } from "lucide-react";
import {
  getMyRegistration,
  createRegistration,
  autosaveRegistration,
} from "@/lib/registrations";


const PageFormPribadi: React.FC = () => {
  const router = useRouter();

  // =======================
  // 🔵 GLOBAL STATE
  // =======================
  const [loading, setLoading] = useState(true);
  const [canEdit, setCanEdit] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "",
    nisn: "",
    nik: "",
    birthPlace: "",
    birthDate: "",
    province: "",
    city: "",
    district: "",
    village: "",
    addressDetail: "",
    rt: "",
    rw: "",
    postalCode: "",
    schoolOrigin: "",
    graduationYear: "",
    npsn: "",
    childOrder: "",
    parentStatus: "",
    familyStatus: "",
    socialAid: "",
    livingWith: "",
    phone: "",
    socialMedia: "",
    livingWithCustom: "",
  });

  // =======================
  // 🔵 FORM → BACKEND MAP
  // =======================
  const mapToBackendPersonal = (form: any) => ({
    namaLengkap: form.fullName,
    nisn: form.nisn,
    nik: form.nik,
    tempatLahir: form.birthPlace,
    tanggalLahir: form.birthDate,
    province: form.province,
    city: form.city,
    district: form.district,
    village: form.village,
    alamatDetail: form.addressDetail,
    rt: form.rt,
    rw: form.rw,
    kodePos: form.postalCode,
    sekolahAsal: form.schoolOrigin,
    tahunLulus: form.graduationYear,
    npsn: form.npsn,
    anakKe: form.childOrder,
    kondisiOrtu: form.parentStatus,
    statusKeluarga: form.familyStatus,
    bantuanSosial: form.socialAid,
    tinggalDengan:
      form.livingWith === "lainnya"
        ? form.livingWithCustom
        : form.livingWith,
    nomorHp: form.phone,
    sosialMedia: form.socialMedia,
  });

  const numericFields = [
    "nisn",
    "nik",
    "graduationYear",
    "npsn",
    "childOrder",
    "phone",
    "postalCode",
  ];

  // =======================
  // 🔵 LOAD DATA PERTAMA KALI
  // =======================
  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const me = await getMyRegistration();

        if (!me.hasRegistration) {
          const newReg = await createRegistration();
          localStorage.setItem("regId", newReg.id);
          setCanEdit(true);
          setLoading(false);
          return;
        }

        localStorage.setItem("regId", me.id);
        setCanEdit(me.canEdit ?? true);

        if (me.formData?.personal) {
          const p = me.formData.personal;

          setFormData({
            fullName: p.namaLengkap || "",
            nisn: p.nisn || "",
            nik: p.nik || "",
            birthPlace: p.tempatLahir || "",
            birthDate: p.tanggalLahir?.split("T")[0] || "",
            province: p.province || "",
            city: p.city || "",
            district: p.district || "",
            village: p.village || "",
            addressDetail: p.alamatDetail || "",
            rt: p.rt || "",
            rw: p.rw || "",
            postalCode: p.kodePos || "",
            schoolOrigin: p.sekolahAsal || "",
            graduationYear: p.tahunLulus || "",
            npsn: p.npsn || "",
            childOrder: p.anakKe || "",
            parentStatus: p.kondisiOrtu || "",
            familyStatus: p.statusKeluarga || "",
            socialAid: p.bantuanSosial || "",
            livingWith: p.tinggalDengan || "",
            phone: p.nomorHp || "",
            socialMedia: p.sosialMedia || "",
            livingWithCustom: "",
          });
        }
      } catch (err) {
        console.log("Gagal load registration", err);
      }

      setLoading(false);
    }

    load();
  }, []);

  // =======================
  // 🔵 HANDLE INPUT
  // =======================
  const handleChange = (e: any) => {
    if (!canEdit) return;

    const { name, value } = e.target;

    const newValue =
      numericFields.includes(name) ? value.replace(/\D/g, "") : value;

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  // =======================
  // 🔵 VALIDASI
  // =======================
  const validateForm = () => {
    const emptyFields: string[] = [];
    const fieldLabels: Record<string, string> = {
      fullName: "Nama Lengkap",
      nisn: "NISN",
      nik: "NIK",
      birthPlace: "Tempat Lahir",
      birthDate: "Tanggal Lahir",
      province: "Provinsi",
      city: "Kabupaten/Kota",
      district: "Kecamatan",
      village: "Kelurahan/Desa",
      postalCode: "Kode Pos",
      schoolOrigin: "Nama Sekolah",
      graduationYear: "Tahun Lulus",
      npsn: "NPSN Sekolah",
      childOrder: "Anak ke-",
      parentStatus: "Kondisi Orang Tua",
      familyStatus: "Status Keluarga",
      socialAid: "Menerima Bantuan Sosial",
      livingWith: "Tinggal Bersama",
      phone: "Nomor HP / WhatsApp",
      socialMedia: "Media Sosial",
      livingWithCustom: "Tinggal Bersama (Lainnya)",
      addressDetail: "Alamat Rumah (Detail)",
      rt: "RT",
      rw: "RW",
    };

    for (const [key, value] of Object.entries(formData)) {
      if ((value as string).trim() === "") {
        if (key === "livingWithCustom" && formData.livingWith !== "lainnya")
          continue;
        emptyFields.push(fieldLabels[key]);
      }
    }
    return emptyFields;
  };

  // =======================
  // 🔵 SUBMIT FORM
  // =======================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canEdit) return;

    const empty = validateForm();
    if (empty.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Form belum lengkap",
        text: "Masih ada kolom yang wajib diisi.",
      });
      return;
    }

    try {
      const regId = Number(localStorage.getItem("regId"));

      await autosaveRegistration(regId, {
        personal: mapToBackendPersonal(formData),
      });

      Swal.fire({
        icon: "success",
        title: "Tersimpan!",
        text: "Data berhasil disimpan.",
        confirmButtonColor: "#1E3A8A",
      }).then(() => router.push("/page-pendaftaran/page-prestasi"));
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: err.response?.data?.error || "Terjadi kesalahan.",
      });
    }
  };

  // =======================
  // 🔵 INPUT STYLE
  // =======================
  const inputClass =
    "w-full border border-gray-300 rounded-full px-4 py-3 text-sm bg-white " +
    "focus:ring-2 focus:ring-[#1E3A8A] focus:outline-none placeholder:text-gray-500";

    
  const SelectWithIcon = ({ name, value, onChange, options, placeholder, className = "" }: any) => (
    <div className={`relative w-full ${className}`}>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={!canEdit}
        className="appearance-none w-full border border-gray-300 rounded-full px-4 py-3 pr-10 text-sm bg-white focus:ring-2 focus:ring-[#1E3A8A]"
      >
        <option value="">{placeholder}</option>
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        size={20}
      />
    </div>
  );

  // =======================
  // 🔵 LOADING UI
  // =======================
  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <>
      {/* HEADER */}
      <header className="relative h-64 md:h-72 overflow-hidden">
        <img
          src="/bck.png"
          alt="Background Indonesia"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/70 via-[#1E3A8A]/10 to-white"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-[#EAF0FF] text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Formulir Pendaftaran Calon Murid
          </h1>
          <p className="mt-3 text-[#949494] text-base md:text-xl">
            Data Pribadi
          </p>
        </div>
      </header>

        {!canEdit && (
          <p className="bg-yellow-100 text-yellow-800 p-3 rounded-lg mb-4 text-center">
            🔒 Form ini terkunci karena sudah disubmit & belum di-reject oleh admin.
          </p>
        )}

      {/* 🧾 FORM */}
      <div className="w-full max-w-6xl mx-auto bg-gray-50 rounded-2xl p-4 sm:p-6 md:p-10 shadow-md animate__animated animate__fadeIn animate__slow">
        {/* Stepper */}
        <div className="mb-8 text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-[#1E3A8A] mb-4">
            Formulir Pendaftaran Calon Murid
          </h1>
          <div className="flex justify-center items-center flex-wrap gap-4">
            {["1", "2", "3"].map((step, i) => (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full font-semibold ${
                      step === "1"
                        ? "bg-[#1E3A8A] text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {step}
                  </div>
                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      step === "1" ? "text-[#1E3A8A]" : "text-gray-500"
                    }`}
                  >
                    {step === "1"
                      ? "Data Pribadi"
                      : step === "2"
                      ? "Data Prestasi"
                      : "Data Orang Tua / Wali"}
                  </p>
                </div>
                {i < 2 && (
                  <div className="hidden sm:flex flex-1 h-[2px] bg-gray-300 max-w-[60px]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* ✅ DATA PRIBADI */}
          <section className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <h2 className="bg-[#1E3A8A] text-white text-base sm:text-lg font-semibold px-6 py-3">
              Data Pribadi
            </h2>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="fullName"
                placeholder="Nama Lengkap"
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass}
              />

              <input
                name="nisn"
                placeholder="NISN"
                value={formData.nisn}
                onChange={handleChange}
                className={inputClass}
              />

              {/* NIK — Tetap full width di HP & full width di PC */}
              <input
                name="nik"
                placeholder="NIK"
                value={formData.nik}
                onChange={handleChange}
                className={`${inputClass} md:col-span-2`}
              />

              <input
                name="birthPlace"
                placeholder="Tempat Lahir"
                value={formData.birthPlace}
                onChange={handleChange}
                className={inputClass}
              />

              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </section>

          {/* ✅ ALAMAT TINGGAL SEKARANG */}
          <section className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <h2 className="bg-[#1E3A8A] text-white text-base sm:text-lg font-semibold px-6 py-3">
              Alamat Tinggal
            </h2>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Provinsi */}
              <input
                name="province"
                placeholder="Provinsi"
                value={formData.province}
                onChange={handleChange}
                className={inputClass}
              />

              {/* Kabupaten / Kota */}
              <input
                name="city"
                placeholder="Kabupaten / Kota"
                value={formData.city}
                onChange={handleChange}
                className={inputClass}
              />

              {/* Kecamatan */}
              <input
                name="district"
                placeholder="Kecamatan"
                value={formData.district}
                onChange={handleChange}
                className={inputClass}
              />

              {/* Kelurahan / Desa */}
              <input
                name="village"
                placeholder="Kelurahan / Desa"
                value={formData.village}
                onChange={handleChange}
                className={inputClass}
              />

              {/* ✅ Alamat Rumah Detail */}
              <input
                name="addressDetail"
                placeholder="Alamat Rumah (Detail)"
                value={formData.addressDetail}
                onChange={handleChange}
                className={`${inputClass} md:col-span-2`}
              />

              {/* RT */}
              <input
                name="rt"
                placeholder="RT"
                value={formData.rt}
                onChange={handleChange}
                className={inputClass}
              />

              {/* RW */}
              <input
                name="rw"
                placeholder="RW"
                value={formData.rw}
                onChange={handleChange}
                className={inputClass}
              />

              {/* Kode Pos */}
              <input
                name="postalCode"
                placeholder="Kode Pos"
                value={formData.postalCode}
                onChange={handleChange}
                className={`${inputClass} md:col-span-2`}
              />
            </div>
          </section>

          {/* Sekolah Asal */}
          <section className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <h2 className="bg-[#1E3A8A] text-white text-base sm:text-lg font-semibold px-6 py-3">
              Sekolah Asal (SMP/MTS/Sederajat)
            </h2>
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="schoolOrigin"
                placeholder="Nama Sekolah "
                value={formData.schoolOrigin}
                onChange={handleChange}
                className={inputClass}
              />
              <input
                name="graduationYear"
                placeholder="Tahun Lulus"
                value={formData.graduationYear}
                onChange={handleChange}
                className={inputClass}
              />
              <div className="md:col-span-2">
                <input
                  name="npsn"
                  placeholder="NPSN Sekolah"
                  value={formData.npsn}
                  onChange={handleChange}
                  className={inputClass}
                />
                <p className="text-gray-500 text-xs mt-2 ml-2">
                  🔍 Belum tahu NPSN sekolah kamu? Cek di{" "}
                  <a
                    href="https://referensi.data.kemendikdasmen.go.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A8A] font-medium hover:underline"
                  >
                    referensi.data.kemdikbud.go.id
                  </a>
                </p>
                <ul className="text-gray-500 text-xs mt-1 ml-6 list-decimal">
                  <li>Buka link di atas (situs resmi kemendikdasmen).</li>
                  <li>
                    {" "}
                    Pilih menu <strong>“Referensi → Sekolah”</strong>.{" "}
                  </li>
                  <li>
                    {" "}
                    Pilih provinsi, kabupaten/kota, dan jenjang sekolah kamu.{" "}
                  </li>
                  <li>
                    {" "}
                    Klik tombol <strong>“Tampilkan Data”</strong>.
                  </li>
                  <li>Cari nama sekolah kamu, lalu salin kode NPSN-nya.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Informasi Keluarga */}
          <section className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <h2 className="bg-[#1E3A8A] text-white text-base sm:text-lg font-semibold px-6 py-3">
              Informasi Keluarga
            </h2>
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="childOrder"
                placeholder="Anak ke-"
                value={formData.childOrder}
                onChange={handleChange}
                className={inputClass}
              />
              <SelectWithIcon
                name="parentStatus"
                value={formData.parentStatus}
                onChange={handleChange}
                placeholder="Kondisi Orang Tua"
                options={[
                  { value: "lengkap", label: "Lengkap" },
                  { value: "ayah-meninggal", label: "Yatim" },
                  { value: "ibu-meninggal", label: "Piatu" },
                  { value: "yatim-piatu", label: "Yatim Piatu" },
                ]}
              />
              <SelectWithIcon
                name="familyStatus"
                value={formData.familyStatus}
                onChange={handleChange}
                placeholder="Status Keluarga"
                options={[
                  { value: "kandung", label: "Anak Kandung" },
                  { value: "angkat", label: "Anak Angkat" },
                ]}
              />
              <SelectWithIcon
                name="socialAid"
                value={formData.socialAid}
                onChange={handleChange}
                placeholder="Menerima Bantuan Sosial?"
                options={[
                  { value: "ya", label: "Ya" },
                  { value: "tidak", label: "Tidak" },
                ]}
              />
              {formData.livingWith === "lainnya" ? (
                <input
                  name="livingWithCustom"
                  placeholder="Sebutkan siapa kamu tinggal bersama..."
                  value={formData.livingWithCustom}
                  onChange={handleChange}
                  onBlur={() => {
                    // Balik ke dropdown kalau dikosongin
                    if (formData.livingWithCustom.trim() === "") {
                      setFormData((prev) => ({
                        ...prev,
                        livingWith: "",
                      }));
                    }
                  }}
                  className={`${inputClass} md:col-span-2 bg-blue-50 border-blue-300 animate-fadeIn`}
                  autoFocus
                />
              ) : (
                <SelectWithIcon
                  name="livingWith"
                  value={formData.livingWith}
                  onChange={(e: any) => {
                    handleChange(e);
                    if (e.target.value === "lainnya") {
                      // Kosongin input custom saat pilih lainnya
                      setFormData((prev) => ({
                        ...prev,
                        livingWithCustom: "",
                      }));
                    }
                  }}
                  placeholder="Tinggal Bersama"
                  options={[
                    { value: "orangtua", label: "Orang Tua" },
                    { value: "wali", label: "Wali" },
                    { value: "sendiri", label: "Sendiri" },
                    { value: "lainnya", label: "Lainnya" },
                  ]}
                  className="md:col-span-2"
                />
              )}
            </div>
          </section>

          {/* Kontak */}
          <section className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <h2 className="bg-[#1E3A8A] text-white text-base sm:text-lg font-semibold px-6 py-3">
              Kontak & Media Sosial
            </h2>
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="phone"
                placeholder="Nomor HP / WhatsApp"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
              <input
                type="url"
                name="socialMedia"
                placeholder="Masukkan link (instagram) kamu di sini"
                value={formData.socialMedia}
                onChange={handleChange}
                className={inputClass}
                pattern="https?://.+"
                title="Masukkan URL yang valid, misalnya: https://instagram.com/username"
              />
            </div>
          </section>
          {/* ⚠️ Peringatan di atas tombol */}
          <p className="text-gray-500 text-sm text-center mt-6 italic">
            ⚠️ Mohon diisi dengan sebenar-benarnya dan jangan kosongkan kolom.
          </p>
          {/* Tombol */}
          <div className="flex justify-end mt-6">
            <button
              type="submit"
              className="bg-[#1E3A8A] text-white font-medium px-8 py-3 rounded-full hover:bg-[#162d66] transition duration-200"
            >
              Lanjutkan
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default PageFormPribadi;
