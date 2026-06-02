"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const sections = ["home", "about", "skills", "experience", "projects", "certifications", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
      <a href="#home" className={styles.logo} onClick={(e) => { e.preventDefault(); handleLinkClick("home"); }}>
        <Terminal size={22} className={styles.logoIcon} />
        <span>
          Nandana<span className={styles.logoDot}>.P</span>
        </span>
      </a>

      <ul className={`${styles.navLinks} ${mobileMenuOpen ? styles.navLinksActive : ""}`}>
        {navItems.map((item) => (
          <li
            key={item.id}
            className={`${styles.navItem} ${activeSection === item.id ? styles.navItemActive : ""}`}
          >
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <button className={styles.mobileMenuToggle} onClick={toggleMobileMenu} aria-label="Toggle menu">
        {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}
