"use client";

import { useEffect, useRef } from "react";
import { User, GraduationCap, Award, Calendar, BookOpen } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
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
      { threshold: 0.15 }
    );

    const revealElements = sectionRef.current?.querySelectorAll(".reveal-element");
    revealElements?.forEach((el) => observer.observe(el));

    return () => {
      revealElements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="about" className={styles.aboutSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>Get to know me</span>
        <h2 className={styles.title}>About Me</h2>
      </div>

      <div className={styles.grid}>
        {/* Left Column - Summary */}
        <div className={`${styles.summaryCard} glass-card reveal-element`}>
          <h3 className={styles.summaryTitle}>
            <User size={24} /> Professional Summary
          </h3>
          <p className={styles.summaryText}>
            MCA graduate with strong programming knowledge and hands-on experience in AI-powered web applications. 
            Passionate about AI, full-stack development, frontend technologies and modern UI/UX design. 
            Looking for an entry-level IT opportunity to apply technical skills, creativity and problem-solving abilities 
            in a professional environment.
          </p>
        </div>

        {/* Right Column - Education */}
        <div className={styles.educationColumn}>
          <h3 className={`${styles.educationTitle} reveal-element`}>
            <GraduationCap size={28} /> Education
          </h3>

          <div className={`${styles.eduCard} glass-card reveal-element`}>
            <div className={styles.eduHeader}>
              <h4 className={styles.degree}>Master of Computer Applications (MCA)</h4>
              <span className={styles.duration}>
                <Calendar size={12} style={{ marginRight: 6 }} />
                2024 – 2026
              </span>
            </div>
            <p className={styles.college}>Nehru College of Engineering and Research Centre, Pampady</p>
            <p className={styles.university}>APJ Abdul Kalam Technological University</p>
            <div className={styles.cgpaBadge}>
              <Award size={16} />
              <span>CGPA: 9.38</span>
            </div>
          </div>

          <div className={`${styles.eduCard} glass-card reveal-element`}>
            <div className={styles.eduHeader}>
              <h4 className={styles.degree}>B.Sc. Mathematics</h4>
              <span className={styles.duration}>
                <Calendar size={12} style={{ marginRight: 6 }} />
                2021 – 2024
              </span>
            </div>
            <p className={styles.college}>St. Thomas College, Thrissur</p>
            <p className={styles.university}>University of Calicut</p>
            <div className={styles.cgpaBadge}>
              <Award size={16} />
              <span>CGPA: 6.467</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
