"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ShieldAlert, ShieldCheck } from "lucide-react";

export default function CreatePage() {
  const [read, setRead] = useState(false);
  const [account, setAccount] = useState(false);
  const [agree, setAgree] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const ready = read && account && agree;

  return (
    <main className="min-h-screen bg-[#080b0a] px-5 py-12 text-[#edf5ef] sm:px-8">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#9aa79e] hover:text-[#8af0a7]">
          <ArrowLeft size={16}/> Kembali
        </Link>

        <div className="rounded-2xl border border-white/10 bg-[#0e1311] p-6 sm:p-8">
          <ShieldAlert className="mb-4 text-amber-200" size={28}/>
          <p className="font-mono text-xs tracking-widest text-amber-200">PRE-CREATE SAFETY CHECK</p>
          <h1 className="mt-3 text-3xl font-semibold">Sebelum membuat instance</h1>
          <p className="mt-3 text-sm leading-7 text-[#9aa79e]">
            Penggunaan cloud dapat memengaruhi akun, kuota, biaya, dan data.
            Pastikan kamu memahami risikonya.
          </p>

          <div className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/[0.05] p-5">
            <h2 className="font-semibold text-amber-100">Hal yang wajib diketahui</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#aab7ad]">
              <li>Provider dapat membatasi akun yang melanggar ketentuannya.</li>
              <li>Kuota dapat habis dan penggunaan tertentu dapat menimbulkan biaya.</li>
              <li>Instance sementara dapat dihentikan dan datanya dapat hilang.</li>
              <li>Jangan membagikan password, PAT, atau kredensial remote.</li>
              <li>Persetujuan ini bukan izin untuk melewati kebijakan provider.</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.05] p-5">
            <ShieldCheck className="mb-2 text-[#8af0a7]" size={21}/>
            <h2 className="font-semibold">Lindungi akunmu</h2>
            <p className="mt-2 text-sm leading-7 text-[#aab7ad]">
              Gunakan akun khusus tanpa repository penting atau akses organisasi.
              Aktifkan 2FA dan gunakan izin minimum. Akun khusus tetap bisa terkena
              pembatasan jika melanggar aturan provider.
            </p>
          </div>

          <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm leading-6 text-[#c4cec7]">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={read} onChange={e => setRead(e.target.checked)} className="mt-1 size-4 accent-[#8af0a7]"/>
              <span>Saya telah membaca <Link href="/policy" className="text-[#8af0a7] underline">Kebijakan Penggunaan</Link>.</span>
            </label>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={account} onChange={e => setAccount(e.target.checked)} className="mt-1 size-4 accent-[#8af0a7]"/>
              <span>Saya memahami rekomendasi menggunakan akun khusus dan melindungi kredensial.</span>
            </label>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="mt-1 size-4 accent-[#8af0a7]"/>
              <span>Saya memahami risiko kuota, biaya, kehilangan data, dan kewajiban mematuhi aturan provider.</span>
            </label>
          </div>

          <button
            disabled={!ready}
            onClick={() => setConfirmed(true)}
            className="mt-7 w-full rounded-lg bg-[#8af0a7] px-5 py-3 text-sm font-semibold text-[#07100a] transition hover:bg-[#a5f6ba] disabled:cursor-not-allowed disabled:opacity-30"
          >
            Saya memahami dan menyetujui
          </button>

          {confirmed && (
            <p role="status" className="mt-4 rounded-lg border border-emerald-300/20 bg-emerald-300/[0.05] p-4 text-sm leading-6 text-[#aab7ad]">
              Konfirmasi berhasil. Namun, provisioning instance belum tersedia.
              ZLCLOUD tidak akan membuat mesin sampai integrasi provider yang
              sesuai kebijakan selesai dikembangkan.
            </p>
          )}

          <p className="mt-4 text-center text-xs text-[#65736a]">
            Konfirmasi ini belum disimpan ke database. Pencatatan persetujuan
            akan dibuat setelah autentikasi dan backend tersedia.
          </p>
        </div>
      </div>
    </main>
  );
}
