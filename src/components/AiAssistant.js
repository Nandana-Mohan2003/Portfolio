"use client";

import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Volume2, VolumeX, Sparkles, RefreshCw } from "lucide-react";
import styles from "./AiAssistant.module.css";

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  const chatEndRef = useRef(null);

  // Set initial greeting on mount to prevent SSR hydration mismatch
  useEffect(() => {
    setMessages([
      {
        sender: "ai",
        text: "Hi there! I'm Nandana's AI assistant. Ask me anything about my skills, experience, projects, education, or how to contact me. You can also select one of the quick options below!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices();
        };
      }
    }
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Handle unmount cancel speech
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text) => {
    if (!voiceEnabled || typeof window === "undefined" || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // stop current speech
    
    // Clean markdown formatting before speaking
    const cleanText = text
      .replace(/[\#\*\_\[\]]/g, "") // remove MD symbols
      .replace(/[0-9]\.\s/g, "") // remove list numbers
      .replace(/\-\s/g, ""); // remove bullet dashes

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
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
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
    if (voiceEnabled && typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const getAiResponse = (query) => {
    const q = query.toLowerCase();

    // 1. General Intro / Who is Nandana
    if (q.includes("who") || q.includes("nandana") || q.includes("about") || q.includes("introduce") || q.includes("profile")) {
      return "Hi! I'm Nandana P, an entry-level IT professional and MCA graduate. I'm passionate about Python, Java, web technologies, and AI. I recently completed an internship in AI Web Development and graduated with a CGPA of 9.38. I love turning ideas into real, working applications!";
    }
    
    // 2. Projects
    if (q.includes("project") || q.includes("creation") || q.includes("work") || q.includes("built") || q.includes("stock") || q.includes("inventory") || q.includes("iris") || q.includes("graph")) {
      return "Here are some of my favourite projects!\n\n• **AI Stock Trading using RL**: I built an AI agent that predicts buy, sell, or hold decisions using PyTorch and Reinforcement Learning with PPO.\n\n• **Automated Inventory Control**: I developed a web app with real-time stock alerts and AI insights using React, Django, and SQL.\n\n• **ML Iris Classifier**: I created a flower classification model and deployed it with a Streamlit interface.\n\n• **Chromatic Graph Theory**: I implemented advanced graph coloring algorithms using NetworkX.";
    }

    // 3. Skills
    if (q.includes("skill") || q.includes("technology") || q.includes("language") || q.includes("database") || q.includes("python") || q.includes("java")) {
      return "Here are my technical skills!\n\n• **Languages**: I work with Python, Java, JavaScript, PHP, and C\n\n• **Web Technologies**: I'm experienced in React, HTML5, CSS3, and Bootstrap\n\n• **Databases**: I use SQL and MongoDB\n\n• **Tools**: I'm comfortable with Git/GitHub, Figma, MS Excel, Wix, and VS Code";
    }

    // 4. Internship / Experience
    if (q.includes("experience") || q.includes("intern") || q.includes("job") || q.includes("career") || q.includes("inamigos")) {
      return "I worked as an **AI Web Development Intern** at *InAmigos Foundation* in May 2026. During my internship, I contributed to 3+ AI-assisted web applications, collaborated with a team of 5+ developers, and improved application responsiveness by 30%!";
    }

    // 5. Education
    if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("mca") || q.includes("degree") || q.includes("study")) {
      return "Here's my education background!\n\n• **MCA (Master of Computer Applications)**: I studied at Nehru College of Engineering under APJ Abdul Kalam Technological University and scored a CGPA of **9.38** (2024–2026).\n\n• **B.Sc. Mathematics**: I did my bachelor's at St. Thomas College, Thrissur under the University of Calicut with a CGPA of **6.47** (2021–2024).";
    }

    // 6. Contact
    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("gmail") || q.includes("address") || q.includes("location") || q.includes("reach")) {
      return "You can reach me through any of these!\n\n• **Email**: npmkeralam@gmail.com\n\n• **Phone**: +91 8281792829\n\n• **Location**: Kerala\n\n• **LinkedIn**: linkedin.com/in/nandanapmohan\n\n• **GitHub**: github.com/Nandana-Mohan2003";
    }

    // 7. Certifications
    if (q.includes("cert") || q.includes("nptel") || q.includes("ibm") || q.includes("publication") || q.includes("paper")) {
      return "I'm proud of my certifications!\n\n• **Cloud Computing** from IIT Kharagpur (NPTEL)\n• **Introduction to LLMs** and **Prompt Engineering** from IBM\n• **Python Training** from IIT Bombay\n• **Ethical Hacking** certification\n• I also published a **Research Paper** in the International Journal of Novel Research and Development (IJNRD).";
    }

    // 8. Why Hire
    if (q.includes("hire") || q.includes("why")) {
      return "Why should you hire me? I have a strong academic record with a 9.38 CGPA in MCA, hands-on internship experience in AI web development, solid programming skills in Python, Java, and React, and I'm a quick learner who loves exploring cutting-edge technologies like Reinforcement Learning and Generative AI!";
    }

    // Default Fallback
    return "I'm not sure I understand that. You can ask me about my skills, projects, education, internship, or certifications, or choose one of the quick options below!";
  };

  const handleSendMessage = (textToSend) => {
    const msgText = textToSend || inputText;
    if (!msgText.trim()) return;

    // Add user message
    const userMsg = {
      sender: "user",
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Cancel speech on new message
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    // Simulate AI typing delay
    setTimeout(() => {
      const responseText = getAiResponse(msgText);
      const aiMsg = {
        sender: "ai",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
      speakText(responseText);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const suggestionChips = [
    "Who is Nandana P?",
    "Show me her projects",
    "What are her skills?",
    "Internship Experience",
    "Education & Grades",
    "How to contact her?"
  ];

  return (
    <>
      {/* Floating Action Button */}
      <button 
        className={`${styles.fab} ${isOpen ? styles.fabOpen : ""}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
          <span className={styles.fabPulse}>
            <Sparkles size={12} className={styles.sparkleIcon} />
            AI Agent
          </span>
        )}
      </button>

      {/* Chat Window Container */}
      <div className={`${styles.chatWindow} ${isOpen ? styles.windowOpen : ""}`}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.botProfile}>
            <div className={styles.botAvatar}>
              <Sparkles size={16} />
              <span className={styles.onlineStatus} />
            </div>
            <div>
              <h4 className={styles.botName}>Nandana's AI Agent</h4>
              <span className={styles.botSubtitle}>Online & Ready</span>
            </div>
          </div>
          
          <div className={styles.headerActions}>
            <button 
              className={`${styles.headerBtn} ${voiceEnabled ? styles.voiceActive : ""}`}
              onClick={toggleVoice}
              title={voiceEnabled ? "Mute replies" : "Speak replies"}
            >
              {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <button 
              className={styles.headerBtn} 
              onClick={() => setIsOpen(false)}
              title="Close chat"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Chat History */}
        <div className={styles.chatBody}>
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`${styles.messageRow} ${msg.sender === "user" ? styles.rowUser : styles.rowAi}`}
            >
              <div className={`${styles.bubble} ${msg.sender === "user" ? styles.bubbleUser : styles.bubbleAi}`}>
                <p className={styles.messageText}>{msg.text}</p>
                <span className={styles.msgTime}>{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className={`${styles.messageRow} ${styles.rowAi}`}>
              <div className={`${styles.bubble} ${styles.bubbleAi} ${styles.typingBubble}`}>
                <div className={styles.dotFlashing} />
                <div className={styles.dotFlashing} />
                <div className={styles.dotFlashing} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className={styles.suggestionsContainer}>
          <div className={styles.suggestionsScroll}>
            {suggestionChips.map((chip, idx) => (
              <button 
                key={idx} 
                className={styles.chip} 
                onClick={() => handleSendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className={styles.inputArea}>
          <input 
            type="text" 
            placeholder="Ask anything about Nandana..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            className={styles.inputField}
          />
          <button 
            onClick={() => handleSendMessage()} 
            className={styles.sendBtn}
            disabled={!inputText.trim()}
            aria-label="Send Message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
