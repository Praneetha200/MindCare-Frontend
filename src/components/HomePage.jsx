import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Homepage.css';
import NavBar from './NavBar'; // ✅ Import NavBar

const Homepage = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const navigate = useNavigate();

  const quotes = [
    {
      text: "Your mental health is just as important as your physical health.",
      author: "Unknown"
    },
    {
      text: "Healing takes time, and asking for help is a courageous step.",
      author: "Mariska Hargitay"
    },
    {
      text: "You are not your illness. You have an individual story to tell.",
      author: "Julian Seifter"
    },
    {
      text: "Self-care is not selfish. It's essential.",
      author: "Unknown"
    },
    {
      text: "Progress, not perfection, is what we should strive for.",
      author: "Unknown"
    }
  ];

  const features = [
    {
      icon: "📝",
      title: "Daily Journaling",
      description: "Express your thoughts and emotions freely in a safe, private space designed for self-reflection."
    },
    {
      icon: "🧘",
      title: "Mindfulness Tools",
      description: "Access guided meditation, breathing exercises, and mindfulness techniques for better mental clarity."
    },
    {
      icon: "📊",
      title: "Mood Tracking",
      description: "Monitor your emotional patterns and identify triggers to better understand your mental health journey."
    },
    {
      icon: "💝",
      title: "Self-Care Reminders",
      description: "Gentle nudges to prioritize your wellbeing with personalized self-care activities and positive affirmations."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id^="animate-"]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleJournalClick = () => {
    navigate('/journal');
  };

  return (
    <div className="homepage">
      {/* ✅ NavBar added here */}
      <NavBar />

      {/* Floating Background Elements */}
      <div className="floating-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-circle circle-4"></div>
        <div className="floating-circle circle-5"></div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="logo-icon">🧠</span>
            Mindcare
          </div>
          <p className="tagline">Your Mental Wellness Companion</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to Your
              <span className="highlight"> Mental Wellness</span>
              <br />Journey
            </h1>
            <p className="hero-subtitle">
              Take a moment for yourself. Reflect, grow, and nurture your mind 
              in a safe and supportive environment designed just for you.
            </p>
            
            {/* Main Journal Button */}
            <button className="journal-button" onClick={handleJournalClick}>
              <span className="plus-icon">+</span>
              Make a Journal Entry
              <div className="button-glow"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Rotating Quotes Section */}
      <section className="quotes-section">
        <div className="container">
          <div className="quote-container">
            <div className="quote-content">
              <p className="quote-text">"{quotes[currentQuote].text}"</p>
              <p className="quote-author">— {quotes[currentQuote].author}</p>
            </div>
            <div className="quote-indicators">
              {quotes.map((_, index) => (
                <div 
                  key={index} 
                  className={`indicator ${index === currentQuote ? 'active' : ''}`}
                  onClick={() => setCurrentQuote(index)}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 id="animate-features" className={`section-title ${isVisible['animate-features'] ? 'visible' : ''}`}>
            How Mindcare Supports You
          </h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                id={`animate-feature-${index}`}
                className={`feature-card ${isVisible[`animate-feature-${index}`] ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Tips Section */}
      <section className="wellness-tips">
        <div className="container">
          <h2 id="animate-tips" className={`section-title ${isVisible['animate-tips'] ? 'visible' : ''}`}>
            Daily Wellness Reminders
          </h2>
          <div className="tips-grid">
            <div id="animate-tip-1" className={`tip-card ${isVisible['animate-tip-1'] ? 'visible' : ''}`}>
              <div className="tip-icon">🌱</div>
              <h3>Growth Mindset</h3>
              <p>Every challenge is an opportunity to learn and grow stronger.</p>
            </div>
            <div id="animate-tip-2" className={`tip-card ${isVisible['animate-tip-2'] ? 'visible' : ''}`}>
              <div className="tip-icon">💆‍♀️</div>
              <h3>Take Breaks</h3>
              <p>Regular breaks help reset your mind and boost productivity.</p>
            </div>
            <div id="animate-tip-3" className={`tip-card ${isVisible['animate-tip-3'] ? 'visible' : ''}`}>
              <div className="tip-icon">💙</div>
              <h3>Practice Gratitude</h3>
              <p>Focus on the positive aspects of your day, no matter how small.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Journey?</h2>
            <p>Your mental health matters. Take the first step towards better wellbeing today.</p>
            <button className="cta-button" onClick={handleJournalClick}>
              <span className="plus-icon">+</span>
              Start Writing Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-icon">🧠</span>
              Mindcare
            </div>
            <p>Supporting your mental wellness journey, one day at a time.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#support">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
