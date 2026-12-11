"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="siteHeader">
      <div className="headerInner">
        <Link href="/" className="logo" onClick={closeMenu}>
          <span>GAURAV ENTERPRISES</span>
          <small>SAINI SPARK</small>
        </Link>

        {/* Desktop navigation */}

        <nav className="desktopNav">
          <Link href="/services">Services</Link>

          <Link href="/factory">Factory</Link>

          <Link href="/about">About</Link>

          <Link href="/contact">Contact</Link>
        </nav>

        {/* Mobile menu button */}

        <button
          className="menuButton"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}

      {menuOpen && (
        <nav className="mobileNav">
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>

          <Link href="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link href="/factory" onClick={closeMenu}>
            Factory
          </Link>

          <Link href="/about" onClick={closeMenu}>
            About
          </Link>

          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>

          <div className="mobileNavActions">
            <a href="tel:+919868717372" className="button primary">
              Call Now
            </a>

            <a
              href="https://wa.me/919868717372"
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
