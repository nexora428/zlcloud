import Link from "next/link";
import { ArrowLeft, ShieldAlert, ShieldCheck } from "lucide-react";

const policies = [
  ["Sifat layanan", "ZLCLOUD adalah panel pengelolaan cloud workspace. Ketersediaan OS, spesifikasi, durasi sesi, dan metode koneksi bergantung pada infrastruktur yang benar-benar terhubung. Fitur yang belum terintegrasi akan ditandai belum tersedia."],
  ["Akun GitHub", "Jika integrasi GitHub tersedia, gunakan akun khusus yang tidak menyimpan repository penting atau memiliki akses organisasi. Akun khusus bukan jaminan bebas dari pembatasan atau penangguhan."],
  ["Keamanan token", "Jangan membagikan PAT, password, atau recovery code. Token harus dikirim melalui HTTPS, menggunakan izin minimum, tidak ditampilkan kembali, dan tidak ditulis ke log."],
  ["Kuota dan biaya", "Periksa kuota, batas penggunaan, billing, serta kebijakan provider sebelum menjalankan workload. ZLCLOUD tidak menjamin layanan pihak ketiga selalu gratis."],
  ["Penggunaan terlarang", "Dilarang melakukan mining, DDoS, botnet, phishing, malware, spam, serangan tanpa izin, pelanggaran hak cipta, atau aktivitas ilegal."],
  ["Sesi dan data", "Instance sementara dapat dihentikan atau dihapus. Data dapat hilang ketika sesi berakhir. Simpan backup pekerjaan penting di tempat lain."],
  ["Ketentuan provider", "Pengguna wajib mematuhi kebijakan penyedia infrastruktur. Persetujuan di ZLCLOUD tidak mengesampingkan ketentuan provider."],
  ["Tanggung jawab", "Pengguna bertanggung jawab menjaga kredensial, memahami potensi biaya, mematuhi kebijakan provider, dan menyimpan backup."]
];

export default function PolicyPage() {
  return (
    <main className="min-h-screen bg-[#080b0a] px-5 py-12 text-[#edf5ef] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#9aa79e] hover:text-[#8af0a7]">
          <ArrowLeft size={16}/> Kembali ke ZLCLOUD
        </Link>

        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-6">
          <ShieldAlert className="mb-4 text-amber-200" size={26}/>
          <p className="font-mono text-xs tracking-widest text-amber-200">ZLCLOUD · POLICY CENTER</p>
          <h1 className="mt-3 text-3xl font-semibold">Kebijakan Penggunaan</h1>
          <p className="mt-3 text-sm leading-7 text-[#aab7ad]">
            Baca ketentuan berikut sebelum menggunakan layanan cloud.
            Keamanan akun dan transparansi penggunaan menjadi prioritas.
          </p>
        </div>

        <div className="my-6 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.05] p-5">
          <ShieldCheck className="mb-2 text-[#8af0a7]" size={22}/>
          <h2 className="font-semibold">Rekomendasi keamanan</h2>
          <p className="mt-2 text-sm leading-7 text-[#aab7ad]">
            Aktifkan 2FA, gunakan akun khusus untuk integrasi, berikan izin minimum,
            dan cabut token ketika tidak diperlukan. Jangan pernah mengirim token
            melalui chat atau memasukkannya ke repository.
          </p>
        </div>

        <div className="space-y-6">
          {policies.map(([title, body]) => (
            <section key={title} className="border-b border-white/10 pb-5">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-[#9aa79e]">{body}</p>
            </section>
          ))}
        </div>

        <a
          href="https://docs.github.com/en/site-policy/github-terms/github-terms-of-service"
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block text-sm text-[#8af0a7] hover:underline"
        >
          Baca GitHub Terms of Service
        </a>
        <p className="mt-8 text-xs text-[#65736a]">ZLCLOUD Policy · Versi 1.0</p>
      </div>
    </main>
  );
}
