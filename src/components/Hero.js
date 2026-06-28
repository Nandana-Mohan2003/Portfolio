"use client";

import { useState, useEffect } from "react";
import { Mail, MapPin, Phone, ArrowRight, Download, Volume2, VolumeX, ExternalLink } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const titles = [
    "Full Stack Developer",
    "Web Developer",
    "Software Developer",
    "Cybersecurity Analyst",
    "AI/ML Enthusiast"
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Preload voices on mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices();
        };
      }
    }
  }, []);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentTitle.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          // Pause when the word is fully typed
          setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeak = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Speech synthesis is not supported in your browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const introText = "Hi there! I am Nandana P. I am an MCA graduate and a passionate Software Developer. I specialize in Full Stack Development, Web Development, Software Engineering, AI/ML, and Cybersecurity. I enjoy building responsive, intelligent web applications and solving complex problems with creative solutions. Thank you for visiting my portfolio!";
      const utterance = new SpeechSynthesisUtterance(introText);
      
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      // Prefer a natural female English voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoices = voices.filter(v => v.lang.startsWith("en"));
      const femaleKeywords = ["zira", "samantha", "hazel", "sabina", "haruka", "female", "google uk english female", "google us english female", "victoria", "karen", "moira", "fiona", "susan"];
      
      let selectedVoice = null;
      for (const keyword of femaleKeywords) {
        selectedVoice = englishVoices.find(v => v.name.toLowerCase().includes(keyword));
        if (selectedVoice) break;
      }
      
      if (!selectedVoice) {
        selectedVoice = englishVoices.find(v => v.name.toLowerCase().includes("female"));
      }
      
      if (!selectedVoice) {
        selectedVoice = englishVoices.find(v => v.lang.includes("US") || v.lang.includes("GB") || v.lang.includes("IN"));
      }
      
      if (!selectedVoice && englishVoices.length > 0) {
        selectedVoice = englishVoices[0];
      }
      
      utterance.voice = selectedVoice || null;
      utterance.rate = 0.95;
      utterance.pitch = 1.15;

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const displayedText = titles[titleIndex].substring(0, charIndex);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <img 
              src="/profile.jpg" 
              alt="Nandana P - Professional Profile" 
              className={styles.profileImage}
            />
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.welcomeRow}>
            <div className={styles.welcomeText}>Welcome to my space</div>
            <button 
              className={`${styles.voiceBtn} ${isSpeaking ? styles.speaking : ""}`}
              onClick={toggleSpeak}
              title={isSpeaking ? "Stop introduction" : "Listen to introduction"}
            >
              {isSpeaking ? (
                <>
                  <VolumeX size={14} />
                  <span>Stop Intro</span>
                  <span className={styles.wave}>
                    <span className={styles.waveBar} />
                    <span className={styles.waveBar} />
                    <span className={styles.waveBar} />
                  </span>
                </>
              ) : (
                <>
                  <Volume2 size={14} />
                  <span>Speak Intro</span>
                </>
              )}
            </button>
          </div>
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
              <span>Kerala</span>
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
            <a href="/Nandana_P_Resume.pdf" className="btn-secondary" target="_blank" rel="noopener noreferrer">
              View CV <ExternalLink size={18} />
            </a>
            <a href="/Nandana_P_Resume.pdf" className="btn-secondary" download="Nandana_P_Resume.pdf">
              Download CV <Download size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
