"use client";

import { useEffect, useRef } from "react";
import { Code2, Globe, Database, Wrench } from "lucide-react";
import styles from "./Skills.module.css";

export default function Skills() {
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

  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 size={20} />,
      classType: "programming",
      skills: ["Python", "Java", "JavaScript", "PHP", "C"],
    },
    {
      title: "Web Technologies",
      icon: <Globe size={20} />,
      classType: "web",
      skills: ["HTML", "CSS", "Bootstrap", "React"],
    },
    {
      title: "Databases",
      icon: <Database size={20} />,
      classType: "database",
      skills: ["SQL", "MongoDB"],
    },
    {
      title: "Tools & Design",
      icon: <Wrench size={20} />,
      classType: "tools",
      skills: ["GitHub", "MS Excel", "Figma", "Wix", "VS Code"],
    },
  ];

  return (
    <section id="skills" className={styles.skillsSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>What I bring to the table</span>
        <h2 className={styles.title}>Technical Skills</h2>
      </div>

      <div className={styles.grid}>
        {skillGroups.map((group, idx) => (
          <div
            key={idx}
            className={`${styles.skillCard} glass-card reveal-element`}
            style={{ transitionDelay: `${idx * 0.1}s` }}
          >
            <h3 className={`${styles.categoryTitle} ${styles[group.classType]}`}>
              {group.icon} {group.title}
            </h3>
            <div className={styles.skillsList}>
              {group.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className={`${styles.skillPill} ${styles[group.classType]}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
