"use client";

import { useEffect, useRef } from "react";
import { TrendingUp, Layers, Cpu, GitBranch, ArrowUpRight } from "lucide-react";
import styles from "./Projects.module.css";

export default function Projects() {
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

  const projects = [
    {
      title: "AI-Powered Stock Trading using Reinforcement Learning",
      icon: <TrendingUp size={24} />,
      points: [
        "Built an AI system for stock market buy/sell/hold prediction.",
        "Used PPO (Proximal Policy Optimization) reinforcement learning.",
        "Trained and evaluated on historical market datasets.",
      ],
      tags: ["Python", "Stable-Baselines3 (PPO)", "Gym", "Scikit-Learn", "Pandas", "NumPy", "YFinance"],
    },
    {
      title: "Automated Inventory Control with AI Insights",
      icon: <Layers size={24} />,
      points: [
        "AI-powered inventory management system with predictive analytics.",
        "Real-time stock availability updates and automated alerts.",
        "Web platform for live inventory tracking and report generation.",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "SQL"],
    },
    {
      title: "ML Iris Classifier",
      icon: <Cpu size={24} />,
      points: [
        "Machine learning model for iris flower classification.",
        "Utilized sepal and petal measurement datasets for training.",
        "Deployed with a web interface for real-time predictions.",
      ],
      tags: ["Python", "Scikit-Learn", "Machine Learning", "Streamlit"],
    },
    {
      title: "Chromatic Graph Theory: A Study on Coloring",
      icon: <GitBranch size={24} />,
      points: [
        "Implemented advanced graph coloring algorithms.",
        "Applied algorithms in scheduling, resource allocation, and optimization systems.",
        "Explored chromatic polynomial evaluations and theorems.",
      ],
      tags: ["Python", "NetworkX", "Graph Theory", "Algorithms"],
    },
  ];

  return (
    <section id="projects" className={styles.projectsSection} ref={sectionRef}>
      <div className={`${styles.sectionHeader} reveal-element`}>
        <span className={styles.subtitle}>My Creations</span>
        <h2 className={styles.title}>Key Projects</h2>
      </div>

      <div className={styles.grid}>
        {projects.map((project, idx) => (
          <div
            key={idx}
            className={`${styles.projectCard} glass-card reveal-element`}
            style={{ transitionDelay: `${idx * 0.1}s` }}
          >
            <div>
              <div className={styles.iconWrapper}>{project.icon}</div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <ul className={styles.pointsList}>
                {project.points.map((point, pIdx) => (
                  <li key={pIdx} className={styles.pointItem}>
                    <ArrowUpRight size={14} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.tagContainer}>
              {project.tags.map((tag, tIdx) => (
                <span key={tIdx} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
