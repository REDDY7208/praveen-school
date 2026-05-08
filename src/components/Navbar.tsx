"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const links = [
  { href: "#home",         label: "Home" },
  { href: "#about",        label: "About" },
  { href: "#programs",     label: "Programs" },
  { href: "#gallery",      label: "Gallery" },
  { href: "#library",      label: "Library" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#enquiry",      label: "Enquiry" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a href="#home" className={styles.brand}>
          <div className={styles.logoMark}>
            <span>PRS</span>
          </div>
          <div>
            <div className={styles.schoolName}>Praveen Reddy School</div>
            <div className={styles.tagline}>Est. 2001 · Hyderabad</div>
          </div>
        </a>

        <ul className={`${styles.links} ${open ? styles.open : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#enquiry" className={styles.ctaMobile} onClick={() => setOpen(false)}>Apply Now</a>
          </li>
        </ul>

        <a href="#enquiry" className={styles.cta}>Apply Now</a>
        <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
