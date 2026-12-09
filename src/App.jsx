import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Check, Copy, Instagram, Linkedin, Mail, MapPin, Menu, Phone, X, Zap } from 'lucide-react';
import SplitText from './component/SplitText';
import { content } from './translations';

gsap.registerPlugin(ScrollTrigger);

const email = 'fadhlikaardiansyah312@gmail.com';
const phone = '+6281927134718';
const instagram = 'https://www.instagram.com/fadliash_/';
const linkedin = 'https://www.linkedin.com/in/fadhlika-ardiansyah-9a88b9326/';
function Heading({ note, title, children }) {
  return <div className="section-heading reveal"><span className="hand-note">{note}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function PracticeCard({ children, yellow = false, pinned, onToggle, hint }) {
  const card = useRef(null)
  const move = event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = card.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    card.current.style.setProperty('--tilt-x', `${(-y * 7).toFixed(2)}deg`)
    card.current.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`)
    card.current.style.setProperty('--pointer-x', `${((x + .5) * 100).toFixed(1)}%`)
    card.current.style.setProperty('--pointer-y', `${((y + .5) * 100).toFixed(1)}%`)
  }
  const reset = () => {
    card.current.style.setProperty('--tilt-x', '0deg')
    card.current.style.setProperty('--tilt-y', '0deg')
  }
  return <div className="practice-card-shell reveal"><article ref={card} className={`practice-note${yellow ? ' yellow' : ''}${pinned ? ' is-pinned' : ''}`} role="button" tabIndex={0} aria-pressed={pinned} aria-label={hint} onPointerMove={move} onPointerLeave={reset} onClick={onToggle} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onToggle() } }}><span className="practice-pin" aria-hidden="true"/><span className="practice-corner" aria-hidden="true"/>{children}<span className="practice-hint">{hint} <ArrowUpRight size={15}/></span></article></div>
}

export default function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [language, setLanguage] = useState('id');
  const [pinnedCard, setPinnedCard] = useState(null);
  const t = content[language];
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang') || window.localStorage.getItem('portfolio-language');
    if (requested === 'en') setLanguage('en');
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.pageDescription);
    window.localStorage.setItem('portfolio-language', language);
  }, [language, t]);
  const selectLanguage = (next) => {
    setLanguage(next);
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');else
    url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
  };
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-intro > *:not(h1)', { opacity: 0, y: 18, duration: .65, stagger: .1, ease: 'power2.out' });
      gsap.from('.portrait-paper', { opacity: 0, y: 28, rotate: 2, duration: .85, delay: .2, ease: 'power2.out' });
      gsap.to('.blue-paper', { y: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.sticky-note', { y: -12, rotate: 2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, { opacity: 0, y: 18, duration: .65, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 96%', once: true } });
      });
      gsap.fromTo('.learning-list', { '--list-progress': '0%' }, { '--list-progress': '100%', ease: 'none', scrollTrigger: { trigger: '.learning-list', start: 'top 80%', end: 'bottom 55%', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const header = document.querySelector('.site-header')
    const links = [...document.querySelectorAll('.nav a')]
    const sections = links.map(link => document.querySelector(link.getAttribute('href')))
    let frame = 0
    const update = () => {
      frame = 0
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight
      header.style.setProperty('--page-progress', `${pageHeight > 0 ? window.scrollY / pageHeight * 100 : 0}%`)
      const position = window.scrollY + window.innerHeight * .4
      let active = -1
      sections.forEach((section, index) => { if (section && section.offsetTop <= position) active = index })
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  const moveHero = event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - .5
    const y = (event.clientY - bounds.top) / bounds.height - .5
    event.currentTarget.style.setProperty('--portrait-x', `${(x * 18).toFixed(1)}px`)
    event.currentTarget.style.setProperty('--portrait-y', `${(y * 14).toFixed(1)}px`)
    event.currentTarget.style.setProperty('--note-x', `${(-x * 24).toFixed(1)}px`)
    event.currentTarget.style.setProperty('--note-y', `${(-y * 20).toFixed(1)}px`)
  }
  const resetHero = event => {
    for (const key of ['--portrait-x', '--portrait-y', '--note-x', '--note-y']) event.currentTarget.style.setProperty(key, '0px')
  }
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement('textarea');
        input.value = email;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const success = document.execCommand('copy');
        input.remove();
        if (!success) throw new Error('Gagal menyalin email');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return <div ref={root}>
    <header className="site-header"><div className="shell header-inner">
      <a className="wordmark" href="#atas" onClick={closeMenu}>fadhlika<span>✳</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label={t.navLabel}><a href="#tentang" onClick={closeMenu}>{t.nav[0]}</a><a href="#keahlian" onClick={closeMenu}>{t.nav[1]}</a><a href="#sertifikasi" onClick={closeMenu}>{t.nav[2]}</a><a href="#praktik" onClick={closeMenu}>{t.nav[3]}</a><a href="#kontak" onClick={closeMenu}>{t.nav[4]}</a></nav>
      <div className="header-actions"><div className="language-switch" role="group" aria-label="Language / Bahasa"><button type="button" lang="id" aria-pressed={language === 'id'} onClick={() => selectLanguage('id')}>ID</button><span aria-hidden="true">/</span><button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => selectLanguage('en')}>EN</button></div><a className="header-email" href="#kontak">{t.emailAction} <ArrowUpRight size={17} /></a>
      </div><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </div></header>

    <main>
      <section className="hero graph-paper" id="atas"><div className="shell hero-layout">
        <div className="hero-intro"><span className="hand-note hello">{t.hello} <span aria-hidden="true">↘</span></span><p className="overline">{t.role}</p><h1><SplitText text="Fadhlika" tag="span" className="hero-first" trigger="load" splitType="chars" textAlign="left" delay={45} duration={0.65} /><br /><span className="surname"><SplitText text="Ardiansyah" tag="span" trigger="load" splitType="chars" textAlign="left" delay={45} duration={0.65} /></span><i aria-hidden="true">✳</i></h1><p className="hero-lead">{t.lead}</p><div className="hero-actions"><a className="primary-link" href="#kontak">{t.connect} <ArrowUpRight size={19} /></a><a className="text-link" href="#tentang">{t.view} <ArrowDown size={17} /></a></div><p className="hero-location"><MapPin size={16} /> Serang, Banten <span>·</span> {t.available}</p></div>
        <div className="hero-collage" aria-label={t.collage} onPointerMove={moveHero} onPointerLeave={resetHero}><div className="blue-paper" aria-hidden="true"><span>EV CHARGING</span><Zap size={42} strokeWidth={1.5} /><small>{t.installation}</small></div><figure className="portrait-paper"><img src="/images/profile-1.jpg" alt={t.photoWhite} /><figcaption>Fadhlika Ardiansyah <span>2026</span></figcaption></figure><div className="sticky-note"><span className="tape" aria-hidden="true" />{t.hours}<br /><small>{t.training}</small></div><span className="doodle-star" aria-hidden="true">✳</span></div>
      </div><div className="hero-edge shell"><span>{t.heroNote}</span><span>{t.scroll}</span></div></section>

      <section id="tentang" className="about section shell"><Heading note={t.aboutNote} title={<>{t.aboutTitle[0]}<em>{t.aboutTitle[1]}</em></>} /><div className="about-layout"><div className="about-picture reveal"><span className="photo-tape" aria-hidden="true" /><img src="/images/profile-2.jpg" alt={t.photoDark} /><span className="picture-caption">Fadhlika / Serang, Banten</span></div><div className="about-content reveal"><p className="about-main">{t.aboutMainBefore}<mark>{t.aboutMainMark}</mark>{t.aboutMainAfter}</p><p>{t.aboutBody}</p><dl className="facts"><div><dt>{t.facts[0][0]}</dt><dd>{t.facts[0][1]}</dd></div><div><dt>{t.facts[1][0]}</dt><dd>{t.facts[1][1]}</dd></div><div><dt>{t.facts[2][0]}</dt><dd>{t.facts[2][1]}</dd></div></dl></div></div></section>

      <section id="keahlian" className="skills section ruled-paper"><div className="shell"><Heading note={t.skillsNote} title={<>{t.skillsTitle[0]}<em>{t.skillsTitle[1]}</em></>}>{t.skillsIntro}</Heading><div className="skill-sheet reveal"><div className="skill-sheet-head"><span>{t.skillsHead[0]}</span><span>{t.skillsHead[1]}</span></div>{t.skills.map(([skill, application], index) => <div className="skill-row" key={skill}><div className="skill-name"><span>{String(index + 1).padStart(2, '0')}</span><strong>{skill}</strong></div><p>{application}</p></div>)}</div><p className="hand-note skill-caption">{t.skillsCaption}</p></div></section>

      <section id="sertifikasi" className="certification section shell"><Heading note={t.certNote} title={<>{t.certTitle[0]}<em>{t.certTitle[1]}</em></>} /><div className="certificate reveal"><div className="certificate-top"><div><span className="overline">{t.certOrg}</span><h3>{t.certName}</h3><p>{t.certDate}</p><small>{t.certNumber}</small></div><div className="cert-stamp" aria-label={t.certAria}><Check size={27} /><strong>5 UNIT</strong><span>{t.passed}</span></div></div><div className="unit-list"><h4>{t.unitTitle}</h4>{t.units.map(([code, label]) => <div className="unit-row" key={code}><code>{code}</code><span>{label}</span></div>)}</div></div></section>

      <section id="praktik" className="practice section graph-paper"><div className="shell"><Heading note={t.practiceNote} title={<>{t.practiceTitle[0]}<em>{t.practiceTitle[1]}</em></>}>{t.practiceIntro}</Heading><div className="practice-layout"><PracticeCard pinned={pinnedCard === 0} onToggle={() => setPinnedCard(pinnedCard === 0 ? null : 0)} hint={pinnedCard === 0 ? t.unpinHint : t.pinHint}><span className="paper-clip" aria-hidden="true"/><span className="overline">{t.practiceLabel} 01</span><h3>{t.circuitTitle}</h3><ul>{t.circuits.map(([title]) => <li key={title}>{title}</li>)}</ul></PracticeCard><PracticeCard yellow pinned={pinnedCard === 1} onToggle={() => setPinnedCard(pinnedCard === 1 ? null : 1)} hint={pinnedCard === 1 ? t.unpinHint : t.pinHint}><span className="overline">{t.practiceLabel} 02</span><h3>{t.panelTitle}</h3><ul>{t.panel.map(([title]) => <li key={title}>{title}</li>)}</ul></PracticeCard></div></div></section>

      <section className="work section shell"><Heading note={t.workNote} title={<>{t.workTitle[0]}<em>{t.workTitle[1]}</em></>} /><div className="work-layout reveal"><div className="work-date"><span>2026</span><small>PT Idola Cahaya Semesta</small></div><div className="work-content"><h3>Store Associate / Merchandiser <span>{t.partTime}</span></h3><ul><li>{t.workPoints[0]}</li><li>{t.workPoints[1]}</li><li>{t.workPoints[2]}</li></ul></div></div></section>

      <section className="qualities section ruled-paper"><div className="shell"><Heading note={t.qualitiesNote} title={<>{t.qualitiesTitle[0]}<em>{t.qualitiesTitle[1]}</em></>} /><div className="quality-list reveal">{t.qualities.map((quality) => <span key={quality}>{quality}</span>)}</div></div></section>

      <section className="learning section shell"><Heading note={t.learnNote} title={<>{t.learnTitle[0]}<em>{t.learnTitle[1]}</em></>}>{t.learnIntro}</Heading><ol className="learning-list reveal"><li>{t.learnList[0]}</li><li>{t.learnList[1]}</li><li>{t.learnList[2]}</li><li>{t.learnList[3]}</li></ol></section>
    </main>

    <footer id="kontak" className="footer graph-paper"><div className="shell footer-layout"><div><span className="hand-note">{t.thanks}</span><h2>{t.footerTitle[0]}<em>{t.footerTitle[1]}</em></h2><p>{t.footerIntro}</p><a className="primary-link" href="#detail-kontak">{t.contact} <ArrowUpRight size={19} /></a></div><div className="contact-note" id="detail-kontak"><span className="tape" aria-hidden="true" /><span className="overline">{t.contactLabel}</span><button type="button" className="contact-copy" onClick={copyEmail} aria-label={copied ? t.copiedAria : `${t.copyAria} ${email}`}><Mail size={19} /><span>{email}</span>{copied ? <Check size={17} /> : <Copy size={17} />}</button><span className="copy-feedback" role="status" aria-live="polite">{copied ? t.copied : t.copyHint}</span><a href={`tel:${phone}`}><Phone size={19} />+62 819-2713-4718</a><a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} />@fadliash_<ArrowUpRight size={16} /></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19} />Fadhlika Ardiansyah<ArrowUpRight size={16} /></a><span className="contact-location"><MapPin size={19} />Serang, Banten</span></div></div><div className="footer-bottom shell"><span>© 2026 Fadhlika Ardiansyah</span><a href="#atas">{t.backTop}</a></div></footer>
  </div>;
}
