import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Nav.css";
import { Link } from "react-router-dom";


export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--top"}`}>
      <div className="navInner">
        <NavLink className="brand" to="/" onClick={closeMenu}>
          <span className="brandIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30">
              <path
                d="M12 22s7-6.2 7-12.2A7 7 0 0 0 5 9.8C5 15.8 12 22 12 22Zm0-9.2a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="brandText">Traveland</span>
        </NavLink>

        {/* Desktop links */}
        <nav className="navLinks" aria-label="Primary">
          <NavLink to="/" end className="navA" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" className="navA" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/blog" className="navA" onClick={closeMenu}>
            Blog
          </NavLink>
          <NavLink to="/packages" className="navA" onClick={closeMenu}>
            Packages
          </NavLink>
          <NavLink to="/services" className="navA" onClick={closeMenu}>
            Services
          </NavLink>
          <NavLink to="/gallery" className="navA" onClick={closeMenu}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className="navA" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "isOpen" : ""}`}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`mobileMenu ${menuOpen ? "mobileMenu--open" : ""}`}>
        <nav className="mobileLinks" aria-label="Mobile">
          <NavLink to="/" end className="navA" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" className="navA" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/blog" className="navA" onClick={closeMenu}>
            Blog
          </NavLink>
          <NavLink to="/packages" className="navA" onClick={closeMenu}>
            Packages
          </NavLink>
          <NavLink to="/services" className="navA" onClick={closeMenu}>
            Services
          </NavLink>
          <NavLink to="/gallery" className="navA" onClick={closeMenu}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className="navA" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
