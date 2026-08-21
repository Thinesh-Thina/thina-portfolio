import React, { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "About" },
  { href: "#skill", label: "Skills" },
  { href: "#project", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <a href="#home" className="logo">
        Thinesh<span className="dot">.</span>
      </a>

      <button
        className={menuOpen ? "hamburger open" : "hamburger"}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={menuOpen ? "active" : ""}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={handleNavClick}>
            {l.label}
          </a>
        ))}
        <a
          href="/assets/resume/THINESH-THINA-.-S-FlowCV-Resume-20260205.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-resume-nav"
          onClick={handleNavClick}
        >
          Resume <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </nav>
    </header>
  );
}

export default Header;
