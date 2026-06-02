"use client";

import { useEffect, useRef } from "react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import styles from "./Experience.module.css";

export default function Experience() {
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

  const responsibilities = [
    { text: "Contributed to AI-assisted web applications.", highlight: null },
    { text: "Improved user experience and application functionality.", highlight: null },
    { text: "Worked in agile development teams.", highlight: null },
    { text: "Improved application responsiveness by 30%.", highlight: "30%" },
    { text: "Collaborated with 5+ developers.", highlight: "5+" },
  ];

  return (
    <section id="experience" className={styles.experienceSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>My Career Journey</span>
        <h2 className={styles.title}>Professional Experience</h2>
      </div>

      <div className={styles.timelineContainer}>
        <div className={`${styles.timelineItem} reveal-element`}>
          <div className={styles.timelineDot}>
            <Briefcase size={14} />
          </div>

          <div className={`${styles.experienceCard} glass-card`}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.jobTitle}>AI Web Development Intern</h3>
                <span className={styles.company}>InAmigos Foundation</span>
              </div>
              <span className={styles.dateRange}>
                <Calendar size={14} />
                April – May 2026
              </span>
            </div>

            <ul className={styles.responsibilitiesList}>
              {responsibilities.map((item, idx) => {
                // Style highlight parts dynamically
                let renderedText = item.text;
                if (item.highlight) {
                  const parts = item.text.split(item.highlight);
                  renderedText = (
                    <>
                      {parts[0]}
                      <span className={styles.highlight}>{item.highlight}</span>
                      {parts[1]}
                    </>
                  );
                }

                return (
                  <li key={idx} className={styles.responsibilityItem}>
                    <CheckCircle2 size={18} />
                    <span>{renderedText}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
