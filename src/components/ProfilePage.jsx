// Final Combined ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import './ProfilePage.css';
import axios from 'axios';

const ProfilePage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedSection, setSelectedSection] = useState('basic-info');
  const [userData, setUserData] = useState({});
  const [journalStats, setJournalStats] = useState({});
  const [emotionData, setEmotionData] = useState([]);
  const [personalNotes, setPersonalNotes] = useState('');
  const [savedNotes, setSavedNotes] = useState([]);
  const [noteMessage, setNoteMessage] = useState('');
  const [noteError, setNoteError] = useState('');
  const [streak, setStreak] = useState(0);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [userRes, statsRes, emotionRes, notesRes, streakRes] = await Promise.all([
        axios.get('http://localhost:8080/api/user/me', { headers }),
        axios.get('http://localhost:8080/api/journal/stats', { headers }),
        axios.get('http://localhost:8080/api/journal/emotion-distribution', { headers }),
        axios.get('http://localhost:8080/api/user/notes', { headers }),
        axios.get('http://localhost:8080/api/journal/streak', { headers })
      ]);

      const emotionColors = {
        love: '#e91e63',
        sadness: '#2196f3',
        anger: '#f44336',
        joy: '#ffc107',
        fear: '#9c27b0'
      };

      const coloredEmotionData = emotionRes.data.map(item => ({
        ...item,
        color: emotionColors[item.emotion.toLowerCase()] || '#4285f4'
      }));

      setUserData(userRes.data);
      setJournalStats(statsRes.data);
      setEmotionData(coloredEmotionData); // ✅ Set here only
      setSavedNotes(notesRes.data);
      setStreak(streakRes.data);

      console.log("🎯 Final emotion data set:", coloredEmotionData);
    } catch (err) {
      console.error('💥 Error loading profile data:', err);
    }
  };

  fetchData();
}, []); // Only once when component mounts


   
  useEffect(() => {
  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const response = await axios.get("http://localhost:8080/api/user/me", { headers });

      console.log("✅ Fetched user data:", response.data);
      setUserData(response.data);
    } catch (error) {
      console.error("❌ Error fetching user data:", error);
    }
  };

  fetchUserData();
}, []);
useEffect(() => {
  const fetchEmotionDistribution = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/journal/emotion-distribution', { headers });

      const emotionColors = {
        love: '#e91e63',
        sadness: '#2196f3',
        anger: '#f44336',
        joy: '#ffc107',
        fear: '#9c27b0'
      };

      const coloredData = response.data.map(item => ({
        ...item,
        color: emotionColors[item.emotion.toLowerCase()] || '#4285f4'
      }));

      setEmotionData(coloredData);
      console.log("🎯 Fetched and Set emotionData:", coloredData);

    } catch (err) {
      console.error('💥 Error fetching emotion distribution:', err);
    }
  };

  fetchEmotionDistribution();
}, []);
useEffect(() => {
  const fetchStreak = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/journal/streak', { headers });
      const data = await response.json();
      setStreak(data);
      console.log("🔥 Wellness Streak Fetched:", data);
    } catch (error) {
      console.error('Error fetching streak:', error);
    }
  };

  fetchStreak();
}, []);




  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleSaveNotes = async () => {
    if (!personalNotes.trim()) {
      setNoteError('Note content cannot be empty.');
      return;
    }
    try {
      const res = await axios.post('http://localhost:8080/api/user/save-note', { content: personalNotes }, { headers });
      const savedNote = { ...res.data };
      setSavedNotes([savedNote, ...savedNotes]);
      setPersonalNotes('');
      setNoteMessage('Note saved successfully ✅');
      setNoteError('');
      setTimeout(() => setNoteMessage(''), 3000);
    } catch (err) {
      console.error('Error saving note:', err);
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      await axios.delete(`http://localhost:8080/api/user/delete-note/${noteId}`, { headers });
      const refreshed = await axios.get("http://localhost:8080/api/user/notes", { headers });
      setSavedNotes(refreshed.data);
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordMessage('');
    setPasswordError('');
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }
    try {
      const res = await axios.post("http://localhost:8080/api/user/change-password", { currentPassword, newPassword, confirmPassword }, { headers });
      setPasswordMessage(res.data || "Password updated successfully");
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPasswordError(err.response?.data?.message || "Error changing password");
    }
  };

  const handleExportData = async (format) => {
    try {
      const response = await fetch(`http://localhost:8080/api/journal/export/${format}`, { headers });
      if (!response.ok) throw new Error('Export failed');
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = `journal_entries.${format}`;
      link.click();
    } catch (error) {
      console.error(`Error exporting as ${format}:`, error);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await axios.delete("http://localhost:8080/api/user/delete-account", { headers });
      setSuccessMessage("Account deleted successfully");
      localStorage.removeItem('token');
      setTimeout(() => window.location.href = '/', 1500);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || "Error deleting account");
    }
  };

const renderBasicInfo = () => (
  <div className="section-content">
    <div className="profile-header">
      <img src="/profile.jpg" alt="Profile" className="profile-picture" />
      <div className="profile-details">
        <h2>{userData?.name || 'User Name'}</h2>
        <p className="email">{userData?.email || 'user@example.com'}</p>
        <p className="joinDate">Member since: {userData?.joinDate || 'N/A'}</p>
      </div>
    </div>
  </div>
);


  const renderPersonalNotes = () => (
    <div className="section-content">
      <div className="notes-container">
        <textarea
          className="notes-textarea"
          placeholder="Write your personal notes, goals, or bio here..."
          value={personalNotes}
          onChange={(e) => setPersonalNotes(e.target.value)}
        />
        <button className="save-notes-btn" onClick={handleSaveNotes}>Save Notes</button>
        {noteMessage && <p className="success-message">{noteMessage}</p>}
        {noteError && <p className="error-message">{noteError}</p>}
      </div>

      <div className="saved-notes">
        <h4>Saved Notes</h4>
        {savedNotes.length === 0 ? (
          <p>No saved notes yet.</p>
        ) : (
          savedNotes.map((note) => {
            const noteText = note.content || note.note || 'No content';
            let displayTime = 'Invalid Date';
            try {
              const date = new Date(note.timestamp);
              displayTime = !isNaN(date.getTime()) ? date.toLocaleString('en-IN') : 'Invalid Date';
            } catch {
              displayTime = 'Invalid Date';
            }
            return (
              <div key={note.id} className="note-card">
                <div className="note-content">{noteText}</div>
                <div className="note-footer">
                  <span className="note-time">{displayTime}</span>
                  <button className="delete-note-btn" onClick={() => handleDeleteNote(note.id)}>🗑</button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
const renderWellnessStreak = () => (
  <div className="section-content streak-section">
    <h3>🏆 Your Current Streak</h3>
    <p>You’ve journaled for:</p>
    <p className="streak-number">{streak} day{streak !== 1 ? 's' : ''} 🔥</p>
    <p>Keep going — consistency brings clarity 💪</p>
  </div>
);


  const renderChangePassword = () => (
    <div className="section-content">
      <div className="password-container">
        <h3>Change Password</h3>
        <div className="password-form">
          <input type="password" placeholder="Current Password" className="password-input" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} />
          <input type="password" placeholder="New Password" className="password-input" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
          <input type="password" placeholder="Confirm New Password" className="password-input" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          <button className="password-btn" onClick={handlePasswordChange}>Update Password</button>
          {passwordMessage && <p className="success-message">{passwordMessage}</p>}
          {passwordError && <p className="error-message">{passwordError}</p>}
        </div>
      </div>
    </div>
  );

const renderExportData = () => (
  <div className="section-content">
    <div className="export-container">
      <h3>Export Your Journal Data</h3>
      <p>Download your complete journal history in your preferred format.</p>
      <div className="export-buttons">
        <button className="export-btn csv" onClick={() => handleExportData('csv')}>
          📊 Export as CSV
        </button>
        <button className="export-btn pdf" onClick={() => handleExportData('pdf')}>
          📄 Export as PDF
        </button>
      </div>
    </div>
  </div>
);


  const renderDeleteAccount = () => (
    <div className="section-content">
      <div className="danger-zone">
        <h3>Delete Account</h3>
        <p>Once you delete your account, there is no going back. Please be certain.</p>
        <button className="delete-btn" onClick={handleDeleteAccount}>🗑️ Delete Account</button>
        {successMessage && <p className="success-message">{successMessage}</p>}
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div>
  );
   const renderEmotionChart = () => {
  console.log("📊 Render EmotionChart — emotionData:", emotionData);

  if (!emotionData || emotionData.length === 0) {
    return (
      <div className="section-content">
        <h3>Emotion Distribution</h3>
        <p>No emotion data available yet. Start journaling to see your emotion patterns!</p>
      </div>
    );
  }

  const maxCount = Math.max(...emotionData.map(item => item.count));

  return (
    <div className="section-content">
      <h3>Emotion Distribution</h3>
      <div className="bar-chart">
        {emotionData.map((item, index) => (
          <div key={index} className="bar-item">
            <div className="bar-label">{item.emotion}</div>
            <div className="bar-container">
              <div
                className="bar"
                style={{
                  width: `${(item.count / maxCount) * 100}%`,
                  backgroundColor: item.color || '#4285f4',
                }}
              ></div>
            </div>
            <div className="bar-count">{item.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
};




  const menuItems = [
    { id: 'basic-info', icon: '👤', label: 'Basic Info' },
    { id: 'personal-notes', icon: '📝', label: 'Personal Notes' },
    { id: 'wellness-streak', icon: '🔥', label: 'Wellness Streak' },
    { id: 'change-password', icon: '🔒', label: 'Change Password' },
     { id: 'emotion-chart', icon: '📈', label: 'Emotion Chart' },
    { id: 'export-data', icon: '📤', label: 'Export Data' },
    { id: 'delete-account', icon: '❌', label: 'Delete Account' },
    { id: 'theme-toggle', icon: '🌙', label: 'Theme Toggle' }
  ];

  const renderContent = () => {
    switch (selectedSection) {
      case 'basic-info': return renderBasicInfo();
      case 'personal-notes': return renderPersonalNotes();
      case 'wellness-streak': return renderWellnessStreak();
      case 'change-password': return renderChangePassword();
      case 'emotion-chart': return renderEmotionChart();
      case 'export-data': return renderExportData();
      case 'delete-account': return renderDeleteAccount();
      default: return renderBasicInfo();
    }
  };

  return (
    <div className={`profile-page ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="sidebar">
        <div className="sidebar-header">
          <h1>Profile Settings</h1>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${selectedSection === item.id ? 'active' : ''}`}
              onClick={() => item.id === 'theme-toggle' ? toggleTheme() : setSelectedSection(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="main-content">
        <div className="content-header">
          <h2>{menuItems.find(item => item.id === selectedSection)?.label || 'Profile'}</h2>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default ProfilePage;






