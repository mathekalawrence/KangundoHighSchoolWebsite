import { useState, useEffect, useRef } from "react";

// ─── Color tokens ───────────────────────────────────────────────────────────
const C = {
  forest: "#0d4a2e",
  forestDark: "#08321f",
  forestLight: "#145c39",
  gold: "#c8a84b",
  goldLight: "#e2c97e",
  goldDark: "#a0832e",
  white: "#ffffff",
  offWhite: "#f7f9f7",
  lightGreen: "#e8f3ec",
  midGreen: "#2d7a4f",
  textDark: "#0a1f14",
  textMid: "#2e5240",
  textLight: "#5a7a68",
  border: "#d4e5da",
};

// ─── Global Styles ───────────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Source+Sans+3:wght@300;400;500;600;700&family=Cinzel:wght@400;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Source Sans 3', sans-serif;
    background: ${C.offWhite};
    color: ${C.textDark};
    overflow-x: hidden;
  }

  a { text-decoration: none; color: inherit; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${C.lightGreen}; }
  ::-webkit-scrollbar-thumb { background: ${C.forest}; border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.04); }
  }
  @keyframes slideRight {
    from { transform: translateX(-60px); opacity: 0; }
    to   { transform: translateX(0);     opacity: 1; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes borderGlow {
    0%, 100% { border-color: ${C.gold}; }
    50%       { border-color: ${C.goldLight}; }
  }

  .animate-fade-up  { animation: fadeUp  0.7s ease forwards; }
  .animate-fade-in  { animation: fadeIn  0.5s ease forwards; }
  .animate-slide-r  { animation: slideRight 0.7s ease forwards; }

  .nav-link {
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 600;
    font-size: 0.88rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${C.white};
    padding: 6px 0;
    position: relative;
    transition: color 0.3s;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px; left: 0;
    width: 0; height: 2px;
    background: ${C.gold};
    transition: width 0.3s;
  }
  .nav-link:hover { color: ${C.goldLight}; }
  .nav-link:hover::after { width: 100%; }

  .card-hover {
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .card-hover:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.13);
  }

  .gold-btn {
    background: linear-gradient(135deg, ${C.gold}, ${C.goldDark});
    color: ${C.forestDark};
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    border: none;
    cursor: pointer;
    padding: 13px 32px;
    border-radius: 4px;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .gold-btn:hover {
    background: linear-gradient(135deg, ${C.goldLight}, ${C.gold});
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(200,168,75,0.35);
  }

  .outline-btn {
    background: transparent;
    color: ${C.white};
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    border: 2px solid ${C.white};
    cursor: pointer;
    padding: 12px 30px;
    border-radius: 4px;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .outline-btn:hover {
    background: ${C.white};
    color: ${C.forest};
  }

  .section-label {
    font-family: 'Cinzel', serif;
    font-size: 0.78rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: ${C.gold};
    display: block;
    margin-bottom: 12px;
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    color: ${C.forestDark};
    line-height: 1.2;
  }

  .divider-gold {
    width: 60px; height: 3px;
    background: linear-gradient(90deg, ${C.gold}, ${C.goldLight});
    border-radius: 2px;
    margin: 16px 0 24px;
  }

  input, textarea, select {
    font-family: 'Source Sans 3', sans-serif;
  }
`;

// ─── SVG Logo ────────────────────────────────────────────────────────────────
function SchoolLogo({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield background */}
      <path d="M60 8 L108 28 L108 68 C108 90 60 114 60 114 C60 114 12 90 12 68 L12 28 Z"
        fill={C.forest} stroke={C.gold} strokeWidth="2.5"/>
      {/* Inner shield */}
      <path d="M60 18 L100 35 L100 68 C100 86 60 106 60 106 C60 106 20 86 20 68 L20 35 Z"
        fill="none" stroke={C.goldLight} strokeWidth="1.2" opacity="0.5"/>
      {/* Book */}
      <rect x="38" y="45" width="44" height="30" rx="2" fill={C.white} opacity="0.95"/>
      <line x1="60" y1="45" x2="60" y2="75" stroke={C.gold} strokeWidth="1.5"/>
      <line x1="42" y1="52" x2="57" y2="52" stroke={C.forest} strokeWidth="1.2"/>
      <line x1="42" y1="58" x2="57" y2="58" stroke={C.forest} strokeWidth="1.2"/>
      <line x1="42" y1="64" x2="57" y2="64" stroke={C.forest} strokeWidth="1.2"/>
      <line x1="63" y1="52" x2="78" y2="52" stroke={C.forest} strokeWidth="1.2"/>
      <line x1="63" y1="58" x2="78" y2="58" stroke={C.forest} strokeWidth="1.2"/>
      <line x1="63" y1="64" x2="78" y2="64" stroke={C.forest} strokeWidth="1.2"/>
      {/* Torch flame */}
      <ellipse cx="60" cy="33" rx="5" ry="7" fill={C.gold}/>
      <ellipse cx="60" cy="30" rx="3" ry="4" fill={C.goldLight}/>
      <rect x="57.5" y="38" width="5" height="9" rx="1" fill={C.goldDark}/>
      {/* Stars */}
      <circle cx="30" cy="30" r="2.5" fill={C.gold}/>
      <circle cx="90" cy="30" r="2.5" fill={C.gold}/>
      <circle cx="24" cy="55" r="1.8" fill={C.goldLight}/>
      <circle cx="96" cy="55" r="1.8" fill={C.goldLight}/>
    </svg>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const NAV_ITEMS = ["Home","About","Academics","Admissions","News","Gallery","Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveSection(section);
    setMobileOpen(false);
  };

  return (
    <>
      <style>{globalStyle}</style>
      {/* Top Bar */}
      <div style={{
        background: C.forestDark,
        padding: "7px 0",
        borderBottom: `1px solid rgba(200,168,75,0.25)`,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <span style={{ color: C.goldLight, fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 6 }}>
              📧 kangundohigh2000@gmail.com
            </span>
            <span style={{ color: C.goldLight, fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 6 }}>
              📞 +254 721 884 270
            </span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <span style={{ color: C.textLight, fontSize: "0.78rem" }}>Kangundo Sub-county, Machakos County</span>
            <div style={{ display: "flex", gap: 10 }}>
              {["f","t","ig","yt"].map(s => (
                <a key={s} href="#" style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: "rgba(200,168,75,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: C.goldLight, fontSize: "0.75rem", fontWeight: 700,
                  transition: "background 0.2s",
                }}>{s === "f" ? "f" : s === "t" ? "𝕏" : s === "ig" ? "◎" : "▶"}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 1000,
        background: scrolled
          ? `linear-gradient(135deg, ${C.forestDark} 0%, ${C.forest} 100%)`
          : `linear-gradient(135deg, ${C.forest} 0%, ${C.forestLight} 100%)`,
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
        transition: "all 0.4s",
        borderBottom: `2px solid rgba(200,168,75,0.3)`,
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 72,
        }}>
          {/* Logo + Name */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }}
            onClick={() => scrollTo("Home")}>
            <SchoolLogo size={52} />
            <div>
              <div style={{
                fontFamily: "'Cinzel', serif",
                fontWeight: 700, fontSize: "1.15rem",
                color: C.white,
                letterSpacing: "0.05em",
                lineHeight: 1.1,
              }}>Kangundo High School</div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "0.72rem",
                color: C.goldLight,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}>Nithamu Bidii Ushindi</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {NAV_ITEMS.map(item => (
              <a key={item} className="nav-link" href="#" onClick={e => { e.preventDefault(); scrollTo(item); }}
                style={{ color: activeSection === item ? C.goldLight : C.white }}>
                {item}
              </a>
            ))}
            <button className="gold-btn" style={{ padding: "9px 20px", fontSize: "0.8rem" }}
              onClick={() => scrollTo("Admissions")}>Apply Now</button>
          </div>

          {/* Mobile Hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer",
              color: C.white, fontSize: "1.6rem" }}
            id="hamburger">☰</button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{
            background: C.forestDark, padding: "16px 24px",
            display: "flex", flexDirection: "column", gap: 16,
            borderTop: `1px solid rgba(200,168,75,0.2)`,
          }}>
            {NAV_ITEMS.map(item => (
              <a key={item} className="nav-link" href="#"
                onClick={e => { e.preventDefault(); scrollTo(item); }}>{item}</a>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" style={{
      minHeight: "92vh",
      background: `
        linear-gradient(160deg, rgba(8,50,31,0.96) 0%, rgba(13,74,46,0.88) 60%, rgba(8,50,31,0.95) 100%),
        url("https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80") center/cover no-repeat
      `,
      display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(200,168,75,0.06) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(200,168,75,0.04) 0%, transparent 40%)`,
        pointerEvents: "none",
      }}/>
      {/* Gold accent line */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0,
        width: 5,
        background: `linear-gradient(180deg, transparent, ${C.gold}, ${C.goldLight}, ${C.gold}, transparent)`,
      }}/>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", zIndex: 1, width: "100%" }}>
        <div style={{ maxWidth: 720 }}>
          <span className="section-label animate-fade-in" style={{ animationDelay: "0.1s", opacity: 0 }}>
            Est. 2000 · Kangundo Sub-county, Machakos County
          </span>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: C.white,
            lineHeight: 1.15,
            marginBottom: 24,
            animation: "fadeUp 0.8s 0.3s ease forwards",
            opacity: 0,
          }}>
            Shaping Leaders,<br/>
            <span style={{
              background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight}, ${C.gold})`,
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 3s linear infinite, fadeUp 0.8s 0.5s ease forwards",
              opacity: 0,
              display: "inline-block",
            }}>Inspiring Excellence</span>
          </h1>

          <p style={{
            color: "rgba(255,255,255,0.82)",
            fontSize: "1.15rem",
            lineHeight: 1.75,
            marginBottom: 16,
            animation: "fadeUp 0.8s 0.6s ease forwards",
            opacity: 0,
            maxWidth: 580,
          }}>
            Kangundo High School is a premier institution committed to academic excellence,
            moral integrity, and holistic development of every student.
          </p>

          {/* Motto banner */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            border: `1px solid rgba(200,168,75,0.4)`,
            borderRadius: 4, padding: "10px 20px",
            background: "rgba(200,168,75,0.08)",
            marginBottom: 36,
            animation: "fadeUp 0.8s 0.75s ease forwards",
            opacity: 0,
          }}>
            <SchoolLogo size={28} />
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.7rem",
                letterSpacing: "0.2em", color: C.gold, textTransform: "uppercase" }}>School Motto</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem",
                color: C.goldLight, fontWeight: 700, letterSpacing: "0.05em" }}>
                Nithamu Bidii Ushindi
              </div>
            </div>
          </div>

          <div style={{
            display: "flex", gap: 16, flexWrap: "wrap",
            animation: "fadeUp 0.8s 0.9s ease forwards",
            opacity: 0,
          }}>
            <button className="gold-btn" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
              Discover Our School →
            </button>
            <button className="outline-btn" onClick={() => document.getElementById("admissions")?.scrollIntoView({ behavior: "smooth" })}>
              Join Us Today
            </button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: "rgba(8,50,31,0.95)",
        borderTop: `1px solid rgba(200,168,75,0.25)`,
        backdropFilter: "blur(8px)",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        }}>
          {[
            { num: "25+", label: "Years of Excellence" },
            { num: "3,200+", label: "Alumni Worldwide" },
            { num: "98%", label: "KCSE Pass Rate" },
            { num: "40+", label: "Co-curricular Clubs" },
          ].map(({ num, label }) => (
            <div key={label} style={{
              padding: "20px 16px",
              textAlign: "center",
              borderRight: `1px solid rgba(200,168,75,0.15)`,
            }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.9rem", fontWeight: 700,
                color: C.gold, lineHeight: 1,
              }}>{num}</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding: "96px 0", background: C.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Who We Are</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: 16 }}>
            A Legacy of Academic Excellence
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto 24px" }}/>
          <p style={{ maxWidth: 620, margin: "0 auto", color: C.textMid, lineHeight: 1.8, fontSize: "1.05rem" }}>
            Since our founding, Kangundo High School has stood as a beacon of knowledge and character
            in Machakos County, producing generations of Kenya's finest leaders, scholars, and professionals.
          </p>
        </div>

        {/* Mission / Vision / Motto cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, marginBottom: 72 }}>
          {[
            {
              icon: "🎯",
              title: "Our Mission",
              color: C.forest,
              text: "To provide quality, holistic education that nurtures intellectual curiosity, moral integrity, and a lifelong love for learning in every student.",
            },
            {
              icon: "🔭",
              title: "Our Vision",
              color: C.forestDark,
              text: "To be a center of excellence that produces well-rounded graduates who are competent, principled, and prepared to lead in a dynamic global society.",
            },
            {
              icon: "⚡",
              title: "Our Motto",
              color: C.gold,
              isGold: true,
              text: '"Nithamu Bidii Ushindi" — Effort Brings Victory. These words define the spirit and drive of every Kangundo student on their journey to greatness.',
            },
          ].map(({ icon, title, color, text, isGold }) => (
            <div key={title} className="card-hover" style={{
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              border: `1px solid ${C.border}`,
            }}>
              <div style={{
                background: isGold ? `linear-gradient(135deg, ${C.gold}, ${C.goldDark})` : color,
                padding: "28px",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <span style={{ fontSize: "2rem" }}>{icon}</span>
                <h3 style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1rem", fontWeight: 600,
                  color: isGold ? C.forestDark : C.white,
                  letterSpacing: "0.08em",
                }}>{title}</h3>
              </div>
              <div style={{ padding: "24px 28px" }}>
                <p style={{ color: C.textMid, lineHeight: 1.8, fontSize: "0.98rem" }}>{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Story section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <span className="section-label">Our Story</span>
            <h2 className="section-title" style={{ fontSize: "2rem", marginBottom: 16 }}>
              Building Tomorrow's Leaders Since 2000
            </h2>
            <div className="divider-gold"/>
            <p style={{ color: C.textMid, lineHeight: 1.85, marginBottom: 20 }}>
              Nestled in the heart of Kangundo Sub-county, Machakos County, Kangundo High School
              has grown from a modest institution into one of the region's most respected academic centers.
              Our dedicated faculty and state-of-the-art facilities create an environment where every
              student can thrive.
            </p>
            <p style={{ color: C.textMid, lineHeight: 1.85, marginBottom: 32 }}>
              We believe education transcends the classroom. Through sports, arts, leadership programs,
              and community service, we shape well-rounded individuals ready to make a meaningful impact
              in Kenya and beyond.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                ["🏫", "Modern Facilities"],
                ["📚", "Experienced Faculty"],
                ["🏆", "Award-Winning Programs"],
                ["🌍", "Community Engagement"],
              ].map(([icon, text]) => (
                <div key={text} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "12px 16px",
                  background: C.lightGreen,
                  borderRadius: 6,
                  border: `1px solid ${C.border}`,
                }}>
                  <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                  <span style={{ fontWeight: 600, fontSize: "0.9rem", color: C.textDark }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Image placeholder with styled content */}
          <div style={{ position: "relative" }}>
            <div style={{
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0,0,0,0.16)",
              background: `linear-gradient(135deg, ${C.forest}, ${C.forestLight})`,
              height: 420,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              gap: 20,
            }}>
              <SchoolLogo size={90} />
              <div style={{ textAlign: "center", color: C.white }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
                  Kangundo High School
                </div>
                <div style={{ color: C.goldLight, fontSize: "0.85rem", marginTop: 6, letterSpacing: "0.12em" }}>
                  Machakos County, Kenya
                </div>
              </div>
              {/* Decorative stripes */}
              <div style={{ display: "flex", gap: 8 }}>
                {Array.from({length:5}).map((_,i) => (
                  <div key={i} style={{
                    width: 30, height: 4, borderRadius: 2,
                    background: i === 2 ? C.gold : "rgba(255,255,255,0.3)"
                  }}/>
                ))}
              </div>
            </div>
            {/* Floating badge */}
            <div style={{
              position: "absolute", bottom: -20, right: -20,
              background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`,
              borderRadius: 12, padding: "20px 24px",
              boxShadow: "0 12px 40px rgba(200,168,75,0.4)",
              textAlign: "center",
            }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem",
                fontWeight: 700, color: C.forestDark, lineHeight: 1 }}>A</div>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: C.forestDark,
                letterSpacing: "0.08em", textTransform: "uppercase" }}>Grade School</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Academics ───────────────────────────────────────────────────────────────
function Academics() {
  const subjects = [
    { cat: "Sciences", items: ["Mathematics","Biology","Chemistry","Physics","Computer Studies"] },
    { cat: "Humanities", items: ["History & Government","Geography","Christian Religious Education","Islamic Religious Education"] },
    { cat: "Languages", items: ["English Language","Kiswahili","French","Literature in English"] },
    { cat: "Technical", items: ["Business Studies","Agriculture","Home Science","Art & Design"] },
  ];

  const achievements = [
    { year: "2023", award: "County Best School Award", body: "Machakos County Education Office" },
    { year: "2022", award: "Regional Science Congress Champions", body: "Eastern Region Kenya" },
    { year: "2021", award: "KNEC Excellence Recognition", body: "Kenya National Examinations Council" },
    { year: "2020", award: "Best Performing School", body: "Kangundo Sub-county" },
  ];

  return (
    <section id="academics" style={{ padding: "96px 0", background: C.offWhite }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Curriculum & Learning</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: 16 }}>
            Academic Programmes
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 72 }}>
          {subjects.map(({ cat, items }) => (
            <div key={cat} className="card-hover" style={{
              background: C.white, borderRadius: 8, overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
              border: `1px solid ${C.border}`,
            }}>
              <div style={{
                background: `linear-gradient(135deg, ${C.forest}, ${C.forestLight})`,
                padding: "18px 22px",
              }}>
                <h3 style={{ fontFamily: "'Cinzel', serif", color: C.white,
                  fontSize: "0.9rem", letterSpacing: "0.08em" }}>{cat}</h3>
              </div>
              <div style={{ padding: "20px 22px" }}>
                {items.map(item => (
                  <div key={item} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "8px 0",
                    borderBottom: `1px solid ${C.border}`,
                    fontSize: "0.9rem", color: C.textMid,
                  }}>
                    <span style={{ color: C.gold, fontWeight: 700 }}>›</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div style={{
          background: `linear-gradient(135deg, ${C.forestDark}, ${C.forest})`,
          borderRadius: 12, padding: "48px",
          border: `1px solid rgba(200,168,75,0.3)`,
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.6rem", color: C.white,
            marginBottom: 36, textAlign: "center",
          }}>Recent Academic Achievements 🏆</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {achievements.map(({ year, award, body }) => (
              <div key={award} style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(200,168,75,0.25)",
                borderRadius: 8, padding: "20px 24px",
                display: "flex", gap: 20, alignItems: "flex-start",
              }}>
                <div style={{
                  background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`,
                  color: C.forestDark, fontFamily: "'Cinzel', serif",
                  fontWeight: 700, fontSize: "0.85rem",
                  padding: "8px 14px", borderRadius: 4, flexShrink: 0,
                }}>{year}</div>
                <div>
                  <div style={{ color: C.white, fontWeight: 600, marginBottom: 4 }}>{award}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem" }}>{body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Admissions ──────────────────────────────────────────────────────────────
function Admissions() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", grade: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", grade: "", message: "" });
  };

  const steps = [
    { n: "01", title: "Download Form", desc: "Get the official KHS admission form from our office or website." },
    { n: "02", title: "Submit Documents", desc: "Provide KCPE results, birth certificate, and transfer letter." },
    { n: "03", title: "Entrance Assessment", desc: "Sit our placement assessment for appropriate class placement." },
    { n: "04", title: "Confirmation", desc: "Receive admission letter and complete enrollment formalities." },
  ];

  const inputStyle = {
    width: "100%", padding: "13px 16px",
    border: `1.5px solid ${C.border}`,
    borderRadius: 6, fontSize: "0.95rem",
    fontFamily: "'Source Sans 3', sans-serif",
    color: C.textDark, background: C.white,
    outline: "none",
    transition: "border-color 0.3s",
  };

  return (
    <section id="admissions" style={{ padding: "96px 0", background: C.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Join Our Family</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: 16 }}>
            Admissions
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 72 }}>
          {steps.map(({ n, title, desc }, i) => (
            <div key={n} style={{ position: "relative" }}>
              {i < steps.length - 1 && (
                <div style={{
                  position: "absolute", top: 24, left: "60%", right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, ${C.gold}, ${C.border})`,
                  zIndex: 0,
                }}/>
              )}
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{
                  width: 48, height: 48,
                  background: `linear-gradient(135deg, ${C.forest}, ${C.forestLight})`,
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Cinzel', serif", fontWeight: 700, color: C.gold,
                  fontSize: "0.85rem", marginBottom: 16,
                }}>{n}</div>
                <h4 style={{ fontFamily: "'Playfair Display', serif",
                  fontSize: "1.05rem", marginBottom: 8, color: C.forestDark }}>{title}</h4>
                <p style={{ color: C.textLight, fontSize: "0.9rem", lineHeight: 1.7 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form + Info */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {/* Form */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem", marginBottom: 24, color: C.forestDark }}>
              Enquiry Form
            </h3>
            {submitted && (
              <div style={{
                background: "#d4edda", border: "1px solid #c3e6cb",
                borderRadius: 6, padding: "12px 20px", marginBottom: 20,
                color: "#155724", fontWeight: 600,
              }}>
                ✅ Thank you! We'll get back to you within 24 hours.
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input style={inputStyle} placeholder="Full Name *" value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}/>
              <input style={inputStyle} placeholder="Email Address *" type="email" value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}/>
              <input style={inputStyle} placeholder="Phone Number" value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}/>
              <select style={inputStyle} value={formData.grade}
                onChange={e => setFormData({...formData, grade: e.target.value})}>
                <option value="">Applying for Form...</option>
                <option>Form 1</option>
                <option>Form 2</option>
                <option>Form 3</option>
                <option>Form 4</option>
              </select>
              <textarea style={{ ...inputStyle, height: 120, resize: "vertical" }}
                placeholder="Message or questions..." value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}/>
              <button className="gold-btn" onClick={handleSubmit} style={{ alignSelf: "flex-start" }}>
                Submit Enquiry →
              </button>
            </div>
          </div>

          {/* Requirements + Fees */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem", marginBottom: 24, color: C.forestDark }}>
              Requirements & Fees
            </h3>
            <div style={{ marginBottom: 32 }}>
              <h4 style={{ fontWeight: 700, marginBottom: 12, color: C.textDark }}>Required Documents</h4>
              {["KCPE Certificate/Results Slip","Birth Certificate (Original + Copy)","National ID (Parent/Guardian)","2 Passport Photos","Transfer Letter (from previous school)","School Leaving Certificate"].map(doc => (
                <div key={doc} style={{ display: "flex", gap: 10, alignItems: "center",
                  padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ color: C.forest, fontWeight: 700 }}>✓</span>
                  <span style={{ color: C.textMid, fontSize: "0.95rem" }}>{doc}</span>
                </div>
              ))}
            </div>
            <div style={{
              background: C.lightGreen,
              border: `1px solid ${C.border}`,
              borderRadius: 8, padding: "24px",
            }}>
              <h4 style={{ fontWeight: 700, marginBottom: 16, color: C.forestDark }}>📋 School Fees (Per Term)</h4>
              {[
                ["Tuition Fee", "KES 12,500"],
                ["Boarding Fee", "KES 8,000"],
                ["Activity Fee", "KES 1,500"],
                ["Examination Fee", "KES 2,000"],
              ].map(([label, amt]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "8px 0", borderBottom: `1px solid ${C.border}`,
                  fontSize: "0.95rem" }}>
                  <span style={{ color: C.textMid }}>{label}</span>
                  <span style={{ fontWeight: 700, color: C.forestDark }}>{amt}</span>
                </div>
              ))}
              <p style={{ color: C.textLight, fontSize: "0.82rem", marginTop: 12 }}>
                * Bursaries available for needy students. Contact us for more information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── News ─────────────────────────────────────────────────────────────────────
function News() {
  const articles = [
    {
      date: "March 15, 2025",
      tag: "Academic",
      title: "KHS Students Excel in National Science Congress 2025",
      excerpt: "Our Form 3 science students brought home three gold medals and two silver medals at this year's National Science Congress held in Nairobi.",
      emoji: "🔬",
    },
    {
      date: "February 28, 2025",
      tag: "Sports",
      title: "Football Team Qualifies for East Africa Championship",
      excerpt: "Kangundo High School football team has qualified for the prestigious East Africa Inter-School Championship after a stellar season.",
      emoji: "⚽",
    },
    {
      date: "February 10, 2025",
      tag: "Community",
      title: "Annual Tree Planting Drive Plants 2,000 Trees",
      excerpt: "In line with our commitment to environmental stewardship, students and staff planted over 2,000 indigenous trees across Kangundo Sub-county.",
      emoji: "🌳",
    },
    {
      date: "January 20, 2025",
      tag: "Achievement",
      title: "Class of 2024 KCSE Results: School Record Broken",
      excerpt: "The Class of 2024 achieved an unprecedented mean grade of B+, with 12 students attaining straight A's — a new school record.",
      emoji: "🏆",
    },
    {
      date: "January 5, 2025",
      tag: "Events",
      title: "Annual Cultural Day 2025: A Celebration of Heritage",
      excerpt: "Students from all 47 counties represented Kenya's rich cultural tapestry at our Annual Cultural Day celebration.",
      emoji: "🎭",
    },
    {
      date: "December 10, 2024",
      tag: "Alumni",
      title: "Alumni Reunion 2024: 500 Former Students Gather",
      excerpt: "Over 500 Kangundo High School alumni gathered for the annual reunion, celebrating bonds forged in these hallowed halls.",
      emoji: "🤝",
    },
  ];

  const tagColors = {
    Academic: C.forest,
    Sports: "#e65c00",
    Community: "#2d7a4f",
    Achievement: "#8b1a1a",
    Events: "#4a2d7a",
    Alumni: "#1a4a7a",
  };

  return (
    <section id="news" style={{ padding: "96px 0", background: C.offWhite }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
          <div>
            <span className="section-label">Latest Updates</span>
            <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>
              News & Events
            </h2>
            <div className="divider-gold"/>
          </div>
          <a href="#" style={{ color: C.forest, fontWeight: 700, fontSize: "0.9rem",
            display: "flex", alignItems: "center", gap: 6 }}>View All News →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {articles.map(({ date, tag, title, excerpt, emoji }) => (
            <div key={title} className="card-hover" style={{
              background: C.white, borderRadius: 8, overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
              border: `1px solid ${C.border}`,
              cursor: "pointer",
            }}>
              <div style={{
                background: `linear-gradient(135deg, ${C.forest}ee, ${C.forestLight}dd)`,
                height: 140,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "3.5rem",
                position: "relative",
              }}>
                {emoji}
                <span style={{
                  position: "absolute", top: 12, right: 12,
                  background: tagColors[tag] || C.forest,
                  color: C.white, fontSize: "0.72rem",
                  fontWeight: 700, letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "4px 10px", borderRadius: 20,
                }}>{tag}</span>
              </div>
              <div style={{ padding: "20px 22px" }}>
                <div style={{ color: C.textLight, fontSize: "0.82rem", marginBottom: 8 }}>{date}</div>
                <h4 style={{ fontFamily: "'Playfair Display', serif",
                  fontSize: "1.05rem", color: C.forestDark,
                  marginBottom: 10, lineHeight: 1.4 }}>{title}</h4>
                <p style={{ color: C.textMid, fontSize: "0.9rem", lineHeight: 1.7, marginBottom: 16 }}>{excerpt}</p>
                <a href="#" style={{ color: C.forest, fontWeight: 700, fontSize: "0.87rem" }}>Read More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const items = [
    { emoji: "📚", label: "Library", bg: `linear-gradient(135deg, ${C.forest}, ${C.forestLight})` },
    { emoji: "🔬", label: "Science Lab", bg: `linear-gradient(135deg, #1a4a7a, #2d6eaa)` },
    { emoji: "⚽", label: "Sports Field", bg: `linear-gradient(135deg, #2d7a4f, #3aad6e)` },
    { emoji: "🎭", label: "Cultural Day", bg: `linear-gradient(135deg, #7a2d2d, #aa4040)` },
    { emoji: "💻", label: "Computer Lab", bg: `linear-gradient(135deg, #2d4a7a, #3a6eaa)` },
    { emoji: "🏆", label: "Awards", bg: `linear-gradient(135deg, ${C.goldDark}, ${C.gold})` },
    { emoji: "🌳", label: "School Grounds", bg: `linear-gradient(135deg, #3a6e2d, #5aaa3a)` },
    { emoji: "🎤", label: "Debates & Drama", bg: `linear-gradient(135deg, #4a2d7a, #6e3aaa)` },
  ];

  return (
    <section id="gallery" style={{ padding: "96px 0", background: C.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label">School Life</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: 16 }}>
            Photo Gallery
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "200px 200px",
          gap: 16,
        }}>
          {items.map(({ emoji, label, bg }, i) => (
            <div key={label} className="card-hover" style={{
              background: bg,
              borderRadius: 8,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: 12,
              gridColumn: i === 0 ? "span 2" : i === 5 ? "span 2" : "span 1",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.15)",
                transition: "background 0.3s",
              }}/>
              <span style={{ fontSize: i === 0 || i === 5 ? "4rem" : "2.5rem", zIndex: 1 }}>{emoji}</span>
              <span style={{
                fontFamily: "'Cinzel', serif",
                color: C.white, fontWeight: 600,
                fontSize: "0.85rem", letterSpacing: "0.1em",
                textTransform: "uppercase", zIndex: 1,
              }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Co-curricular ───────────────────────────────────────────────────────────
function CoCurricular() {
  const clubs = [
    { icon: "⚽", name: "Football Club" },
    { icon: "🏃", name: "Athletics" },
    { icon: "🏐", name: "Volleyball" },
    { icon: "🎭", name: "Drama Club" },
    { icon: "🎵", name: "Music Club" },
    { icon: "💬", name: "Debate Club" },
    { icon: "📸", name: "Photography" },
    { icon: "🔬", name: "Science Club" },
    { icon: "🌍", name: "Geography Club" },
    { icon: "✝️", name: "CU Fellowship" },
    { icon: "☪️", name: "Muslim Club" },
    { icon: "🌱", name: "Environment Club" },
    { icon: "🏛️", name: "History Club" },
    { icon: "🤝", name: "Red Cross" },
    { icon: "🧮", name: "Maths Club" },
    { icon: "💻", name: "Coding Club" },
  ];

  return (
    <section style={{ padding: "80px 0", background: C.lightGreen }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">Beyond the Classroom</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)", marginBottom: 16 }}>
            Co-Curricular Activities
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          {clubs.map(({ icon, name }) => (
            <div key={name} className="card-hover" style={{
              background: C.white,
              border: `1px solid ${C.border}`,
              borderRadius: 40,
              padding: "10px 22px",
              display: "flex", alignItems: "center", gap: 8,
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              cursor: "default",
            }}>
              <span style={{ fontSize: "1.1rem" }}>{icon}</span>
              <span style={{ fontWeight: 600, fontSize: "0.9rem", color: C.textDark }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    { name: "Dr. Mercy Mutua", role: "Alumni 2010 · Medical Doctor", text: "Kangundo High School gave me the discipline, knowledge, and character that shaped everything I've become. The teachers here genuinely care." },
    { name: "James Kioko", role: "Alumni 2015 · Software Engineer", text: "The coding club and science labs at KHS sparked my passion for technology. Today I work at a leading tech firm in Nairobi, and I owe it all to this school." },
    { name: "Faith Ndunda", role: "Parent of Form 2 Student", text: "The transformation in my child since joining KHS has been remarkable. The holistic approach to education here is second to none in Machakos County." },
  ];

  return (
    <section style={{ padding: "96px 0", background: C.forestDark }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-label">Voices</span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            color: C.white, fontWeight: 700, marginBottom: 16,
          }}>What Our Community Says</h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {quotes.map(({ name, role, text }) => (
            <div key={name} style={{
              background: "rgba(255,255,255,0.05)",
              border: `1px solid rgba(200,168,75,0.25)`,
              borderRadius: 8, padding: "32px",
              position: "relative",
            }}>
              <div style={{
                position: "absolute", top: -18, left: 28,
                fontFamily: "'Playfair Display', serif",
                fontSize: "5rem", lineHeight: 1,
                color: C.gold, opacity: 0.3,
              }}>"</div>
              <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.85,
                fontSize: "0.97rem", marginBottom: 24, position: "relative", zIndex: 1 }}>{text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Cinzel', serif", fontWeight: 700, color: C.forestDark,
                  fontSize: "1rem",
                }}>{name[0]}</div>
                <div>
                  <div style={{ color: C.goldLight, fontWeight: 700 }}>{name}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ padding: "96px 0", background: C.offWhite }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", marginBottom: 16 }}>
            Contact Us
          </h2>
          <div className="divider-gold" style={{ margin: "0 auto" }}/>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          {/* Info */}
          <div>
            <div style={{
              background: `linear-gradient(135deg, ${C.forest}, ${C.forestLight})`,
              borderRadius: 12, padding: "40px",
              color: C.white,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
                <SchoolLogo size={56} />
                <div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: "1.1rem" }}>
                    Kangundo High School
                  </div>
                  <div style={{ color: C.goldLight, fontSize: "0.82rem", letterSpacing: "0.1em" }}>
                    Nithamu Bidii Ushindi
                  </div>
                </div>
              </div>

              {[
                { icon: "📍", label: "Address", val: "Kangundo Sub-county, Machakos County, Kenya" },
                { icon: "📞", label: "Phone", val: "+254 721 884 270" },
                { icon: "📧", label: "Email", val: "kangundohigh2000@gmail.com" },
                { icon: "🕐", label: "Office Hours", val: "Mon – Fri: 7:30 AM – 5:00 PM" },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{
                  display: "flex", gap: 16, marginBottom: 24,
                  paddingBottom: 24,
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                }}>
                  <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: "0.78rem", color: C.goldLight,
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      marginBottom: 4, fontFamily: "'Cinzel', serif" }}>{label}</div>
                    <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.97rem" }}>{val}</div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: "0.78rem", color: C.goldLight,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  marginBottom: 12, fontFamily: "'Cinzel', serif" }}>Follow Us</div>
                <div style={{ display: "flex", gap: 12 }}>
                  {["Facebook","Twitter/X","Instagram","YouTube"].map(s => (
                    <a key={s} href="#" style={{
                      padding: "8px 14px",
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: 6,
                      color: C.white, fontSize: "0.78rem", fontWeight: 600,
                    }}>{s.split("/")[0]}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder + directions */}
          <div>
            <div style={{
              background: `linear-gradient(160deg, ${C.lightGreen}, ${C.white})`,
              border: `1px solid ${C.border}`,
              borderRadius: 12, height: 260,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexDirection: "column", gap: 12, marginBottom: 28,
              color: C.textMid,
            }}>
              <span style={{ fontSize: "3rem" }}>📍</span>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.9rem", color: C.forest }}>
                Kangundo High School
              </div>
              <div style={{ fontSize: "0.85rem" }}>Kangundo Sub-county, Machakos County</div>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                <button className="gold-btn" style={{ marginTop: 8, padding: "10px 22px", fontSize: "0.82rem" }}>
                  📍 View on Google Maps
                </button>
              </a>
            </div>

            <h4 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "1.1rem", marginBottom: 16, color: C.forestDark }}>How to Find Us</h4>
            {[
              "From Nairobi: Take Kangundo Road eastbound, approx. 50km from the CBD.",
              "From Machakos Town: Head north via Kangundo Road, approximately 30km.",
              "Public Transport: Matatus to Kangundo town stop near the school.",
            ].map((dir, i) => (
              <div key={i} style={{
                display: "flex", gap: 12, alignItems: "flex-start",
                padding: "10px 0", borderBottom: `1px solid ${C.border}`,
                fontSize: "0.9rem", color: C.textMid, lineHeight: 1.6,
              }}>
                <span style={{ color: C.forest, fontWeight: 700, flexShrink: 0 }}>›</span>
                {dir}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      background: C.forestDark,
      borderTop: `3px solid ${C.gold}`,
      color: "rgba(255,255,255,0.7)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <SchoolLogo size={48} />
              <div>
                <div style={{ fontFamily: "'Cinzel', serif", color: C.white,
                  fontWeight: 700, fontSize: "1rem" }}>Kangundo High School</div>
                <div style={{ color: C.goldLight, fontSize: "0.72rem",
                  letterSpacing: "0.14em" }}>Nithamu Bidii Ushindi</div>
              </div>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.8, maxWidth: 280 }}>
              Providing quality education and nurturing future leaders in Machakos County
              since the year 2000.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: C.gold, fontFamily: "'Cinzel', serif",
              fontSize: "0.82rem", letterSpacing: "0.15em",
              textTransform: "uppercase", marginBottom: 18 }}>Quick Links</h4>
            {["Home","About","Academics","Admissions","News","Gallery","Contact"].map(link => (
              <a key={link} href="#" onClick={e => { e.preventDefault();
                document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}
                style={{ display: "block", padding: "6px 0",
                  color: "rgba(255,255,255,0.65)", fontSize: "0.88rem",
                  transition: "color 0.2s", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={e => e.target.style.color = C.goldLight}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}>
                {link}
              </a>
            ))}
          </div>

          {/* Academics */}
          <div>
            <h4 style={{ color: C.gold, fontFamily: "'Cinzel', serif",
              fontSize: "0.82rem", letterSpacing: "0.15em",
              textTransform: "uppercase", marginBottom: 18 }}>Departments</h4>
            {["Sciences","Humanities","Languages","Technical","Sports","Arts"].map(d => (
              <div key={d} style={{ padding: "6px 0", fontSize: "0.88rem",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.65)" }}>{d}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: C.gold, fontFamily: "'Cinzel', serif",
              fontSize: "0.82rem", letterSpacing: "0.15em",
              textTransform: "uppercase", marginBottom: 18 }}>Contact</h4>
            {[
              ["📍", "Kangundo Sub-county\nMachakos County, Kenya"],
              ["📞", "+254 721 884 270"],
              ["📧", "kangundohigh2000@gmail.com"],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: "flex", gap: 10, marginBottom: 16,
                fontSize: "0.87rem", alignItems: "flex-start" }}>
                <span style={{ flexShrink: 0 }}>{icon}</span>
                <span style={{ color: "rgba(255,255,255,0.65)", whiteSpace: "pre-line" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{ fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} Kangundo High School. All Rights Reserved.
          </div>
          <div style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "0.8rem",
            color: C.goldLight,
            letterSpacing: "0.1em",
          }}>Nithamu Bidii Ushindi</div>
          <div style={{ display: "flex", gap: 20, fontSize: "0.82rem" }}>
            <a href="#" style={{ color: "rgba(255,255,255,0.55)" }}>Privacy Policy</a>
            <a href="#" style={{ color: "rgba(255,255,255,0.55)" }}>Terms of Use</a>
            <a href="#" style={{ color: "rgba(255,255,255,0.55)" }}>Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Back to Top ──────────────────────────────────────────────────────────────
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible ? (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 32, right: 32, zIndex: 999,
        width: 48, height: 48, borderRadius: "50%",
        background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`,
        color: C.forestDark, border: "none", cursor: "pointer",
        fontSize: "1.2rem", fontWeight: 700,
        boxShadow: "0 8px 24px rgba(200,168,75,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "transform 0.2s",
        animation: "fadeIn 0.3s ease",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
      ↑
    </button>
  ) : null;
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <CoCurricular />
      <Admissions />
      <News />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}