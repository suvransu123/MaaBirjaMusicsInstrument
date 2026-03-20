import { useState, useEffect } from "react";

const SERVICES = [
  {
    id: 1,
    img: "/images/wedding.jpg",
    title: "Wedding DJ Package",
    hindi: "Shaadi Special",
    desc: "Poori raat dance floor pack rahega! LED lights, fog machine, 2 wireless mics & professional DJ setup.",
    features: ["2 Professional DJs", "LED Dance Floor Lights", "Fog Machine", "2 Wireless Mics", "8 Hours Non-Stop"],
    price: "₹25,000",
    tag: "Most Popular",
    tagBg: "#e8a020",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900&q=85",
    title: "DJ Console Setup",
    hindi: "Pro DJ Night",
    desc: "Pioneer CDJ-3000 professional DJ console with high-end mixers and crystal-clear JBL speakers.",
    features: ["Pioneer CDJ-3000", "DJM-900 Mixer", "JBL Speakers", "Laser Light Show", "Sound Engineer"],
    price: "₹18,000",
    tag: "Best Value",
    tagBg: "#1e7fd4",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&q=85",
    title: "Laser Light Show",
    hindi: "Full Party Vibes",
    desc: "8 moving heads, laser lights, LED par lights, smoke machine — poora venue chamak uthega!",
    features: ["8 Moving Head Lights", "Laser Light System", "LED Par Lights", "Smoke Machine", "DMX Controller"],
    price: "₹12,000",
    tag: "Trending",
    tagBg: "#9333ea",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=85",
    title: "Mic & Stage Setup",
    hindi: "Sangeet Night",
    desc: "Full stage setup with microphones, monitors, PA system for live singers and anchors.",
    features: ["4 Wireless Mics", "Stage Monitors", "PA Speaker Setup", "Professional Mixing", "Anchor Support"],
    price: "₹8,000",
    tag: "Event Ready",
    tagBg: "#059669",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=900&q=85",
    title: "Grand Concert Setup",
    hindi: "Live Concert",
    desc: "Line array speakers, subwoofers, full monitor setup for large outdoor events and concerts.",
    features: ["JBL Line Array", "4 Subwoofers", "Stage Monitors", "Full Light Rig", "Tech Team"],
    price: "₹55,000",
    tag: "Grand",
    tagBg: "#dc2626",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1504704911898-68304a7d2807?w=900&q=85",
    title: "Dhol + DJ Combo",
    hindi: "Baraat Special",
    desc: "Traditional dhol players + modern DJ for baraat. Full desi + modern experience for your big day.",
    features: ["3 Dhol Players", "LED DJ Setup", "Baraat Lighting", "Wireless Mics", "5 Hours"],
    price: "₹20,000",
    tag: "Desi Fusion",
    tagBg: "#ea580c",
  },
];

const GALLERY = [
  { img: "/images/wedding.jpg", label: "Wedding Night" },
  { img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=700&q=80", label: "DJ Setup" },
  { img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=700&q=80", label: "Light Show" },
  { img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=700&q=80", label: "Live Concert" },
  { img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&q=80", label: "Stage Setup" },
  { img: "https://images.unsplash.com/photo-1504704911898-68304a7d2807?w=700&q=80", label: "Baraat Dhol" },
  { img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=700&q=80", label: "Sound System" },
  { img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=700&q=80", label: "Party Vibes" },
];

const TESTIMONIALS = [
  {
    name: "Rahul & Priya Sharma",
    event: "Wedding • Hyderabad",
    text: "Maabiraza Musics ne humari shaadi ko unforgettable bana diya! DJ ka selection ekdum zabardast tha. Dance floor pack tha puri raat. Sabne tarif ki!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  },
  {
    name: "Amit Verma",
    event: "Birthday Party • Secunderabad",
    text: "Sound system itna powerful tha ki poora hall goonj raha tha. Setup bilkul time pe hua, service ekdum professional. 10/10 recommend karunga!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  },
  {
    name: "Sunita & Rajesh Gupta",
    event: "Sangeet • Warangal",
    text: "Mic quality aur DJ mix dono lajawaab the. Light show ne venue ka nazara badal diya. Sab guests aaj bhi baat karte hain uski. Bahut shukriya!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  },
];

const STATS = [
  { val: "1200+", label: "Events Done" },
  { val: "8 Yrs", label: "Experience" },
  { val: "4.9★", label: "Google Rating" },
  { val: "50+", label: "Cities Covered" },
];

export default function App() {
  const [modal, setModal] = useState(null);
  const [bookingService, setBookingService] = useState(null);
  const [bookingForm, setBookingForm] = useState({ name: "", phone: "", date: "", city: "", event: "Wedding", msg: "" });
  const [bookingDone, setBookingDone] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [activeNav, setActiveNav] = useState("home");
  const [contactForm, setContactForm] = useState({ name: "", phone: "", msg: "" });
  const [contactDone, setContactDone] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = ["home", "services", "gallery", "about", "contact"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 90 && r.bottom > 90) { setActiveNav(id); break; }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBook = (e) => {
    e.preventDefault();
    setBookingDone(true);
    setTimeout(() => {
      setBookingDone(false);
      setBookingService(null);
      setBookingForm({ name: "", phone: "", date: "", city: "", event: "Wedding", msg: "" });
    }, 3500);
  };

  const handleContact = (e) => {
    e.preventDefault();
    setContactDone(true);
    setContactForm({ name: "", phone: "", msg: "" });
    setTimeout(() => setContactDone(false), 3000);
  };

  const inp = {
    padding: "13px 16px", borderRadius: 10,
    border: "1.5px solid #e8d5a0", fontSize: 15,
    fontFamily: "'Poppins', sans-serif", background: "#fff",
    color: "#1a1a2e", width: "100%", outline: "none",
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: "#ffffff", color: "#1a1a2e", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f5f5f5; }
        ::-webkit-scrollbar-thumb { background: #e8a020; border-radius: 3px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{transform:scale(1);} 50%{transform:scale(1.06);} }
        @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-10px);} }
        .svc-card { transition: all 0.4s cubic-bezier(0.175,0.885,0.32,1.275); }
        .svc-card:hover { transform:translateY(-12px); box-shadow:0 32px 80px rgba(232,160,32,0.18) !important; }
        .svc-card:hover .svc-img { transform:scale(1.07); }
        .book-btn:hover { transform:translateY(-3px); filter:brightness(1.08); box-shadow:0 12px 38px rgba(232,160,32,0.45) !important; }
        .gal-item:hover img { transform:scale(1.08); }
        .gal-item:hover .gal-label { opacity:1 !important; }
        .nav-link:hover { color:#e8a020 !important; }
        .stat-box:hover { transform:translateY(-6px); box-shadow:0 16px 50px rgba(232,160,32,0.14) !important; border-color:#e8a020 !important; }
        .testi:hover { transform:translateY(-6px); box-shadow:0 20px 60px rgba(0,0,0,0.1) !important; }
        input:focus, textarea:focus, select:focus { border-color:#e8a020 !important; box-shadow:0 0 0 3px rgba(232,160,32,0.12); outline:none; }
      `}</style>

      {/* ══════════════════════ NAVBAR ══════════════════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.90)",
        backdropFilter: "blur(20px)",
        borderBottom: scrolled ? "1px solid #f0e8d8" : "1px solid transparent",
        boxShadow: scrolled ? "0 2px 30px rgba(0,0,0,0.07)" : "none",
        transition: "all 0.35s",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
            <div style={{ width: 48, height: 48, background: "linear-gradient(135deg,#e8a020,#c97d10)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: "0 4px 18px rgba(232,160,32,0.4)", animation: "pulse 2.5s ease infinite" }}>🎧</div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 3, color: "#1a1a2e", lineHeight: 1.1 }}>MAABIRAZA MUSICS</div>
              <div style={{ fontSize: 9, color: "#e8a020", letterSpacing: 3.5, fontWeight: 700 }}>DJ • SOUND • LIGHTS • EVENTS</div>
            </div>
          </div>
          {/* Links */}
          <div style={{ display: "flex", gap: 2 }}>
            {["home", "services", "gallery", "about", "contact"].map(s => (
              <button key={s} className="nav-link" onClick={() => go(s)} style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 13,
                padding: "8px 16px", borderRadius: 8,
                color: activeNav === s ? "#e8a020" : "#555",
                textTransform: "uppercase", letterSpacing: 0.8,
                borderBottom: activeNav === s ? "2px solid #e8a020" : "2px solid transparent",
                transition: "all 0.2s",
              }}>{s}</button>
            ))}
          </div>
          {/* Auth */}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => { setAuthTab("login"); setModal("auth"); }} style={{ background: "none", border: "1.5px solid #e8a020", color: "#e8a020", borderRadius: 10, padding: "9px 22px", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13 }}>Login</button>
            <button onClick={() => { setAuthTab("register"); setModal("auth"); }} style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 10, padding: "9px 22px", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, boxShadow: "0 4px 18px rgba(232,160,32,0.35)" }}>Register</button>
          </div>
        </div>
      </nav>

      {/* ══════════════════════ HERO ══════════════════════ */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", overflow: "hidden", background: "#fff" }}>
        {/* Full BG image - big & bold */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(/images/wedding.jpg)", backgroundSize: "cover", backgroundPosition: "center top", filter: "brightness(0.25)" }} />
        {/* White fade left */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.88) 38%, rgba(255,255,255,0.08) 72%, rgba(255,255,255,0) 100%)" }} />
        {/* White fade bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(to bottom, transparent, #ffffff)" }} />

        <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 40px", minHeight: "100vh", display: "flex", alignItems: "center" }}>
          <div style={{ maxWidth: 660, paddingTop: 72, animation: "fadeUp 0.9s ease both" }}>
            {/* Live badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fffbf0", border: "1.5px solid #e8d5a0", borderRadius: 30, padding: "7px 20px", marginBottom: 28 }}>
              <span style={{ width: 8, height: 8, background: "#e8a020", borderRadius: "50%", display: "inline-block", animation: "pulse 1.5s ease infinite" }} />
              <span style={{ color: "#b07010", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Hyderabad's #1 DJ & Sound Service</span>
            </div>

            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 8vw, 100px)", lineHeight: 0.94, letterSpacing: 2, marginBottom: 22, color: "#1a1a2e" }}>
              <span style={{ display: "block" }}>MAABIRAZA</span>
              <span style={{ display: "block", background: "linear-gradient(135deg,#e8a020,#c97d10)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>MUSICS</span>
              <span style={{ display: "block", fontSize: "48%", color: "#555", letterSpacing: 6, marginTop: 4 }}>DJ • SOUND • LIGHTS • EVENTS</span>
            </h1>

            <p style={{ color: "#555", fontSize: 17, lineHeight: 1.9, marginBottom: 36, fontWeight: 400, maxWidth: 540 }}>
              Shaadi, Sangeet, Birthday aur har event ke liye <strong style={{ color: "#1a1a2e" }}>professional DJ setup</strong>, high-power sound system, laser lights aur wireless mics.{" "}
              <strong style={{ color: "#e8a020" }}>1200+ successful events</strong> — aapki khushi, humara kaam!
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 54 }}>
              <button className="book-btn" onClick={() => setBookingService(SERVICES[0])} style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 14, padding: "16px 40px", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 8px 35px rgba(232,160,32,0.42)", transition: "all 0.3s" }}>
                📅 Book Now — Free Consult
              </button>
              <button onClick={() => go("services")} style={{ background: "#fff", color: "#1a1a2e", border: "2px solid #ddd", borderRadius: 14, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 4px 18px rgba(0,0,0,0.07)", transition: "all 0.3s" }}>
                View Packages →
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", flexWrap: "wrap", borderTop: "1px solid #f0e0c0", paddingTop: 30 }}>
              {STATS.map((s, i) => (
                <div key={s.label} style={{ paddingRight: 32, paddingLeft: i > 0 ? 32 : 0, borderLeft: i > 0 ? "1px solid #f0e0c0" : "none" }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 38, color: "#e8a020", lineHeight: 1 }}>{s.val}</div>
                  <div style={{ color: "#999", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, marginTop: 3 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Scroll hint */}
        <div onClick={() => go("services")} style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", cursor: "pointer", opacity: 0.45, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ width: 24, height: 38, border: "2px solid #aaa", borderRadius: 12, display: "flex", justifyContent: "center", paddingTop: 6 }}>
            <div style={{ width: 4, height: 8, background: "#e8a020", borderRadius: 2, animation: "float 1.5s ease infinite" }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════ SERVICES ══════════════════════ */}
      <section id="services" style={{ padding: "100px 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 68 }}>
            <div style={{ color: "#e8a020", fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>What We Offer</div>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(40px,5.5vw,68px)", color: "#1a1a2e", letterSpacing: 1.5, lineHeight: 1 }}>
              OUR <span style={{ color: "#e8a020" }}>PACKAGES</span>
            </h2>
            <p style={{ color: "#888", fontSize: 16, marginTop: 14, maxWidth: 480, margin: "14px auto 0", lineHeight: 1.7 }}>Har event ke liye perfect package — shaadi se leke birthday tak, hum ready hain!</p>
            <div style={{ width: 60, height: 3, background: "linear-gradient(90deg,#e8a020,#c97d10)", borderRadius: 2, margin: "22px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 32 }}>
            {SERVICES.map((svc, i) => (
              <div key={svc.id} className="svc-card" style={{ background: "#fff", borderRadius: 22, overflow: "hidden", border: "1.5px solid #f0ebe0", boxShadow: "0 4px 30px rgba(0,0,0,0.06)", animation: `fadeUp 0.6s ease ${i * 0.08}s both` }}>
                {/* BIG IMAGE */}
                <div style={{ height: 290, overflow: "hidden", position: "relative" }}>
                  <img src={svc.img} alt={svc.title} className="svc-img" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,26,46,0.80) 0%, transparent 52%)" }} />
                  {/* Tag */}
                  <div style={{ position: "absolute", top: 16, left: 16, background: svc.tagBg, color: "#fff", fontSize: 11, fontWeight: 800, padding: "5px 14px", borderRadius: 20, textTransform: "uppercase", letterSpacing: 0.5 }}>{svc.tag}</div>
                  {/* Price */}
                  <div style={{ position: "absolute", bottom: 16, right: 16, background: "rgba(255,255,255,0.97)", borderRadius: 12, padding: "8px 16px", border: `2px solid ${svc.tagBg}` }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: svc.tagBg, lineHeight: 1 }}>{svc.price}</div>
                    <div style={{ color: "#999", fontSize: 10, fontWeight: 600 }}>Starting From</div>
                  </div>
                  {/* Title overlay */}
                  <div style={{ position: "absolute", bottom: 16, left: 16 }}>
                    <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase" }}>{svc.hindi}</div>
                    <div style={{ color: "#fff", fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: 1, lineHeight: 1.1 }}>{svc.title}</div>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding: "24px 26px 28px" }}>
                  <p style={{ color: "#666", fontSize: 14, lineHeight: 1.78, marginBottom: 18 }}>{svc.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 22 }}>
                    {svc.features.map(f => (
                      <span key={f} style={{ fontSize: 12, fontWeight: 600, padding: "5px 13px", borderRadius: 20, background: "#fdf8f0", color: "#b07010", border: "1px solid #f0ddb0" }}>✦ {f}</span>
                    ))}
                  </div>
                  <button className="book-btn" onClick={() => setBookingService(svc)} style={{ width: "100%", background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 4px 22px rgba(232,160,32,0.32)", transition: "all 0.3s" }}>
                    📅 Book This Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ GALLERY ══════════════════════ */}
      <section id="gallery" style={{ padding: "100px 0", background: "#fafaf7" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: "#e8a020", fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Our Work</div>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(40px,5.5vw,68px)", color: "#1a1a2e", letterSpacing: 1.5 }}>
              EVENT <span style={{ color: "#e8a020" }}>GALLERY</span>
            </h2>
            <div style={{ width: 60, height: 3, background: "linear-gradient(90deg,#e8a020,#c97d10)", borderRadius: 2, margin: "20px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: 240, gap: 16 }}>
            {GALLERY.map((g, i) => (
              <div key={i} className="gal-item" style={{ borderRadius: 16, overflow: "hidden", position: "relative", cursor: "pointer", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", gridColumn: i === 0 ? "span 2" : "auto", gridRow: i === 0 ? "span 2" : "auto" }}>
                <img src={g.img} alt={g.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }} />
                <div className="gal-label" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(232,160,32,0.85) 0%, transparent 55%)", opacity: 0, transition: "opacity 0.3s", display: "flex", alignItems: "flex-end", padding: 18 }}>
                  <span style={{ color: "#fff", fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 1 }}>{g.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ ABOUT ══════════════════════ */}
      <section id="about" style={{ padding: "100px 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            {/* Left — big image */}
            <div style={{ position: "relative" }}>
              <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=750&q=85" alt="DJ Setup" style={{ width: "100%", height: 460, objectFit: "cover", borderRadius: 22, display: "block", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} />
              {/* Gold accent */}
              <div style={{ position: "absolute", top: 20, left: -8, width: 6, height: "55%", background: "linear-gradient(#e8a020,#c97d10)", borderRadius: 3 }} />
              {/* Floating stat */}
              <div style={{ position: "absolute", bottom: -28, right: -24, background: "#fff", borderRadius: 18, padding: "20px 26px", boxShadow: "0 12px 50px rgba(0,0,0,0.12)", border: "1.5px solid #f0e8d8" }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, color: "#e8a020", lineHeight: 1 }}>1200+</div>
                <div style={{ color: "#888", fontSize: 13, fontWeight: 600 }}>Events Completed</div>
              </div>
            </div>
            {/* Right — text */}
            <div>
              <div style={{ color: "#e8a020", fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>About Us</div>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(36px,4vw,60px)", color: "#1a1a2e", letterSpacing: 1.5, lineHeight: 1, marginBottom: 22 }}>
                MAABIRAZA MUSICS<br /><span style={{ color: "#e8a020" }}>KI KAHANI</span>
              </h2>
              <p style={{ color: "#666", fontSize: 16, lineHeight: 1.9, marginBottom: 18 }}>
                Maabiraza Musics ki shuruaat ek sapne se hui — ki har shaadi, har event mein music itna acha ho ki log zindagi bhar yaad rakhen.
              </p>
              <p style={{ color: "#666", fontSize: 16, lineHeight: 1.9, marginBottom: 32 }}>
                <strong style={{ color: "#1a1a2e" }}>8 saalon ke experience</strong> aur <strong style={{ color: "#1a1a2e" }}>1200+ events</strong> ke baad aaj hum Hyderabad ke sabse bharosemand DJ aur sound service provider hain. Pioneer, JBL, Shure — sirf best equipment, sirf best service.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 34 }}>
                {["✅ Free Consultation", "✅ On-Time Setup", "✅ 30+ Event Types", "✅ 50+ Cities", "✅ 24/7 Support", "✅ Genuine Equipment"].map(f => (
                  <span key={f} style={{ fontSize: 13, fontWeight: 600, padding: "8px 16px", borderRadius: 25, background: "#fdf8f0", color: "#b07010", border: "1px solid #f0ddb0" }}>{f}</span>
                ))}
              </div>
              <button className="book-btn" onClick={() => setBookingService(SERVICES[0])} style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 12, padding: "15px 36px", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 6px 28px rgba(232,160,32,0.35)", transition: "all 0.3s" }}>
                📞 Call Now & Book
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ TESTIMONIALS ══════════════════════ */}
      <section style={{ padding: "90px 0", background: "#fdf8f0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ color: "#e8a020", fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Happy Customers</div>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(40px,5.5vw,68px)", color: "#1a1a2e", letterSpacing: 1.5 }}>
              WHAT THEY <span style={{ color: "#e8a020" }}>SAY</span>
            </h2>
            <div style={{ width: 60, height: 3, background: "linear-gradient(90deg,#e8a020,#c97d10)", borderRadius: 2, margin: "20px auto 0" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: 28 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testi" style={{ background: "#fff", borderRadius: 20, padding: 30, border: "1.5px solid #f0e8d8", boxShadow: "0 4px 24px rgba(0,0,0,0.05)", transition: "all 0.3s" }}>
                <div style={{ color: "#e8a020", fontSize: 20, marginBottom: 14, letterSpacing: 2 }}>{"★".repeat(t.stars)}</div>
                <p style={{ color: "#555", fontSize: 15, lineHeight: 1.8, marginBottom: 22, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <img src={t.avatar} alt={t.name} style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: "2.5px solid #f0ddb0" }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#e8a020", fontWeight: 600 }}>{t.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ CONTACT ══════════════════════ */}
      <section id="contact" style={{ padding: "100px 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#e8a020", fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</div>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(40px,5.5vw,68px)", color: "#1a1a2e", letterSpacing: 1.5 }}>
              CONTACT <span style={{ color: "#e8a020" }}>US</span>
            </h2>
            <div style={{ width: 60, height: 3, background: "linear-gradient(90deg,#e8a020,#c97d10)", borderRadius: 2, margin: "20px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 64 }}>
            {/* Left */}
            <div>
              <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=700&q=85" alt="Contact" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 18, display: "block", marginBottom: 32, boxShadow: "0 8px 40px rgba(0,0,0,0.10)" }} />
              {[["📍", "Address", "Maabiraza Musics, Hyderabad, Telangana"],
                ["📞", "Phone", "+91 98765 43210"],
                ["📱", "WhatsApp", "+91 98765 43210 (Available 24/7)"],
                ["✉️", "Email", "info@maabirazamusics.com"],
                ["🕐", "Hours", "Monday – Sunday: 9am – 9pm"],
              ].map(([ic, lb, vl]) => (
                <div key={lb} style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
                  <div style={{ width: 44, height: 44, background: "#fdf8f0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, border: "1px solid #f0ddb0", flexShrink: 0 }}>{ic}</div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 1 }}>{lb}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e", marginTop: 3 }}>{vl}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right form */}
            <div style={{ background: "#fdf8f0", borderRadius: 22, padding: 40, border: "1.5px solid #f0e8d8", boxShadow: "0 4px 40px rgba(232,160,32,0.07)" }}>
              <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#1a1a2e", letterSpacing: 1, marginBottom: 6 }}>Send Us a Message</h3>
              <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>Hum 1 ghante ke andar reply karenge!</p>
              <form onSubmit={handleContact} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <input style={inp} type="text" placeholder="Aapka Naam *" required value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                <input style={inp} type="tel" placeholder="Phone Number *" required value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} />
                <textarea style={{ ...inp, height: 120, resize: "none" }} placeholder="Aapka message ya event details..." required value={contactForm.msg} onChange={e => setContactForm({ ...contactForm, msg: e.target.value })} />
                <button type="submit" style={{ background: contactDone ? "#059669" : "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 6px 28px rgba(232,160,32,0.35)", transition: "all 0.3s" }}>
                  {contactDone ? "✅ Message Sent! We'll Call Soon" : "📩 Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ FOOTER ══════════════════════ */}
      <footer style={{ background: "#1a1a2e", padding: "56px 0 28px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <div style={{ width: 46, height: 46, background: "linear-gradient(135deg,#e8a020,#c97d10)", borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🎧</div>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, letterSpacing: 2.5, color: "#fff" }}>MAABIRAZA MUSICS</div>
                  <div style={{ fontSize: 9, color: "#e8a020", letterSpacing: 3, fontWeight: 700 }}>DJ • SOUND • LIGHTS • EVENTS</div>
                </div>
              </div>
              <p style={{ color: "#777", fontSize: 14, lineHeight: 1.8, maxWidth: 320 }}>Hyderabad ki #1 DJ aur sound service. Shaadi, sangeet, birthday — har event mein hum saath hain.</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 17, letterSpacing: 2, color: "#e8a020", marginBottom: 18 }}>QUICK LINKS</div>
              {["home", "services", "gallery", "about", "contact"].map(s => (
                <div key={s} onClick={() => go(s)} style={{ color: "#777", fontSize: 14, marginBottom: 10, cursor: "pointer", textTransform: "capitalize", fontWeight: 500, transition: "color 0.2s" }}>{s.charAt(0).toUpperCase() + s.slice(1)}</div>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 17, letterSpacing: 2, color: "#e8a020", marginBottom: 18 }}>CONTACT</div>
              {["📞 +91 98765 43210", "📱 WhatsApp Available", "✉️ info@maabirazamusics.com", "📍 Hyderabad, Telangana"].map(c => (
                <div key={c} style={{ color: "#777", fontSize: 13, marginBottom: 10, fontWeight: 500 }}>{c}</div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ color: "#555", fontSize: 13 }}>© 2025 Maabiraza Musics. All Rights Reserved.</div>
            <div style={{ color: "#555", fontSize: 13 }}>Made with ❤️ in Hyderabad</div>
          </div>
        </div>
      </footer>

      {/* ══════════════════════ BOOKING MODAL ══════════════════════ */}
      {bookingService && (
        <div onClick={() => setBookingService(null)} style={{ position: "fixed", inset: 0, background: "rgba(26,26,46,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 24, width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 40px 120px rgba(0,0,0,0.28)", animation: "fadeUp 0.35s ease both" }}>
            <div style={{ height: 190, position: "relative", overflow: "hidden", borderRadius: "24px 24px 0 0" }}>
              <img src={bookingService.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,26,46,0.88), transparent)" }} />
              <button onClick={() => setBookingService(null)} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.18)", border: "none", color: "#fff", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontSize: 16, backdropFilter: "blur(10px)" }}>✕</button>
              <div style={{ position: "absolute", bottom: 16, left: 20 }}>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, fontWeight: 700, letterSpacing: 2.5 }}>BOOKING</div>
                <div style={{ color: "#fff", fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: 1 }}>{bookingService.title}</div>
              </div>
              <div style={{ position: "absolute", bottom: 16, right: 20, background: "rgba(255,255,255,0.96)", borderRadius: 10, padding: "6px 14px" }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: bookingService.tagBg, lineHeight: 1 }}>{bookingService.price}</div>
              </div>
            </div>
            <div style={{ padding: "28px 32px 32px" }}>
              {bookingDone ? (
                <div style={{ textAlign: "center", padding: "28px 0" }}>
                  <div style={{ fontSize: 60, marginBottom: 14 }}>🎉</div>
                  <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, color: "#1a1a2e", letterSpacing: 1, marginBottom: 10 }}>BOOKING CONFIRMED!</h3>
                  <p style={{ color: "#666", fontSize: 15 }}>Humari team jald hi aapse contact karegi. Shukriya! 🙏</p>
                </div>
              ) : (
                <form onSubmit={handleBook} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: "#1a1a2e", letterSpacing: 1, marginBottom: 4 }}>APNA EVENT BOOK KAREIN</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <input required placeholder="Aapka Naam *" value={bookingForm.name} onChange={e => setBookingForm({ ...bookingForm, name: e.target.value })} style={inp} />
                    <input required placeholder="Phone Number *" type="tel" value={bookingForm.phone} onChange={e => setBookingForm({ ...bookingForm, phone: e.target.value })} style={inp} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <input required type="date" value={bookingForm.date} onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })} style={inp} />
                    <input required placeholder="City / Venue *" value={bookingForm.city} onChange={e => setBookingForm({ ...bookingForm, city: e.target.value })} style={inp} />
                  </div>
                  <select value={bookingForm.event} onChange={e => setBookingForm({ ...bookingForm, event: e.target.value })} style={{ ...inp }}>
                    {["Wedding", "Sangeet", "Birthday", "Corporate Event", "Baraat", "Reception", "Other"].map(o => <option key={o}>{o}</option>)}
                  </select>
                  <textarea placeholder="Koi aur zaroorat? (Optional)" rows={3} value={bookingForm.msg} onChange={e => setBookingForm({ ...bookingForm, msg: e.target.value })} style={{ ...inp, height: 90, resize: "none" }} />
                  <button type="submit" style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 6px 28px rgba(232,160,32,0.35)", marginTop: 4 }}>
                    ✅ Confirm Booking
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════ AUTH MODAL ══════════════════════ */}
      {modal === "auth" && (
        <div onClick={() => setModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(26,26,46,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 24, width: "100%", maxWidth: 440, boxShadow: "0 40px 120px rgba(0,0,0,0.24)", animation: "fadeUp 0.35s ease both", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", padding: "32px", textAlign: "center", position: "relative" }}>
              <button onClick={() => setModal(null)} style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.18)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 14 }}>✕</button>
              <div style={{ fontSize: 42, marginBottom: 10 }}>🎧</div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", letterSpacing: 2.5, lineHeight: 1 }}>MAABIRAZA MUSICS</div>
              <div style={{ display: "flex", background: "rgba(255,255,255,0.18)", borderRadius: 10, padding: 4, marginTop: 20 }}>
                {["login", "register"].map(tab => (
                  <button key={tab} onClick={() => setAuthTab(tab)} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, textTransform: "capitalize", background: authTab === tab ? "#fff" : "transparent", color: authTab === tab ? "#e8a020" : "rgba(255,255,255,0.85)", transition: "all 0.2s" }}>{tab}</button>
                ))}
              </div>
            </div>
            <div style={{ padding: "28px 32px 32px", display: "flex", flexDirection: "column", gap: 14 }}>
              {authTab === "register" && <input placeholder="Full Name" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} style={inp} />}
              <input type="email" placeholder="Email Address" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} style={inp} />
              {authTab === "register" && <input type="tel" placeholder="Phone Number" value={authForm.phone} onChange={e => setAuthForm({ ...authForm, phone: e.target.value })} style={inp} />}
              <input type="password" placeholder="Password" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} style={inp} />
              <button onClick={() => setModal(null)} style={{ background: "linear-gradient(135deg,#e8a020,#c97d10)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Poppins',sans-serif", boxShadow: "0 6px 28px rgba(232,160,32,0.35)", marginTop: 4 }}>
                {authTab === "login" ? "🔑 Login" : "✅ Create Account"}
              </button>
              <div style={{ textAlign: "center", fontSize: 13, color: "#999" }}>
                {authTab === "login"
                  ? <span>Account nahi hai? <span onClick={() => setAuthTab("register")} style={{ color: "#e8a020", fontWeight: 700, cursor: "pointer" }}>Register karein</span></span>
                  : <span>Pehle se account hai? <span onClick={() => setAuthTab("login")} style={{ color: "#e8a020", fontWeight: 700, cursor: "pointer" }}>Login karein</span></span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}