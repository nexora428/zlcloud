"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cloud,
  Cpu,
  Gamepad2,
  Globe2,
  LockKeyhole,
  Menu,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";

const environments = [
  {
    id: "windows",
    name: "Windows",
    subtitle: "Windows Server 2022 & Tiny11",
    protocol: "RDP 120Hz",
    specs: "2–4 vCPU · 7–14 GB RAM",
    description:
      "Desktop Windows untuk remote apps, browsing, otomasi, dan produktivitas.",
    icon: Monitor,
    color: "blue",
    tag: "DESKTOP",
  },
  {
    id: "ubuntu",
    name: "Ubuntu",
    subtitle: "Ubuntu LTS",
    protocol: "SSH / VNC H.264",
    specs: "2–4 vCPU · 7–16 GB RAM",
    description:
      "Lingkungan Linux untuk development, terminal, server, dan pekerjaan teknis.",
    icon: Terminal,
    color: "orange",
    tag: "DEVELOPMENT",
  },
  {
    id: "macos",
    name: "macOS",
    subtitle: "Apple Cloud Environment",
    protocol: "VNC Screen Sharing",
    specs: "Apple Runner · 14 GB RAM",
    description:
      "Lingkungan desktop macOS dengan akses screen sharing untuk ekosistem Apple.",
    icon: Globe2,
    color: "silver",
    tag: "APPLE ECOSYSTEM",
  },
  {
    id: "games",
    name: "Cloud Games",
    subtitle: "Minecraft Java & More",
    protocol: "VNC H.264 Stream",
    specs: "Game environment · Cloud Save",
    description:
      "Jalankan game dari lingkungan cloud tanpa membebani perangkat lokal.",
    icon: Gamepad2,
    color: "purple",
    tag: "ENTERTAINMENT",
  },
];

const questions = [
  {
    q: "Apa itu ZLCLOUD?",
    a: "ZLCLOUD adalah platform workstation cloud yang dirancang untuk menyediakan lingkungan komputer jarak jauh melalui satu dashboard.",
  },
  {
    q: "Apakah saya bisa menggunakan ZLCLOUD dari HP?",
    a: "Website dirancang responsif agar dapat dibuka melalui laptop, tablet, dan smartphone. Kualitas akses workstation nantinya bergantung pada koneksi dan layanan streaming yang tersedia.",
  },
  {
    q: "Bagaimana cara mendapatkan instance?",
    a: "Pengguna nantinya dapat masuk ke akun, memilih lingkungan yang tersedia, menentukan konfigurasi, lalu mengirim permintaan deploy melalui launcher.",
  },
  {
    q: "Apakah layanan cloud sudah tersedia?",
    a: "Website ini masih dalam tahap pengembangan. Status dan ketersediaan mesin cloud akan ditampilkan berdasarkan integrasi server sungguhan, bukan data simulasi.",
  },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        ZLCLOUD PLATFORM <span className="announcement-separator">/</span>
        <span>Cloud infrastructure, reimagined.</span>
      </div>

      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-mark"><Cloud size={21} strokeWidth={2.3} /></span>
          <span>ZL<span className="brand-light">CLOUD</span></span>
          <span className="brand-version">BETA</span>
        </a>

        <nav className={`nav-links ${mobileOpen ? "nav-open" : ""}`}>
          <a href="#environments" onClick={() => setMobileOpen(false)}>Workstations</a>
          <a href="#services" onClick={() => setMobileOpen(false)}>Layanan</a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>Cara kerja</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
        </nav>

        <div className="nav-actions">
          <a className="login-link" href="/login">Masuk</a>
          <a className="button button-small" href="/register">
            Mulai Sekarang <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            YOUR PERSONAL CLOUD WORKSPACE
          </div>

          <h1>
            Komputer cloud pribadi.
            <br />
            <span>Siap bekerja.</span> Tanpa batas.
          </h1>

          <p className="hero-description">
            Windows, Ubuntu, macOS, hingga Cloud Games. Semua lingkungan
            komputasi dalam satu konsol terpadu, dapat diakses dari mana saja.
          </p>

          <div className="hero-buttons">
            <a href="/register" className="button">
              Mulai Sekarang <ArrowUpRight size={17} />
            </a>
            <a href="#environments" className="button button-outline">
              Eksplorasi OS <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-footnote">
            <LockKeyhole size={13} />
            Satu akun. Banyak kemungkinan.
            <span className="footnote-divider" />
            <span>Built for your workflow.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="terminal-window">
            <div className="terminal-top">
              <div className="window-dots">
                <i /><i /><i />
              </div>
              <span>zlcloud / workstation</span>
              <span className="terminal-lock"><LockKeyhole size={12} /> PRIVATE</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-sidebar">
                <div className="side-logo"><Cloud size={17} /></div>
                <div className="side-icon active"><Monitor size={16} /></div>
                <div className="side-icon"><Terminal size={16} /></div>
                <div className="side-icon"><Gamepad2 size={16} /></div>
                <div className="side-icon"><Globe2 size={16} /></div>
              </div>

              <div className="terminal-main">
                <div className="terminal-heading">
                  <div>
                    <span className="mini-label">WORKSPACE OVERVIEW</span>
                    <h3>Your cloud space.</h3>
                  </div>
                  <span className="preview-badge">PREVIEW</span>
                </div>

                <div className="mock-machine">
                  <div className="mock-machine-icon"><Monitor size={25} /></div>
                  <div className="mock-machine-info">
                    <strong>Windows Workstation</strong>
                    <span>Remote desktop environment</span>
                  </div>
                  <span className="mock-status">DEMO</span>
                </div>

                <div className="mock-stats">
                  <div><span>COMPUTE</span><strong>Cloud CPU</strong><small>Configurable</small></div>
                  <div><span>MEMORY</span><strong>Cloud RAM</strong><small>Configurable</small></div>
                </div>

                <div className="mock-console">
                  <div className="console-title"><span /> SYSTEM CONSOLE</div>
                  <p><b>$</b> zlcloud workspace --overview</p>
                  <p className="console-muted">Preparing your cloud environment...</p>
                  <p className="console-green"><Check size={12} /> Interface preview loaded</p>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-chip chip-one"><Zap size={14} /> One unified console</div>
          <div className="floating-chip chip-two"><ShieldCheck size={14} /> Private workspace</div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-bottom-line" />
          <span>01 / 04</span>
        </div>
      </section>

      <section className="environment-section section-wrap" id="environments">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> CLOUD ENVIRONMENTS</div>
            <h2>Satu platform.<br /><span>Berbagai kemungkinan.</span></h2>
          </div>
          <p>
            Pilih lingkungan komputasi yang sesuai dengan kebutuhanmu.
            Semua dirancang untuk dikelola dari satu tempat.
          </p>
        </div>

        <div className="environment-grid">
          {environments.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className={`environment-card ${item.color}`} key={item.id}>
                <div className="card-topline">
                  <span>{item.tag}</span>
                  <span className="card-number">0{index + 1}</span>
                </div>
                <div className="environment-icon"><Icon size={25} strokeWidth={1.7} /></div>
                <h3>{item.name}</h3>
                <p className="environment-subtitle">{item.subtitle}</p>
                <p className="environment-description">{item.description}</p>
                <div className="card-specs">
                  <div><span>PROTOCOL</span><strong>{item.protocol}</strong></div>
                  <div><span>CONFIGURATION</span><strong>{item.specs}</strong></div>
                </div>
                <a href="/login" className="card-link">
                  Masuk untuk Deploy <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
        <div className="section-note">
          <span className="note-dot" />
          Katalog lingkungan ditampilkan sebagai preview. Ketersediaan instance akan mengikuti infrastruktur aktif.
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> THE ECOSYSTEM</div>
              <h2>Lebih dari sekadar<br /><span>komputer virtual.</span></h2>
            </div>
            <p>
              Perangkat kerja dan layanan cloud dalam satu ekosistem
              yang saling terhubung.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card service-primary">
              <div className="service-illustration">
                <div className="service-orbit orbit-a" />
                <div className="service-orbit orbit-b" />
                <div className="service-visual-icon"><Server size={39} /></div>
                <span className="orbit-label">VIRTUAL INSTANCE</span>
              </div>
              <div className="service-content">
                <span className="service-index">SERVICE 01</span>
                <h3>Virtual Instance</h3>
                <p>
                  Komputer cloud dengan lingkungan Windows, Ubuntu, dan
                  macOS yang dikelola melalui launcher terpadu.
                </p>
                <ul>
                  <li><Check size={15} /> Beragam lingkungan sistem operasi</li>
                  <li><Check size={15} /> Akses remote desktop dan terminal</li>
                  <li><Check size={15} /> Pengelolaan instance dari dashboard</li>
                </ul>
                <a href="/login" className="text-link">Jelajahi layanan <ArrowUpRight size={16} /></a>
              </div>
            </article>

            <article className="service-card service-secondary">
              <div className="service-illustration media-illustration">
                <div className="media-window">
                  <div className="media-play"><ArrowRight size={25} /></div>
                  <div className="media-wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                </div>
                <span className="orbit-label">MEDIA ENGINE</span>
              </div>
              <div className="service-content">
                <span className="service-index">SERVICE 02</span>
                <h3>Media Engine</h3>
                <p>
                  Satu tempat untuk memproses tautan media dan mengelola
                  pekerjaan ekstraksi melalui browser.
                </p>
                <ul>
                  <li><Check size={15} /> Workflow berbasis tautan</li>
                  <li><Check size={15} /> Antarmuka sederhana</li>
                  <li><Check size={15} /> Hasil terorganisir dalam satu tempat</li>
                </ul>
                <a href="/login" className="text-link">Jelajahi layanan <ArrowUpRight size={16} /></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="workflow-section section-wrap" id="how-it-works">
        <div className="workflow-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> SIMPLE WORKFLOW</div>
          <h2>Dari login hingga<br /><span>siap terhubung.</span></h2>
          <p>Tidak perlu proses yang rumit. Semua dimulai dari satu konsol.</p>
        </div>

        <div className="steps">
          <article className="step">
            <span className="step-number">01</span>
            <div className="step-icon"><LockKeyhole size={22} /></div>
            <h3>Masuk akun</h3>
            <p>Buat akun ZLCLOUD dan kelola workspace pribadimu.</p>
            <span className="step-connector" />
          </article>
          <article className="step">
            <span className="step-number">02</span>
            <div className="step-icon"><Monitor size={22} /></div>
            <h3>Pilih lingkungan</h3>
            <p>Tentukan Windows, Ubuntu, macOS, atau Cloud Games.</p>
            <span className="step-connector" />
          </article>
          <article className="step">
            <span className="step-number">03</span>
            <div className="step-icon"><Zap size={22} /></div>
            <h3>Deploy & connect</h3>
            <p>Kelola proses deploy dan akses mesin melalui launcher.</p>
          </article>
        </div>
      </section>

      <section className="features-section">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> BUILT FOR CONTROL</div>
              <h2>Infrastruktur yang<br /><span>terorganisir.</span></h2>
            </div>
            <p>
              Dirancang agar pengelolaan berbagai lingkungan cloud
              tetap sederhana, aman, dan transparan.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck /></div>
              <h3>Keamanan akun</h3>
              <p>Autentikasi dan kontrol akses untuk menjaga workspace pengguna.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Network /></div>
              <h3>Multi-environment</h3>
              <p>Berbagai lingkungan komputasi dalam satu dashboard terpadu.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Cpu /></div>
              <h3>Resource visibility</h3>
              <p>Informasi konfigurasi dan status instance yang mudah dipahami.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Zap /></div>
              <h3>Unified launcher</h3>
              <p>Kelola instance dan akses layanan dari satu titik kontrol.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="faq-intro">
          <div className="eyebrow"><span className="eyebrow-line" /> NEED TO KNOW</div>
          <h2>Pertanyaan yang<br /><span>sering diajukan.</span></h2>
          <p>Masih penasaran? Temukan jawaban tentang platform ZLCLOUD.</p>
          <a href="mailto:support@zlcloud.example" className="text-link">Hubungi support <ArrowUpRight size={16} /></a>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.q} open={index === 0}>
              <summary>{item.q}<ChevronDown size={18} /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-glow" />
        <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT WORKSPACE</div>
        <h2>Komputasi cloud.<br /><span>Dalam kendalimu.</span></h2>
        <p>Satu akun untuk memulai perjalanan cloud workspace-mu.</p>
        <a href="/register" className="button">Mulai Sekarang <ArrowUpRight size={17} /></a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a href="#" className="brand">
            <span className="brand-mark"><Cloud size={21} /></span>
            <span>ZL<span className="brand-light">CLOUD</span></span>
          </a>
          <p>One console. Multiple environments.<br />Your cloud workspace, reimagined.</p>
          <div className="footer-links">
            <a href="#environments">Workstations</a>
            <a href="#services">Services</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ZLCLOUD. All rights reserved.</span>
          <span>Independent cloud workspace platform.</span>
        </div>
      </footer>
    </main>
  );
}
