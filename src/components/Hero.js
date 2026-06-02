"use client";

import { useState, useEffect } from "react";
import { Mail, MapPin, Phone, ArrowRight, Download } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const fullText = "SOFTWARE DEVELOPER (Python, Java and Web Technologies)";
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < fullText.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          // pause before deleting
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          // pause before typing again
          setIsDeleting(false);
        }
      }
    }, isDeleting ? 35 : 70);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, fullText]);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const displayedText = fullText.substring(0, charIndex);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.welcomeText}>Welcome to my space</div>
        <h1 className={styles.title}>
          Hi, I am <span className={styles.gradientText}>Nandana P</span>
        </h1>
        <div className={styles.subTitle}>
          I&apos;m a <span className={styles.typingText}>{displayedText}</span>
          <span className={styles.cursor}>|</span>
        </div>
        <p className={styles.description}>
          An MCA graduate passionate about full-stack development, modern UI/UX design, and AI-powered web applications. I combine clean code with elegant visuals to create immersive digital experiences.
        </p>

        <div className={styles.contactDetails}>
          <div className={styles.detailItem}>
            <MapPin size={16} />
            <span>Kulappully, Kerala</span>
          </div>
          <a href="mailto:npmkeralam@gmail.com" className={styles.detailItemLink}>
            <Mail size={16} />
            <span>npmkeralam@gmail.com</span>
          </a>
          <a href="tel:+918281792829" className={styles.detailItemLink}>
            <Phone size={16} />
            <span>+91 8281792829</span>
          </a>
        </div>

        <div className={styles.buttons}>
          <a href="#contact" className="btn-primary" onClick={handleScrollToContact}>
            Get In Touch <ArrowRight size={18} />
          </a>
          <a href="/Nandana_P_CV.pdf" className="btn-secondary" download="Nandana_P_CV.pdf">
            Download CV <Download size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
