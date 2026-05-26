import { useState, useEffect } from 'react'

/* ─── Data ─── */
const COURSES = [
  { title: 'HSK 1', level: '01', desc: 'Başlangyç dereje, gündelik sözler we esasy grammatika', chars: '你好' },
  { title: 'HSK 2', level: '02', desc: 'Gepleşik we gündelik sözlemleri ösdürmek', chars: '学习' },
  { title: 'HSK 3', level: '03', desc: 'Orta dereje grammatika we dialoglar', chars: '汉语' },
  { title: 'HSK 4', level: '04', desc: 'Çylşyrymly sözlemler we okap düşünmek', chars: '进步' },
  { title: 'HSK 5', level: '05', desc: 'Ýokary derejeli HSK taýýarlygy', chars: '优秀' },
]

const METHODS = [
  { icon: '⚡', text: 'Interaktiw sapaklar' },
  { icon: '💬', text: 'Gepleşik praktikasy' },
  { icon: '🌏', text: 'Gündelik hytaý dili' },
  { icon: '🃏', text: 'Flashcard usuly' },
  { icon: '📝', text: 'HSK synag taýýarlygy' },
  { icon: '🎙️', text: 'Dogry aýdylyş praktikasy' },
  { icon: '📱', text: 'TikTok stilindäki mini sapaklar' },
  { icon: '📖', text: 'Ýönekeý grammatika düşündirişleri' },
]

const CONTACTS = [
  { platform: 'WeChat',    value: 'berkeliyew_m', icon: '💬' },
  { platform: 'Telefon',   value: '+99363529942', icon: '📞' },
  { platform: 'WhatsApp',  value: '+99363503815', icon: '✉️' },
  { platform: 'Imo',       value: '+99363529942', icon: '📲' },
]

const NAV_LINKS = [
  { href: '#home',    label: 'Baş sahypa' },
  { href: '#about',   label: 'Mugallym' },
  { href: '#courses', label: 'Kurslar' },
  { href: '#methods', label: 'Usullar' },
  { href: '#contact', label: 'Habarlaşmak' },
]

/* ─── Component ─── */
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on nav click
  const handleNavClick = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#0a0a0a', color: '#f5f0e8' }}>

      {/* ══════════ NAVBAR ══════════ */}
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100,
          background: scrolled ? 'rgba(10,10,10,0.97)' : 'transparent',
          borderBottom: scrolled ? '1px solid #1a1a1a' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none' }}>
            <div className="font-ink" style={{ fontSize: 20, color: '#f5f0e8', fontWeight: 900 }}>
              Teacher <span style={{ color: '#e8341a' }}>Kakajan</span>
            </div>
            <div className="font-mono" style={{ fontSize: 9, color: '#555', letterSpacing: 3, marginTop: 2 }}>
              HYTAÝ DİLİ • 汉语
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex" style={{ gap: 28 }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
            aria-label="Menu"
          >
            <div style={{ width: 22, height: 2, background: menuOpen ? '#e8341a' : '#f5f0e8', marginBottom: 5, transition: 'all 0.2s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <div style={{ width: 22, height: 2, background: '#f5f0e8', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
            <div style={{ width: 22, height: 2, background: menuOpen ? '#e8341a' : '#f5f0e8', marginTop: 5, transition: 'all 0.2s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '24px' }}>
            {NAV_LINKS.map(l => (
              <a
                key={l.href} href={l.href}
                onClick={handleNavClick}
                className="nav-link"
                style={{ display: 'block', padding: '12px 0', borderBottom: '1px solid #1a1a1a' }}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section
        id="home"
        style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '100px 24px 80px' }}
      >
        {/* Background Chinese characters */}
        <span className="font-ink" style={{ position: 'absolute', fontSize: 'clamp(200px,35vw,420px)', top: -40, right: -40, color: 'rgba(232,52,26,0.06)', pointerEvents: 'none', userSelect: 'none', lineHeight: 1, fontWeight: 900 }}>中</span>
        <span className="font-ink" style={{ position: 'absolute', fontSize: 'clamp(100px,18vw,220px)', bottom: 60, left: -10, color: 'rgba(232,52,26,0.04)', pointerEvents: 'none', userSelect: 'none', lineHeight: 1, fontWeight: 900 }}>学</span>

        {/* Ink splash glow */}
        <div className="ink-splash" style={{ width: 'min(600px,80vw)', height: 'min(600px,80vw)', top: '50%', left: '60%', transform: 'translate(-50%,-50%)' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <div className="animate-fadeUp">
            <div className="section-num" style={{ marginBottom: 24 }}>— Hytaý dili online sapaklary</div>
          </div>

          <h1
            className="font-ink animate-fadeUp delay-100"
            style={{ fontSize: 'clamp(48px,8vw,110px)', lineHeight: 1.0, letterSpacing: -2, fontWeight: 900 }}
          >
            Hytaý dilini<br />
            <span style={{ color: '#e8341a' }}>aňsat öwreniň <span style={{ fontSize: '0.6em' }}>🇨🇳</span></span>
          </h1>

          <p className="animate-fadeUp delay-250" style={{ marginTop: 28, fontSize: 'clamp(15px,2vw,18px)', color: '#7a7060', lineHeight: 1.8, maxWidth: 520, fontStyle: 'italic' }}>
            HSK 1–5 taýýarlyk · Gepleşik · Grammatika · Gündelik hytaý dili
          </p>

          <div className="animate-fadeUp delay-400" style={{ marginTop: 44, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="#contact" className="btn-primary">Okuwa başla</a>
            <a href="#courses" className="btn-outline">Kurslary gör</a>
          </div>

          {/* Stats row */}
          <div className="animate-fadeUp delay-400" style={{ marginTop: 72, display: 'flex', gap: 'clamp(24px,5vw,56px)', flexWrap: 'wrap' }}>
            {[['HSK 1–5', 'Derejeleri'], ['Online', 'Canly sapaklar'], ['5+', 'Okuw usuly']].map(([num, lbl]) => (
              <div key={num}>
                <div className="font-ink" style={{ fontSize: 'clamp(28px,4vw,40px)', color: '#e8341a', fontWeight: 900 }}>{num}</div>
                <div className="font-mono" style={{ fontSize: 10, color: '#555', letterSpacing: 2, marginTop: 4, textTransform: 'uppercase' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div className="scroll-line" />
          <span className="font-mono" style={{ fontSize: 9, color: '#444', letterSpacing: 3, textTransform: 'uppercase' }}>scroll</span>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" style={{ padding: 'clamp(60px,10vw,120px) 24px', background: '#080808', position: 'relative', overflow: 'hidden' }}>
        <div className="ink-splash" style={{ width: 500, height: 500, top: 0, right: 0 }} />
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(40px,6vw,80px)', alignItems: 'center' }}>

            {/* Image */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(232,52,26,0.12),transparent)', borderRadius: 4, zIndex: 1, pointerEvents: 'none' }} />
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=900&auto=format&fit=crop"
                alt="Teacher Kakajan"
                loading="lazy"
                width={900}
                height={600}
                style={{ width: '100%', borderRadius: 4, display: 'block', filter: 'grayscale(15%) contrast(1.05)' }}
              />
              <div className="font-ink" style={{ position: 'absolute', bottom: -20, right: -10, fontSize: 'clamp(60px,12vw,120px)', color: '#e8341a', opacity: 0.12, zIndex: 2, lineHeight: 1, fontWeight: 900, userSelect: 'none' }}>师</div>
            </div>

            {/* Text */}
            <div>
              <div className="section-num">— 02 Mugallym hakda</div>
              <div className="divider" />
              <h2 className="font-ink" style={{ fontSize: 'clamp(32px,4vw,56px)', lineHeight: 1.1, fontWeight: 900 }}>
                Teacher<br /><span style={{ color: '#e8341a' }}>Kakajan</span>
              </h2>
              <p style={{ marginTop: 20, fontSize: 16, color: '#8a8070', lineHeight: 1.9 }}>
                Salam! Men Teacher Kakajan. Men size hytaý dilini ýönekeý, gyzykly we düşünikli usulda öwredýärin. Online sapaklar arkaly HSK 1–5 synaglaryna taýýarlaýaryn.
              </p>
              <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[['HSK 1–5', 'Synaglara taýýarlyk'], ['Online', 'Canly sapaklar'], ['Interaktiw', 'Okuw usuly'], ['Gündelik', 'Hytaý dili']].map(([t, s]) => (
                  <div key={t} style={{ borderTop: '1px solid #1e1e1e', paddingTop: 16 }}>
                    <div className="font-ink" style={{ fontSize: 22, color: '#e8341a', fontWeight: 700 }}>{t}</div>
                    <div className="font-mono" style={{ fontSize: 10, color: '#555', marginTop: 4, letterSpacing: 1, textTransform: 'uppercase' }}>{s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ COURSES ══════════ */}
      <section id="courses" style={{ padding: 'clamp(60px,10vw,120px) 24px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="section-num">— 03 Kurslar</div>
              <div className="divider" />
              <h2 className="font-ink" style={{ fontSize: 'clamp(32px,4vw,56px)', fontWeight: 900 }}>
                HSK <span style={{ color: '#e8341a' }}>Kurslary</span>
              </h2>
            </div>
            <div className="font-mono" style={{ fontSize: 11, color: '#444', letterSpacing: 2, maxWidth: 280, lineHeight: 2 }}>
              HSK 1-DEN 5-E ÇENLI<br />TAPGYRLAÝYN TAÝÝARLYK
            </div>
          </div>

          {/* Cards grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {COURSES.map((c, i) => (
              <div
                key={i}
                className="course-card"
                style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 4, padding: 'clamp(24px,4vw,40px) 28px', position: 'relative', overflow: 'hidden' }}
              >
                {/* bg char */}
                <div className="font-ink" style={{ position: 'absolute', top: -10, right: 12, fontSize: 80, color: 'rgba(232,52,26,0.07)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none', fontWeight: 900 }}>{c.chars}</div>

                <div className="font-mono" style={{ fontSize: 10, color: '#e8341a', letterSpacing: 3, marginBottom: 14, textTransform: 'uppercase' }}>Level {c.level}</div>
                <h3 className="font-ink" style={{ fontSize: 40, color: '#f5f0e8', marginBottom: 12, fontWeight: 900 }}>{c.title}</h3>
                <p style={{ fontSize: 14, color: '#7a7060', lineHeight: 1.7 }}>{c.desc}</p>
                <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 20, height: 1, background: '#e8341a' }} />
                  <span className="font-mono" style={{ fontSize: 10, color: '#e8341a', letterSpacing: 2, textTransform: 'uppercase' }}>Başla</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ METHODS ══════════ */}
      <section id="methods" style={{ padding: 'clamp(60px,10vw,120px) 24px', background: '#080808' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(40px,6vw,80px)', alignItems: 'start' }}>

            {/* Sticky text (desktop only) */}
            <div style={{ position: 'sticky', top: 120 }}>
              <div className="section-num">— 04 Usullar</div>
              <div className="divider" />
              <h2 className="font-ink" style={{ fontSize: 'clamp(32px,4vw,56px)', lineHeight: 1.1, fontWeight: 900 }}>
                Okuw<br /><span style={{ color: '#e8341a' }}>Usullary</span>
              </h2>
              <p style={{ marginTop: 20, fontSize: 15, color: '#6a6050', lineHeight: 1.9 }}>
                Dürli usullar arkaly hytaý dilini çalt we täsirli öwrenmek üçin döredilen ýörite programma.
              </p>
              <div className="font-ink" style={{ marginTop: 48, fontSize: 100, color: '#e8341a', opacity: 0.13, lineHeight: 1, fontWeight: 900, userSelect: 'none' }}>法</div>
            </div>

            {/* Method list */}
            <div style={{ borderTop: '1px solid #1a1a1a' }}>
              {METHODS.map((m, i) => (
                <div key={i} className="method-item">
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{m.icon}</span>
                  <div>
                    <div className="font-mono" style={{ fontSize: 10, color: '#444', letterSpacing: 2, marginBottom: 4 }}>{String(i + 1).padStart(2, '0')}</div>
                    <div style={{ fontSize: 15, color: '#c0b8a8' }}>{m.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" style={{ padding: 'clamp(60px,10vw,120px) 24px', background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
        <div className="ink-splash" style={{ width: 'min(800px,120vw)', height: 'min(800px,120vw)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div className="section-num">— 05 Habarlaşmak</div>
            <div className="divider" style={{ margin: '20px auto' }} />
            <h2 className="font-ink" style={{ fontSize: 'clamp(36px,6vw,72px)', fontWeight: 900 }}>
              Online <span style={{ color: '#e8341a' }}>Sapaklar</span>
            </h2>
            <p style={{ marginTop: 16, fontSize: 16, color: '#6a6050', fontStyle: 'italic' }}>
              Habarlaşmak üçin aşakdaky kanallaryň birini saýlaň 👇
            </p>
          </div>

          {/* Contact cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {CONTACTS.map((c, i) => (
              <div key={i} className="contact-card">
                <div style={{ fontSize: 32, marginBottom: 14 }}>{c.icon}</div>
                <div className="font-mono" style={{ fontSize: 10, color: '#e8341a', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>{c.platform}</div>
                <div className="font-ink" style={{ fontSize: 18, color: '#f5f0e8', fontWeight: 700, wordBreak: 'break-all' }}>{c.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 64, textAlign: 'center' }}>
            <a href="https://wa.me/99363503815" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Häzir habarlaş
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ background: '#050505', borderTop: '1px solid #111', padding: '36px 24px', textAlign: 'center' }}>
        <div className="font-ink" style={{ fontSize: 22, color: '#e8341a', fontWeight: 900, marginBottom: 8 }}>Teacher Kakajan</div>
        <div className="font-mono" style={{ fontSize: 10, color: '#333', letterSpacing: 3, textTransform: 'uppercase' }}>
          © 2026 · Hytaý dili online sapaklary · 汉语在线课程
        </div>
      </footer>

    </div>
  )
}
