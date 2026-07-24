import Navbar from "./components/navbar";
import CursorFollower from "./components/cursorfollower";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Timeline from "./components/timeline";
import Contact from "./components/contact";

const FOOTER_LINKS = [
  { label: "Home",     href: "#"         },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
];

export default function App() {
  return (
    <>
      <CursorFollower />
      <Navbar />
      <div className="wrap">
        <Hero />
        <Projects />
        <Timeline />
        <Contact />
      </div>

      <footer style={{ padding: "28px 0 52px" }}>
        <div
          className="wrap"
          style={{
            borderTop:      "1px solid var(--line)",
            paddingTop:     "22px",
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            flexWrap:       "wrap",
            gap:            "12px",
            fontSize:       "13px",
            color:          "var(--muted)",
          }}
        >
          {/* left — copyright */}
          <span style={{ fontWeight: 500 }}>© 2026 Vimal Kumar</span>

          {/* centre/right — 3 links only */}
          <div style={{ display: "flex", gap: "24px" }}>
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                style={{
                  fontWeight:     600,
                  color:          "var(--muted)",
                  textDecoration: "none",
                  transition:     "color .2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}