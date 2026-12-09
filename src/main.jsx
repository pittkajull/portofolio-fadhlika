import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Check, Copy, Instagram, Linkedin, Mail, MapPin, Menu, Phone, X, Zap } from 'lucide-react'
import './style.css'

gsap.registerPlugin(ScrollTrigger)

const email = 'fadhlikaardiansyah312@gmail.com'
const phone = '+6281927134718'
const instagram = 'https://www.instagram.com/fadliash_/'
const linkedin = 'https://www.linkedin.com/in/fadhlika-ardiansyah-9a88b9326/'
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
const qualities = ['Teliti', 'Disiplin', 'Manajemen waktu', 'Kerja sama tim', 'Cepat beradaptasi', 'Komunikasi jelas dan sopan', 'Microsoft Word, Excel, PowerPoint', 'Bahasa Indonesia (fasih)', 'Bahasa Inggris (menengah)']

function Heading({ note, title, children }) {
  return <div className="section-heading reveal"><span className="hand-note">{note}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>
}

function App() {
  const root = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-intro > *', { opacity: 0, y: 18, duration: .65, stagger: .1, ease: 'power2.out' })
      gsap.from('.portrait-paper', { opacity: 0, y: 28, rotate: 2, duration: .85, delay: .2, ease: 'power2.out' })
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, { opacity: 0, y: 18, duration: .65, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 96%', once: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  const closeMenu = () => setMenuOpen(false)
  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const input = document.createElement('textarea')
        input.value = email
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        const success = document.execCommand('copy')
        input.remove()
        if (!success) throw new Error('Gagal menyalin email')
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return <div ref={root}>
    <header className="site-header"><div className="shell header-inner">
      <a className="wordmark" href="#atas" onClick={closeMenu}>fadhlika<span>✳</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navigasi utama"><a href="#tentang" onClick={closeMenu}>Tentang</a><a href="#keahlian" onClick={closeMenu}>Keahlian</a><a href="#sertifikasi" onClick={closeMenu}>Sertifikasi</a><a href="#praktik" onClick={closeMenu}>Praktik</a><a href="#kontak" onClick={closeMenu}>Kontak</a></nav>
      <a className="header-email" href="#kontak">Kirim email <ArrowUpRight size={17} /></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </div></header>

    <main>
      <section className="hero graph-paper" id="atas"><div className="shell hero-layout">
        <div className="hero-intro"><span className="hand-note hello">halo, kenalan yuk! <span aria-hidden="true">↘</span></span><p className="overline">PORTOFOLIO / TEKNISI KELISTRIKAN</p><h1>Fadhlika<br/><span>Ardiansyah</span><i aria-hidden="true">✳</i></h1><p className="hero-lead">Teknisi kelistrikan pemula yang baru lulus pelatihan kendali motor industri Kemnaker, siap bertumbuh sebagai teknisi instalasi dan perawatan EV charging.</p><div className="hero-actions"><a className="primary-link" href="#kontak">Mari terhubung <ArrowUpRight size={19}/></a><a className="text-link" href="#tentang">Lihat portofolio <ArrowDown size={17}/></a></div><p className="hero-location"><MapPin size={16}/> Serang, Banten <span>·</span> Siap ditempatkan</p></div>
        <div className="hero-collage" aria-label="Foto dan catatan profil Fadhlika"><div className="blue-paper" aria-hidden="true"><span>EV CHARGING</span><Zap size={42} strokeWidth={1.5}/><small>instalasi / perawatan</small></div><figure className="portrait-paper"><img src="/images/profile-1.jpg" alt="Fadhlika Ardiansyah mengenakan polo putih"/><figcaption>Fadhlika Ardiansyah <span>2026</span></figcaption></figure><div className="sticky-note"><span className="tape" aria-hidden="true"/>180 jam<br/><small>pelatihan kelistrikan</small></div><span className="doodle-star" aria-hidden="true">✳</span></div>
      </div><div className="hero-edge shell"><span>catatan seorang calon teknisi EV</span><span>↓ scroll untuk membaca</span></div></section>

      <section id="tentang" className="about section shell"><Heading note="01 / tentang saya" title={<>Mulai dari <em>dasar yang kuat.</em></>} /><div className="about-layout"><div className="about-picture reveal"><span className="photo-tape" aria-hidden="true"/><img src="/images/profile-2.jpg" alt="Fadhlika Ardiansyah mengenakan polo gelap"/><span className="picture-caption">Fadhlika / Serang, Banten</span></div><div className="about-content reveal"><p className="about-main">Lulusan SMAN 1 Kota Serang (2020–2023) yang menyelesaikan <mark>180 jam pelatihan kelistrikan</mark> di BBPVP Serang dan dinyatakan lulus pada 5 unit kompetensi.</p><p>Pelatihan itu mengajarkan hal yang sama dengan inti pekerjaan instalasi charger: bekerja aman, mengukur, memasang proteksi, dan membaca diagram.</p><dl className="facts"><div><dt>Posisi dituju</dt><dd>Teknisi infrastruktur EV charging</dd></div><div><dt>Pendidikan</dt><dd>SMAN 1 Kota Serang, 2020–2023</dd></div><div><dt>Bahasa</dt><dd>Indonesia (fasih), Inggris (menengah)</dd></div></dl></div></div></section>

      <section id="keahlian" className="skills section ruled-paper"><div className="shell"><Heading note="02 / catatan keahlian" title={<>Dari pelatihan <em>ke lapangan.</em></>}>Saya belum punya pengalaman kerja langsung di charger kendaraan listrik. Tabel ini menunjukkan keahlian yang sudah saya latih dan bagaimana keahlian itu dipakai di lapangan.</Heading><div className="skill-sheet reveal"><div className="skill-sheet-head"><span>YANG SUDAH SAYA KUASAI</span><span>DIPAKAI PADA PEKERJAAN CHARGER</span></div>{skills.map(([skill, application], index) => <div className="skill-row" key={skill}><div className="skill-name"><span>{String(index+1).padStart(2,'0')}</span><strong>{skill}</strong></div><p>{application}</p></div>)}</div><p className="hand-note skill-caption">belajar dulu, praktik, lalu terus berkembang ↗</p></div></section>

      <section id="sertifikasi" className="certification section shell"><Heading note="03 / bukti belajar" title={<>Pelatihan &amp; <em>sertifikasi.</em></>} /><div className="certificate reveal"><div className="certificate-top"><div><span className="overline">BBPVP SERANG · KEMENTERIAN KETENAGAKERJAAN RI</span><h3>Pemasangan dan Pengoperasian Sistem Kendali Motor Listrik Industri</h3><p>4 November – 1 Desember 2026 · 180 jam · Dinyatakan lulus · Kejuruan Listrik, Sub Kejuruan Pemanfaatan</p><small>No. sertifikat: 2.9/20154/LP.00.04/XII/2026</small></div><div className="cert-stamp" aria-label="5 unit kompetensi dinyatakan lulus"><Check size={27}/><strong>5 UNIT</strong><span>LULUS</span></div></div><div className="unit-list"><h4>Unit kompetensi yang saya selesaikan</h4>{units.map(([code, label]) => <div className="unit-row" key={code}><code>{code}</code><span>{label}</span></div>)}</div></div></section>

      <section id="praktik" className="practice section graph-paper"><div className="shell"><Heading note="04 / yang sudah dicoba" title={<>Belajar langsung <em>di panel.</em></>} /><div className="practice-layout"><article className="practice-note reveal"><span className="paper-clip" aria-hidden="true"/><span className="overline">PRAKTIK 01</span><h3>Rangkaian kontrol motor</h3><ul><li>DOL (Direct On Line)</li><li>Forward-reverse</li><li>Star-delta</li><li>Run-jog</li></ul></article><article className="practice-note yellow reveal"><span className="overline">PRAKTIK 02</span><h3>Panel dan pemeliharaan</h3><ul><li>Membaca diagram daya, kontrol, dan wiring panel</li><li>Troubleshooting gangguan rangkaian kontrol dan panel</li><li>Perawatan berkala komponen panel</li></ul></article></div></div></section>

      <section className="work section shell"><Heading note="05 / pengalaman kerja" title={<>Ketelitian <em>di luar panel.</em></>} /><div className="work-layout reveal"><div className="work-date"><span>2026</span><small>PT Idola Cahaya Semesta</small></div><div className="work-content"><h3>Store Associate / Merchandiser <span>(paruh waktu)</span></h3><ul><li>Mengecek kualitas dan tanggal kedaluwarsa produk secara rutin dengan metode FEFO/FIFO, melatih ketelitian dan kepatuhan prosedur.</li><li>Menangani keluhan pelanggan dengan tenang dan mencari solusi. Ini berguna saat teknisi bertemu pengguna charger di lapangan.</li><li>Menjaga keamanan dan ketertiban area toko serta bekerja sesuai standar perusahaan.</li></ul></div></div></section>

      <section className="qualities section ruled-paper"><div className="shell"><Heading note="06 / cara saya bekerja" title={<>Hal yang saya <em>bawa.</em></>} /><div className="quality-list reveal">{qualities.map((quality) => <span key={quality}>{quality}</span>)}</div></div></section>

      <section className="learning section shell"><Heading note="07 / langkah berikutnya" title={<>Masih banyak yang <em>ingin dipelajari.</em></>}>Saya tahu charger kendaraan listrik punya hal khusus di luar materi pelatihan. Jika diterima, saya siap mempelajari hal berikut sambil dibimbing teknisi senior.</Heading><ol className="learning-list reveal"><li>Jenis charger (AC dan DC fast charging), konektor, dan protokol komunikasinya</li><li>Standar dan peraturan pemasangan SPKLU yang berlaku di Indonesia</li><li>Pemeriksaan pembumian, proteksi arus bocor, dan commissioning unit charger</li><li>Pemantauan dan diagnosis gangguan lewat sistem manajemen charger</li></ol></section>
    </main>

    <footer id="kontak" className="footer graph-paper"><div className="shell footer-layout"><div><span className="hand-note">terima kasih sudah mampir!</span><h2>Mari <em>berbicara.</em></h2><p>Berdomisili di Serang, Banten. Siap ditempatkan dan mengikuti pelatihan internal perusahaan.</p><a className="primary-link" href="#detail-kontak">Hubungi saya <ArrowUpRight size={19}/></a></div><div className="contact-note" id="detail-kontak"><span className="tape" aria-hidden="true"/><span className="overline">KONTAK</span><button type="button" className="contact-copy" onClick={copyEmail} aria-label={copied ? 'Email berhasil disalin' : `Salin alamat email ${email}`}><Mail size={19}/><span>{email}</span>{copied ? <Check size={17}/> : <Copy size={17}/>}</button><span className="copy-feedback" role="status" aria-live="polite">{copied ? 'Email tersalin — tempel di aplikasi emailmu' : 'Klik alamat email untuk menyalin'}</span><a href={`tel:${phone}`}><Phone size={19}/>+62 819-2713-4718</a><a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19}/>@fadliash_<ArrowUpRight size={16}/></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19}/>Fadhlika Ardiansyah<ArrowUpRight size={16}/></a><span className="contact-location"><MapPin size={19}/>Serang, Banten</span></div></div><div className="footer-bottom shell"><span>© 2026 Fadhlika Ardiansyah</span><a href="#atas">Kembali ke atas ↑</a></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
