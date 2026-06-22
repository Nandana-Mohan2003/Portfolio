"use client";

import { useEffect, useRef } from "react";
import { Award } from "lucide-react";
import styles from "./Certifications.module.css";

export default function Certifications() {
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

  const certifications = [
    {
      title: "Cloud Computing",
      issuer: "IIT Kharagpur (NPTEL)",
    },
    {
      title: "Full-Stack Development with Python & Django",
      issuer: "Professional Course",
    },
    {
      title: "Python Training",
      issuer: "IIT Bombay",
    },
    {
      title: "Introduction to Large Language Models",
      issuer: "IBM",
    },
    {
      title: "Prompt Engineering",
      issuer: "IBM",
    },
    {
      title: "Ethical Hacking Training",
      issuer: "Professional Training",
    },
    {
      title: "Research Paper Publication",
      issuer: "IJNRD",
    },
    {
      title: "Full Stack Development: Software Testing",
      issuer: "Infosys Springboard",
    },
  ];

  return (
    <section id="certifications" className={styles.certSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>My Verifications</span>
        <h2 className={styles.title}>Certifications & Publications</h2>
      </div>

      <div className={styles.grid}>
        {certifications.map((cert, idx) => (
          <div
            key={idx}
            className={`${styles.certCard} glass-card reveal-element`}
            style={{ transitionDelay: `${idx * 0.05}s` }}
          >
            <div className={styles.certHeader}>
              <Award className={styles.certIcon} size={24} />
              <span className={styles.issuer}>{cert.issuer}</span>
            </div>
            <h3 className={styles.certTitle}>{cert.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
