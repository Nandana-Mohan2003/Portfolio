"use client";

import { useEffect, useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const revealElements = sectionRef.current?.querySelectorAll(".reveal-element");
    revealElements?.forEach((el) => observer.observe(el));

    return () => {
      revealElements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="contact" className={styles.contactSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>Get in touch</span>
        <h2 className={styles.title}>Contact Me</h2>
      </div>

      <div className={styles.grid}>
        {/* Left Column - Contact Details & Socials */}
        <div className={styles.leftCol}>
          <div className={`${styles.contactInfoCard} glass-card reveal-element`}>
            <h3 className={styles.infoTitle}>Contact Details</h3>
            <div className={styles.infoList}>
              <a href="mailto:npmkeralam@gmail.com" className={styles.infoItemLink}>
                <div className={styles.iconWrapper}>
                  <Mail size={18} />
                </div>
                <div className={styles.infoDetails}>
                  <h4>Email</h4>
                  <p>npmkeralam@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918281792829" className={styles.infoItemLink}>
                <div className={styles.iconWrapper}>
                  <Phone size={18} />
                </div>
                <div className={styles.infoDetails}>
                  <h4>Phone</h4>
                  <p>+91 8281792829</p>
                </div>
              </a>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={18} />
                </div>
                <div className={styles.infoDetails}>
                  <h4>Location</h4>
                  <p>Kulappully, Kerala</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.socialCard} glass-card reveal-element`}>
            <h3 className={styles.socialTitle}>Connect with me</h3>
            <ul className={styles.socialList}>
              <li>
                <a
                  href="https://github.com/Nandana-Mohan2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.socialLink} ${styles.github}`}
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/nandanapmohan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.socialLink} ${styles.linkedin}`}
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="mailto:npmkeralam@gmail.com"
                  className={`${styles.socialLink} ${styles.gmail}`}
                  aria-label="Gmail"
                >
                  <Mail size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column - Illustration Image */}
        <div className={`${styles.rightCol} reveal-element`}>
          <div className={styles.imageCard}>
            <img
              src="/contact-illustration.png"
              alt="Developer working at a desk illustration"
              className={styles.contactImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
