import React, { useState } from 'react';
import {
  Bot,
  Code2,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Zap,
  BarChart3,
  Terminal,
  ShieldCheck,
  ExternalLink,
  Menu,
  X,
  Calculator
} from 'lucide-react';

const SERVICES = [
  {
    id: 'webapp',
    title: 'Fullstack Web & SaaS Engineering',
    desc: 'Arsitektur aplikasi web modern berbasis React & Next.js yang cepat, responsif, dan siap berkembang seiring pertumbuhan pengguna.',
    icon: Code2,
    tag: 'Core Engineering',
    metrics: '99+ Lighthouse Score'
  },
  {
    id: 'ai',
    title: 'AI Workflow & Automation',
    desc: 'Integrasi agen AI, otomatisasi CRM, dan pipeline data menggunakan n8n & API LLM untuk memangkas pekerjaan manual tim.',
    icon: Bot,
    tag: 'AI & Automation',
    metrics: 'Hemat ~18 jam/minggu'
  },
  {
    id: 'uiux',
    title: 'Product Design & Interactive UI',
    desc: 'Perancangan antarmuka sistem desain yang bersih dengan micro-interaction modern untuk meningkatkan konversi produk digital.',
    icon: Layers,
    tag: 'Design System',
    metrics: '+34% Konversi Rata-rata'
  }
];

const CASE_STUDIES = [
  {
    category: 'AI Bot',
    title: 'AutoLead AI — Asisten Kualifikasi Prospek B2B',
    client: 'LogistikNusa Corp',
    summary: 'Otomasi balasan WhatsApp & email masuk menggunakan LLM yang langsung terhubung ke spreadsheet dan penjadwalan meeting.',
    impact: '-72% Waktu Respons Awal',
    stack: ['n8n', 'OpenAI API', 'React', 'Webhook']
  },
  {
    category: 'SaaS Dashboard',
    title: 'MetricPulse — Analitik Inventori Multi-Cabang',
    client: 'RitelKarya Group',
    summary: 'Dashboard pemantauan stok real-time dan prediksi restock otomatis untuk 24 cabang distribusi ritel.',
    impact: '99.9% Akurasi Stok Harian',
    stack: ['React', 'Tailwind CSS', 'REST API', 'Recharts']
  },
  {
    category: 'E-Commerce',
    title: 'VeloStore — Headless Storefront & Checkout Cepat',
    client: 'Kinetik Apparel',
    summary: 'Migrasi toko online ke arsitektur frontend modern dengan waktu muat di bawah 1 detik pada jaringan seluler.',
    impact: '+41% Completion Checkout',
    stack: ['Vite', 'React', 'Tailwind v4', 'Payment Gateway']
  }
];

const PACKAGES = {
  mvp: { name: 'Startup MVP Launch', basePrice: 4500000, weeks: 2, hoursSaved: 10 },
  growth: { name: 'Business Web + AI Automation', basePrice: 8500000, weeks: 4, hoursSaved: 22 },
  enterprise: { name: 'Custom SaaS & Full Integration', basePrice: 15000000, weeks: 6, hoursSaved: 40 }
};

const ADDONS = [
  { id: 'ai_chat', label: 'AI Customer Support Bot', price: 2000000, hours: 8 },
  { id: 'dashboard', label: 'Custom Admin Analytics', price: 2500000, hours: 6 },
  { id: 'crm_sync', label: 'Integrasi CRM / WhatsApp API', price: 1500000, hours: 7 }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedTier, setSelectedTier] = useState('growth');
  const [selectedAddons, setSelectedAddons] = useState(['ai_chat']);
  const [submitted, setSubmitted] = useState(false);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentPkg = PACKAGES[selectedTier];
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const addonsHours = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.hours : 0);
  }, 0);

  const totalCost = currentPkg.basePrice + addonsTotal;
  const totalSavedHours = currentPkg.hoursSaved + addonsHours;

  const filteredCases =
    activeFilter === 'Semua'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeFilter);

  const formatIDR = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(num);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 text-slate-950">
              <Cpu className="h-5 w-5" />
            </span>
            <span className="text-lg">
              NexaFlow<span className="text-cyan-400">.studio</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#layanan" className="transition hover:text-cyan-400">Layanan</a>
            <a href="#studi-kasus" className="transition hover:text-cyan-400">Studi Kasus</a>
            <a href="#estimator" className="transition hover:text-cyan-400">Kalkulator Proyek</a>
          </nav>

          <div className="hidden md:block">
            <a
              href="#estimator"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Hitung Estimasi
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-slate-800 p-2 text-slate-300 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a href="#layanan" onClick={() => setMobileMenuOpen(false)}>Layanan</a>
              <a href="#studi-kasus" onClick={() => setMobileMenuOpen(false)}>Studi Kasus</a>
              <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className="font-semibold text-cyan-400">
                Kalkulator Proyek
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Automation & Modern Web Studio</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Bangun Produk Digital &{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Otomasi Bisnis
              </span>{' '}
              Lebih Cepat.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Kami membantu startup dan perusahaan B2B merancang aplikasi web berkecepatan tinggi serta sistem otomasi AI yang memangkas pekerjaan operasional berulang.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:opacity-95"
              >
                Simulasi Biaya & ROI
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#studi-kasus"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-700 hover:bg-slate-900"
              >
                Lihat Studi Kasus
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold text-white">30+</p>
                <p className="text-xs text-slate-400">Sistem Terdeploy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">99.9%</p>
                <p className="text-xs text-slate-400">Uptime Infrastruktur</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">2–6 Mgg</p>
                <p className="text-xs text-slate-400">Rata-rata Delivery</p>
              </div>
            </div>
          </div>

          {/* Interactive Terminal / Telemetry Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  nexaflow-pipeline.sh
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="rounded-lg bg-slate-950/90 p-3 text-slate-300">
                  <p className="text-cyan-400">$ nexaflow deploy --target=production</p>
                  <p className="mt-1 text-slate-400">✓ Frontend Bundle: 42.8 kB (gzipped)</p>
                  <p className="text-slate-400">✓ AI Webhook Agent: Connected (latency 180ms)</p>
                  <p className="text-emerald-400">✓ Status: Live & Auto-scaling enabled</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Efisiensi Tim</span>
                      <Zap className="h-4 w-4 text-amber-400" />
                    </div>
                    <p className="mt-2 text-lg font-bold text-white">+64%</p>
                    <p className="text-[11px] text-emerald-400">Otomasi tugas berulang</p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Keamanan Data</span>
                      <ShieldCheck className="h-4 w-4 text-cyan-400" />
                    </div>
                    <p className="mt-2 text-lg font-bold text-white">End-to-End</p>
                    <p className="text-[11px] text-slate-400">Enkripsi & audit log</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section id="layanan" className="border-t border-slate-800/80 bg-slate-900/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">Kapabilitas Utama</p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Solusi Engineering yang Fokus pada Dampak Bisnis
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-500/40 hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-slate-400">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-white group-hover:text-cyan-300">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {service.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-slate-800/80 pt-4 text-xs font-medium text-emerald-400">
                    <BarChart3 className="h-4 w-4" />
                    <span>{service.metrics}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Case Studies */}
      <section id="studi-kasus" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">Portofolio Terpilih</p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Studi Kasus & Hasil Nyata</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Semua', 'AI Bot', 'SaaS Dashboard', 'E-Commerce'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    activeFilter === tab
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {filteredCases.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-cyan-400">{item.category}</span>
                    <span className="text-slate-500">{item.client}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.summary}</p>
                </div>

                <div className="mt-6">
                  <div className="mb-4 inline-block rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                    Hasil: {item.impact}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scope & ROI Configurator */}
      <section id="estimator" className="border-t border-slate-800/80 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              <Calculator className="h-4 w-4" />
              <span>Interactive Project Configurator</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Simulasi Ruang Lingkup & Estimasi Investasi
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Pilih paket dasar dan modul tambahan untuk melihat perkiraan biaya serta potensi penghematan jam kerja tim.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <label className="block text-sm font-semibold text-slate-200">1. Pilih Skala Proyek</label>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {Object.entries(PACKAGES).map(([key, pkg]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedTier(key)}
                      className={`rounded-xl border p-4 text-left transition ${
                        selectedTier === key
                          ? 'border-cyan-400 bg-cyan-500/10'
                          : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                      }`}
                    >
                      <p className="text-sm font-bold text-white">{pkg.name}</p>
                      <p className="mt-1 text-xs text-cyan-400">{formatIDR(pkg.basePrice)}</p>
                      <p className="mt-2 text-[11px] text-slate-400">Estimasi {pkg.weeks} minggu</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200">2. Modul Otomasi & Integrasi Tambahan</label>
                <div className="mt-3 space-y-2.5">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                          active
                            ? 'border-emerald-400/70 bg-emerald-500/10'
                            : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className={`h-5 w-5 ${active ? 'text-emerald-400' : 'text-slate-600'}`}
                          />
                          <div>
                            <p className="text-sm font-semibold text-white">{addon.label}</p>
                            <p className="text-xs text-slate-400">+{addon.hours} jam/minggu efisiensi</p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-slate-200">
                          +{formatIDR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white">Ringkasan Konfigurasi</h3>
                <p className="mt-1 text-xs text-slate-400">Paket: {currentPkg.name}</p>

                <div className="mt-6 space-y-3 border-y border-slate-800 py-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Estimasi Pengerjaan</span>
                    <span className="font-semibold text-white">{currentPkg.weeks} Minggu</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Potensi Hemat Waktu</span>
                    <span className="font-semibold text-emerald-400">~{totalSavedHours} Jam / Minggu</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Modul Aktif</span>
                    <span className="font-semibold text-white">{selectedAddons.length} Add-on</span>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs text-slate-400">Perkiraan Total Investasi</p>
                  <p className="mt-1 text-3xl font-extrabold text-cyan-400">{formatIDR(totalCost)}</p>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300">
                    Permintaan proposal simulasi tercatat! Tim NexaFlow akan menghubungi Anda dalam 1×24 jam.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSubmitted(true)}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Kunci Estimasi & Jadwalkan Konsultasi
                    <ExternalLink className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-10 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-semibold text-slate-300">NexaFlow Studio — Demo Proyek SaaS & Tech Agency</p>
          <p className="mt-1">Dibangun dengan React, Vite, dan Tailwind CSS v4 oleh Jeckdev.</p>
        </div>
      </footer>
    </div>
  );
}
