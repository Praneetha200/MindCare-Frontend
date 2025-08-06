import React, { useState, useEffect } from 'react';
import './JournalEntry.css';
import NavBar from './NavBar'; // ✅ Import NavBar

const JournalEntry = () => {
  const [entry, setEntry] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [hearts, setHearts] = useState([]);
  const [responseMessage, setResponseMessage] = useState('');

  const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const createHeart = () => ({
    id: Math.random(),
    left: Math.random() * 100,
    animationDelay: Math.random() * 2
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [...prev, createHeart()].slice(-5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = setTimeout(() => {
      setHearts(prev => prev.slice(1));
    }, 4000);
    return () => clearTimeout(cleanup);
  }, [hearts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!entry.trim()) return;

    try {
      const response = await fetch('http://localhost:8080/api/journal/journal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ content: entry })
      });

      const text = await response.text();
      if (response.ok) {
        setResponseMessage(`${selectedMood?.emoji || ''} ${text}`);
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setEntry('');
          setSelectedMood(null);
          setResponseMessage('');
        }, 5000);
      } else {
        setResponseMessage(`Error: ${text}`);
      }
    } catch (error) {
      setResponseMessage(`Error: ${error.message}`);
    }
  };

  const moodEmojis = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '😡', label: 'Angry' },
    { emoji: '😰', label: 'Fear' },
    { emoji: '😍', label: 'Loved' },
  ];

  return (
    <>
      {/* ✅ NavBar added at the top */}
      <NavBar />

      <div className="journal-container">
        <div className="floating-hearts">
          {hearts.map(heart => (
            <div
              key={heart.id}
              className="heart"
              style={{ left: `${heart.left}%`, animationDelay: `${heart.animationDelay}s` }}
            >
              💖
            </div>
          ))}
        </div>

        <div className="journal-card">
          <div className="journal-header">
            <h1 className="journal-title">My Sacred Space</h1>
            <p className="journal-subtitle">Pour your heart out, let your emotions flow freely</p>
            <div className="date-display">{getCurrentDate()}</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">How are you feeling today?</label>
              <div className="mood-icons">
                {moodEmojis.map((mood, index) => (
                  <span
                    key={index}
                    className={`mood-icon ${selectedMood?.label === mood.label ? 'selected' : ''}`}
                    onClick={() => setSelectedMood(mood)}
                    title={mood.label}
                  >
                    {mood.emoji}
                  </span>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ position: 'relative' }}>
              <label htmlFor="journal-entry" className="form-label">
                What's on your mind?
              </label>
              {selectedMood && (
                <span className="mood-display-emoji">
                  {selectedMood.emoji}
                </span>
              )}
              <textarea
                id="journal-entry"
                className="journal-textarea"
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
                placeholder="Dear journal, today I feel... ✨"
                disabled={isSubmitted}
              />
              <div className="character-count">
                {entry.length} characters
              </div>
            </div>

            <button
              type="submit"
              className="save-button"
              disabled={!entry.trim() || isSubmitted}
            >
              {isSubmitted ? '✨ Saved to Your Heart ✨' : '💖 Save My Thoughts 💖'}
            </button>
          </form>

          {responseMessage && (
            <div className="success-message">
              {responseMessage}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default JournalEntry;

