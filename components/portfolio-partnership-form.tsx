"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type FormState = "idle" | "invalid" | "missing-contact";

export function PortfolioPartnershipForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setFormState("invalid");
      return;
    }

    const data = new FormData(form);
    const summary = [
      "Halo Artiq, saya ingin mengajukan proyek melalui Portfolio Partnership.",
      "Program: Portfolio Partnership Artiq",
      `Nama: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Nama bisnis: ${data.get("business")}`,
      `Layanan: ${data.get("service")}`,
      `Estimasi anggaran: ${data.get("budget")}`,
      `Target pengerjaan: ${data.get("timeline")}`,
      `Kebutuhan proyek: ${data.get("description")}`,
      "Persetujuan portofolio: Disetujui, dengan identitas bisnis dapat disamarkan sesuai kesepakatan tertulis.",
    ].join("\n");

    const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285709051919").replace(/[^0-9]/g, "");
    if (!whatsappNumber) {
      setFormState("missing-contact");
      return;
    }

    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`);
  }

  return (
    <form className="partnership-form" onSubmit={handleSubmit}>
      <label className="form-field">Nama lengkap<input name="name" autoComplete="name" required placeholder="Nama Anda" /></label>
      <label className="form-field">Alamat email<input name="email" type="email" autoComplete="email" required placeholder="nama@bisnisanda.com" /></label>
      <label className="form-field">Nama bisnis<input name="business" required placeholder="Nama usaha atau perusahaan Anda" /></label>
      <label className="form-field">
        Layanan yang dibutuhkan
        <select name="service" required defaultValue="">
          <option value="" disabled>Pilih layanan</option>
          <option>Halaman Promosi</option><option>Profil Perusahaan</option>
          <option>Aplikasi Web Kustom</option><option>Dasbor & Panel Admin</option>
          <option>Belum yakin</option>
        </select>
      </label>
      <div className="partnership-form-row">
        <label className="form-field">
          Estimasi anggaran
          <select name="budget" required defaultValue="">
            <option value="" disabled>Pilih kisaran</option>
            <option>Di bawah Rp1 juta</option><option>Rp1–3 juta</option>
            <option>Rp3–7 juta</option><option>Rp7–15 juta</option>
            <option>Di atas Rp15 juta</option><option>Belum ditentukan</option>
          </select>
        </label>
        <label className="form-field">
          Target pengerjaan
          <select name="timeline" required defaultValue="">
            <option value="" disabled>Pilih target</option>
            <option>Secepatnya</option><option>Dalam 2–4 minggu</option>
            <option>Dalam 1–2 bulan</option><option>Fleksibel</option>
          </select>
        </label>
      </div>
      <label className="form-field">Ceritakan kebutuhan proyek<textarea name="description" required rows={4} placeholder="Masalah yang ingin diselesaikan, fitur utama, atau gambaran proyek Anda." /></label>
      <label className="partnership-consent">
        <input type="checkbox" name="portfolioPermission" required />
        <span>Saya bersedia hasil akhir proyek ditampilkan sebagai portofolio Artiq. Identitas bisnis dapat disamarkan sesuai kesepakatan tertulis.</span>
      </label>
      <p className="partnership-form-note">Pengajuan belum menjamin penerimaan atau diskon 70%. Artiq akan meninjau ruang lingkup, jadwal, dan kelayakan proyek sebelum memberikan penawaran.</p>
      <button className="button button-primary" type="submit">Kirim Pengajuan via WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></button>
      {formState === "missing-contact" && <p role="alert" className="form-feedback">Nomor WhatsApp belum dikonfigurasi. Tambahkan NEXT_PUBLIC_WHATSAPP_NUMBER sebelum formulir digunakan.</p>}
      {formState === "invalid" && <p role="alert" className="form-feedback">Silakan lengkapi semua kolom yang wajib diisi.</p>}
    </form>
  );
}
