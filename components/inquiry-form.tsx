"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type FormState = "idle" | "invalid" | "ready" | "missing-contact";

export function InquiryForm() {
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
      "Halo Artiq, saya ingin konsultasi mengenai proyek website.",
      `Nama: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Nama bisnis: ${data.get("business")}`,
      `Layanan: ${data.get("service")}`,
      `Kebutuhan proyek: ${data.get("description")}`,
    ].join("\n");

    const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285709051919").replace(/[^0-9]/g, "");
    if (!whatsappNumber) {
      setFormState("missing-contact");
      return;
    }

    setFormState("ready");
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
      <label className="form-field">Nama lengkap<input name="name" required placeholder="Nama Anda" /></label>
      <label className="form-field">Alamat email<input name="email" type="email" required placeholder="nama@bisnisanda.com" /></label>
      <label className="form-field">Nama bisnis<input name="business" required placeholder="Nama usaha atau perusahaan Anda" /></label>
      <label className="form-field">Layanan yang dibutuhkan<select name="service" required defaultValue=""><option value="" disabled>Pilih layanan</option><option>Halaman Promosi</option><option>Profil Perusahaan</option><option>Aplikasi Web Kustom</option><option>Dasbor & Panel Admin</option><option>Belum yakin</option></select></label>
      <label className="form-field">Ceritakan kebutuhan proyek<textarea name="description" required rows={4} placeholder="Website atau aplikasi seperti apa yang ingin Anda buat?" /></label>
      <button className="button button-primary" type="submit">Lanjutkan ke WhatsApp <ArrowUpRight size={15} /></button>
      {formState === "ready" && <p role="status" className="form-feedback">WhatsApp terbuka dengan ringkasan konsultasi Anda. Kirim pesan tersebut untuk menyelesaikan permintaan konsultasi.</p>}
      {formState === "missing-contact" && <p role="alert" className="form-feedback">Nomor WhatsApp belum dikonfigurasi. Tambahkan NEXT_PUBLIC_WHATSAPP_NUMBER sebelum formulir konsultasi digunakan.</p>}
      {formState === "invalid" && <p role="alert" className="form-feedback">Silakan lengkapi semua kolom yang wajib diisi.</p>}
    </form>
  );
}
