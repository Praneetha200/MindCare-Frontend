import React, { useState, useEffect } from 'react';
import './JournalHistory.css';

const JournalHistory = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterEmotion, setFilterEmotion] = useState('all');

  const emotionConfig = {
    joy: { emoji: '😊', color: '#FFD700', bgColor: '#FFF9C4' },
    sadness: { emoji: '😢', color: '#4FC3F7', bgColor: '#E1F5FE' },
    love: { emoji: '💕', color: '#E91E63', bgColor: '#FCE4EC' },
    anger: { emoji: '😡', color: '#F44336', bgColor: '#FFEBEE' },
    fear: { emoji: '😰', color: '#9C27B0', bgColor: '#F3E5F5' }
  };

  useEffect(() => {
    fetchJournalEntries();
  }, []);

  const fetchJournalEntries = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      const response = await fetch('/api/journal/entries', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch journal entries');
      }

      const data = await response.json();
      console.log("📦 Journal Entries Loaded:", data);
      setEntries(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEntry = async (entryId) => {
    console.log("🧾 Deleting entry with ID:", entryId);

    if (!entryId) {
      console.error("❌ No entry ID provided");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this journal entry?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/journal/delete/${entryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete entry");

      setEntries(prev => prev.filter(entry => entry.id !== entryId));
      console.log("✅ Entry deleted successfully");
    } catch (err) {
      console.error("❌ Error deleting entry:", err.message);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
  };

  const filteredEntries = filterEmotion === 'all'
    ? entries
    : entries.filter(entry => entry.emotion === filterEmotion);

  const getEmotionCount = (emotion) =>
    entries.filter(entry => entry.emotion === emotion).length;

  if (loading) {
    return (
      <div className="journal-history">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your memories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="journal-history">
      <header className="history-header">
        <div className="header-content">
          <h1 className="main-title">📖 My Journal History ✨</h1>
          <p className="subtitle">Your emotional journey through time</p>
        </div>
      </header>

      <div className="emotion-stats">
        <h3>Emotion Overview</h3>
        <div className="stats-grid">
          {Object.entries(emotionConfig).map(([emotion, config]) => (
            <div
              key={emotion}
              className="stat-card"
              style={{ backgroundColor: config.bgColor, borderColor: config.color }}
            >
              <span className="stat-emoji">{config.emoji}</span>
              <span className="stat-count">{getEmotionCount(emotion)}</span>
              <span className="stat-label">{emotion}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Filter by Emotion</h3>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterEmotion === 'all' ? 'active' : ''}`}
            onClick={() => setFilterEmotion('all')}
          >
            All Entries
          </button>
          {Object.entries(emotionConfig).map(([emotion, config]) => (
            <button
              key={emotion}
              className={`filter-btn ${filterEmotion === emotion ? 'active' : ''}`}
              onClick={() => setFilterEmotion(emotion)}
              style={{
                backgroundColor: filterEmotion === emotion ? config.color : 'transparent',
                color: filterEmotion === emotion ? 'white' : config.color,
                borderColor: config.color
              }}
            >
              {config.emoji} {emotion}
            </button>
          ))}
        </div>
      </div>

      <div className="entries-container">
        {error && (
          <div className="error-message">
            <span>⚠️</span>
            <p>Error loading entries: {error}</p>
          </div>
        )}

        {filteredEntries.length === 0 ? (
          <div className="no-entries">
            <span className="no-entries-emoji">📝</span>
            <h3>No entries found</h3>
            <p>Start writing your first journal entry!</p>
          </div>
        ) : (
          <div className="entries-timeline">
            {filteredEntries.map((entry, index) => {
              const emotion = emotionConfig[entry.emotion];
              const { date, time } = formatDate(entry.timestamp);

              return (
                <div
                  key={entry.id}
                  className="entry-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="entry-header">
                    <div
                      className="emotion-indicator"
                      style={{ backgroundColor: emotion.bgColor, borderColor: emotion.color }}
                    >
                      <span className="emotion-emoji">{emotion.emoji}</span>
                    </div>
                    <div className="entry-meta">
                      <span className="entry-date">{date}</span>
                      <span className="entry-time">{time}</span>
                    </div>
                  </div>

                  <div className="entry-content">
                    <p>{entry.content}</p>
                  </div>

                 
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalHistory;


