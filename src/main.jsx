import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, CircleDot, Mail, MapPin, Menu, Phone, ShieldCheck, X, Zap } from 'lucide-react'
import './style.css'

gsap.registerPlugin(ScrollTrigger)

const email = 'fadhlikaardiansyah312@gmail.com'
const phone = '+6281927134718'
const mailHref = `mailto:${email}?subject=Lamaran%20Teknisi%20EV%20Charging`

const skills = [
  ['Penerapan K3 di tempat kerja', 'Bekerja aman di panel bertegangan, area parkir, dan lokasi instalasi.'],
  ['Pengukuran listrik dan elektronik', 'Memeriksa tegangan, arus, dan kondisi sirkuit sebelum dan sesudah pemasangan.'],
  ['Pemasangan alat pengukur dan pembatas', 'Memasang MCB, kWh meter, dan proteksi pada jalur suplai charger.'],
  ['Pemasangan penangkal petir', 'Menjaga unit charger outdoor tetap terlindungi dari sambaran.'],
  ['Rangkaian daya dan kontrol motor', 'Memahami kontaktor, relay, dan logika kontrol di dalam panel.'],
  ['Membaca diagram daya, kontrol, dan wiring', 'Mengikuti gambar kerja instalasi dan dokumentasi pemasangan.'],
  ['Troubleshooting dan perawatan berkala', 'Mencari penyebab gangguan dan menjalankan perawatan rutin unit charger.'],
]

const units = [
  ['C.28LOG20.003.2', 'Menerapkan prinsip-prinsip K3 di tempat kerja'],
  ['C.28LOG12.002.2', 'Mengukur listrik/elektronik'],
  ['D.35.142.00.002.1', 'Pembangunan dan pemasangan komponen dan sirkit alat pengukur dan pembatas untuk instalasi pemanfaatan tenaga listrik'],
  ['D.35.142.03.030.1', 'Pembangunan dan pemasangan rangkaian penangkal/penangkap petir'],
  ['D.35.144.03.031.1', 'Pengoperasian rangkaian instalasi motor listrik dan kontrol motor listrik'],
]

const tags = ['Teliti', 'Disiplin', 'Manajemen waktu', 'Kerja sama tim', 'Cepat beradaptasi', 'Komunikasi jelas dan sopan', 'Microsoft Word, Excel, PowerPoint', 'Bahasa Indonesia (fasih)', 'Bahasa Inggris (menengah)']

function SectionHeading({ index, eyebrow, title, children }) {
  return <div className="section-heading reveal">
    <div className="section-index"><span>{index}</span><i /></div>
    <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children && <p className="section-intro">{children}</p>}</div>
  </div>
}

function App() {
  const app = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSkill, setActiveSkill] = useState(0)
  const [openUnit, setOpenUnit] = useState(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.hero .animate-in', { y: 35, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', delay: 0.15 })
      gsap.from('.hero-photo', { y: 40, opacity: 0, scale: 0.96, duration: 1.15, ease: 'power3.out', delay: 0.28 })
      gsap.utils.toArray('.reveal').forEach(el => {
        gsap.from(el, { y: 38, opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    }, app)
    return () => ctx.revert()
  }, [])

  const nav = [['tentang', 'Tentang'], ['keahlian', 'Keahlian'], ['sertifikasi', 'Sertifikasi'], ['praktik', 'Praktik'], ['kontak', 'Kontak']]
  return <div ref={app}>
    <header className="site-header">
      <a className="brand" href="#atas" aria-label="Fadhlika, kembali ke atas"><span className="brand-mark"><Zap size={16} fill="currentColor" /></span><span>FADHLIKA<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigasi utama">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-contact" href={mailHref}>Mari terhubung <ArrowUpRight size={17} /></a>
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section className="hero" id="atas">
        <div className="hero-grid container">
          <div className="hero-content">
            <div className="hero-kicker animate-in"><span className="pulse-dot" /> PORTOFOLIO TEKNISI KELISTRIKAN <span className="kicker-line" /></div>
            <p className="hero-overline animate-in">HELLO, SAYA</p>
            <h1 className="animate-in">FADHLIKA<br/><span>ARDIANSYAH</span><span className="hero-period">.</span></h1>
            <p className="hero-role animate-in">Calon teknisi <strong>infrastruktur EV charging</strong> dengan dasar kelistrikan industri dan semangat untuk terus bertumbuh.</p>
            <p className="hero-original animate-in">Teknisi kelistrikan pemula yang baru lulus pelatihan kendali motor industri Kemnaker, siap bertumbuh sebagai teknisi instalasi dan perawatan EV charging.</p>
            <div className="hero-actions animate-in"><a className="button button-primary" href={mailHref}>Kirim email <ArrowUpRight size={19} /></a><a className="button button-outline" href={`tel:${phone}`}>Telepon saya <Phone size={17} /></a></div>
            <div className="hero-location animate-in"><MapPin size={15} /> Serang, Banten <span /> Siap ditempatkan</div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src="/images/profile-1.jpg" alt="Fadhlika Ardiansyah mengenakan polo putih" /><div className="photo-overlay" /><div className="photo-corner top-left"/><div className="photo-corner bottom-right"/><div className="photo-label"><span>01 / 02</span><span>PROFILE / 2026</span></div></div>
            <div className="hero-sticker"><Zap size={29} fill="currentColor" /><span>READY TO<br/>POWER UP</span></div>
            <div className="vertical-text">ELECTRICAL · EV INFRASTRUCTURE ·</div>
          </div>
        </div>
        <div className="hero-bottom container"><a href="#tentang" className="scroll-hint">SCROLL UNTUK JELAJAH <ArrowDownRight size={19} /></a><span>PORTFOLIO / 2026</span></div>
      </section>

      <div className="metrics"><div className="container metrics-grid"><div><strong>180<span> JAM</span></strong><p>Pelatihan BBPVP Serang</p></div><div><strong>05<span> UNIT</span></strong><p>Kompetensi dinyatakan lulus</p></div><div><strong>04<span> RANGKAIAN</span></strong><p>Kontrol motor dipraktikkan</p></div><div><strong>01<span> TUJUAN</span></strong><p>Teknisi EV charging</p></div></div></div>

      <section id="tentang" className="section about-section container">
        <SectionHeading index="01" eyebrow="PROFIL SINGKAT" title={<>Mengenal saya<span className="accent">.</span></>} />
        <div className="about-grid">
          <div className="about-photo reveal"><img src="/images/profile-2.jpg" alt="Potret Fadhlika Ardiansyah mengenakan polo gelap" /><span>FA / 2026</span></div>
          <div className="about-copy reveal"><p className="big-copy">Saya percaya pekerjaan teknis yang baik dimulai dari <em>dasar yang kuat, ketelitian,</em> dan kemauan untuk terus belajar.</p><p>Lulusan SMAN 1 Kota Serang (2020–2023) yang menyelesaikan 180 jam pelatihan kelistrikan di BBPVP Serang dan dinyatakan lulus pada 5 unit kompetensi. Pelatihan itu mengajarkan hal yang sama dengan inti pekerjaan instalasi charger: bekerja aman, mengukur, memasang proteksi, dan membaca diagram.</p><div className="bio-details"><div><span>POSISI DITUJU</span><strong>Teknisi infrastruktur EV charging</strong></div><div><span>PENDIDIKAN</span><strong>SMAN 1 Kota Serang, 2020–2023</strong></div><div><span>BAHASA</span><strong>Indonesia (fasih), Inggris (menengah)</strong></div></div></div>
        </div>
      </section>

      <section id="keahlian" className="section skills-section"><div className="container">
        <SectionHeading index="02" eyebrow="DARI KEAHLIAN KE APLIKASI" title={<>Relevan untuk <span className="accent">EV charging.</span></>}>Saya belum punya pengalaman kerja langsung di charger kendaraan listrik. Bagian ini menunjukkan keahlian yang sudah saya latih dan bagaimana keahlian itu dipakai di lapangan.</SectionHeading>
        <div className="skills-layout reveal"><div className="skills-list" aria-label="Keahlian kelistrikan">{skills.map(([name], i) => <button key={name} aria-pressed={activeSkill === i} className={activeSkill === i ? 'skill-item active' : 'skill-item'} onClick={() => setActiveSkill(i)}><span>{String(i + 1).padStart(2, '0')}</span><strong>{name}</strong><ArrowUpRight size={20} /></button>)}</div><div className="skill-detail" role="region" aria-label="Penerapan keahlian di pekerjaan EV charging" aria-live="polite"><div className="detail-top"><span>APLIKASI DI LAPANGAN</span><CircleDot size={22}/></div><div className="detail-icon"><Zap size={54} strokeWidth={1.3}/></div><div key={activeSkill} className="detail-body"><span>KEAHLIAN {String(activeSkill + 1).padStart(2, '0')} / 07</span><h3>{skills[activeSkill][0]}</h3><p>{skills[activeSkill][1]}</p></div><div className="detail-footer">EV INFRASTRUCTURE <ArrowUpRight size={16}/></div></div></div>
      </div></section>

      <section id="sertifikasi" className="section certification-section container">
        <SectionHeading index="03" eyebrow="KOMPETENSI TERVERIFIKASI" title={<>Belajar. Praktik. <span className="accent">Lulus.</span></>} />
        <div className="cert-main reveal"><div className="cert-title"><span className="cert-icon"><ShieldCheck size={36}/></span><div><p className="eyebrow">SERTIFIKASI & PELATIHAN</p><h3>Pemasangan dan Pengoperasian Sistem Kendali Motor Listrik Industri</h3><p>BBPVP Serang, Kementerian Ketenagakerjaan RI</p></div></div><div className="cert-data"><div><span>PERIODE</span><strong>4 November – 1 Desember 2026</strong></div><div><span>DURASI</span><strong>180 jam</strong></div><div><span>STATUS</span><strong><Check size={16}/> Dinyatakan lulus</strong></div><div><span>BIDANG</span><strong>Kejuruan Listrik, Sub Kejuruan Pemanfaatan</strong></div></div><p className="certificate-number">NO. SERTIFIKAT <strong>2.9/20154/LP.00.04/XII/2026</strong></p></div>
        <div className="unit-header reveal"><h3>5 unit kompetensi</h3><span>KLIK UNTUK LIHAT DETAIL</span></div>
        <div className="unit-list reveal">{units.map(([code, label], i) => <div className="unit" key={code}><button type="button" onClick={() => setOpenUnit(openUnit === i ? null : i)} aria-expanded={openUnit === i}><span className="unit-num">{String(i+1).padStart(2,'0')}</span><strong>{label}</strong><ChevronDown className={openUnit === i ? 'rotated' : ''} size={20}/></button>{openUnit === i && <div className="unit-extra">Kode unit kompetensi: <code>{code}</code></div>}</div>)}</div>
      </section>

      <section id="praktik" className="section practice-section"><div className="container"><SectionHeading index="04" eyebrow="PENGALAMAN PRAKTIS" title={<>Dari diagram <span className="accent">ke panel.</span></>} /><div className="practice-grid"><article className="practice-card reveal"><div className="practice-top"><span>01 / RANGKAIAN</span><Zap size={29}/></div><h3>Rangkaian<br/>kontrol motor</h3><p>Praktik sistem kendali motor industri.</p><ul><li>DOL (Direct On Line)</li><li>Forward-reverse</li><li>Star-delta</li><li>Run-jog</li></ul><span className="practice-decoration">01</span></article><article className="practice-card dark reveal"><div className="practice-top"><span>02 / PEMELIHARAAN</span><ShieldCheck size={29}/></div><h3>Panel &<br/>pemeliharaan</h3><p>Dasar penelusuran dan perawatan panel.</p><ul><li>Membaca diagram daya, kontrol, dan wiring panel</li><li>Troubleshooting gangguan rangkaian kontrol dan panel</li><li>Perawatan berkala komponen panel</li></ul><span className="practice-decoration">02</span></article></div></div></section>

      <section className="section experience-section container"><SectionHeading index="05" eyebrow="PENGALAMAN KERJA" title={<>Keterampilan yang <span className="accent">terbawa.</span></>} /><div className="experience-grid reveal"><div className="experience-side"><span>2026</span><p>PT Idola Cahaya Semesta</p></div><div className="experience-body"><span className="eyebrow">PARUH WAKTU</span><h3>Store Associate / Merchandiser</h3><ul><li>Mengecek kualitas dan tanggal kedaluwarsa produk secara rutin dengan metode FEFO/FIFO, melatih ketelitian dan kepatuhan prosedur.</li><li>Menangani keluhan pelanggan dengan tenang dan mencari solusi. Ini berguna saat teknisi bertemu pengguna charger di lapangan.</li><li>Menjaga keamanan dan ketertiban area toko serta bekerja sesuai standar perusahaan.</li></ul></div></div></section>

      <section className="section qualities-section"><div className="container"><SectionHeading index="06" eyebrow="CARA SAYA BEKERJA" title={<>Hal-hal kecil yang <span className="accent">berarti besar.</span></>} /><div className="tags reveal">{tags.map((tag,i)=><span key={tag}><b>{String(i+1).padStart(2,'0')}</b>{tag}</span>)}</div></div></section>

      <section className="section learning-section container"><SectionHeading index="07" eyebrow="LANGKAH BERIKUTNYA" title={<>Terus belajar, <span className="accent">terus maju.</span></>}>Saya tahu charger kendaraan listrik punya hal khusus di luar materi pelatihan. Jika diterima, saya siap mempelajari hal berikut sambil dibimbing teknisi senior.</SectionHeading><div className="learning-list reveal">{['Jenis charger (AC dan DC fast charging), konektor, dan protokol komunikasinya','Standar dan peraturan pemasangan SPKLU yang berlaku di Indonesia','Pemeriksaan pembumian, proteksi arus bocor, dan commissioning unit charger','Pemantauan dan diagnosis gangguan lewat sistem manajemen charger'].map((item,i)=><div key={item}><span>{String(i+1).padStart(2,'0')}</span><p>{item}</p><ArrowUpRight size={20}/></div>)}</div></section>
    </main>

    <footer id="kontak"><div className="container"><div className="footer-top"><div><p className="eyebrow"><span className="pulse-dot"/> TERBUKA UNTUK KESEMPATAN</p><h2>MARI<br/><span>BERBICARA.</span></h2><p>Berdomisili di Serang, Banten. Siap ditempatkan dan mengikuti pelatihan internal perusahaan.</p></div><a href={mailHref} className="footer-arrow" aria-label="Kirim email kepada Fadhlika"><ArrowUpRight size={48}/></a></div><div className="footer-contact"><a href={`mailto:${email}`}><Mail size={20}/>{email}<ArrowUpRight size={17}/></a><a href={`tel:${phone}`}><Phone size={20}/>+62 819-2713-4718<ArrowUpRight size={17}/></a></div><div className="footer-bottom"><a className="brand" href="#atas"><span className="brand-mark"><Zap size={16} fill="currentColor"/></span><span>FADHLIKA<span className="brand-dot">.</span></span></a><span>© 2026 FADHLIKA ARDIANSYAH</span><a href="#atas">KEMBALI KE ATAS ↑</a></div></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
