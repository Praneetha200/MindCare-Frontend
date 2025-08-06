import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignIn.css';

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
      particle.style.animationDelay = `${index * 0.5}s`;
    });
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'At least 6 characters required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  setIsLoading(true);
  setErrorMessage('');
  setSuccessMessage('');

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('token', data.token);
      setSuccessMessage(data.message || 'Login successful!');

      // ✅ Navigate to HomePage after 1.5 seconds
      setTimeout(() => navigate('/home'), 1500);
    } else {
      const err = await response.json();
      setErrorMessage(err.message || 'Invalid email or password');
    }
  } catch (error) {
    setErrorMessage('Server error. Please try again later.');
  }

  setIsLoading(false);
};


  return (
    <div className="auth-container">
      <div className="particles-container">
        {[...Array(20)].map((_, i) => <div key={i} className="particle" />)}
      </div>

      <div className="auth-image-section">
        <div className="logo-container">
          <h1 className="auth-logo">🧠 MindCare</h1>
        </div>
        <p className="auth-quote">"Track your emotions, one journal at a time."</p>
      </div>

      <div className="auth-form-section">
        <div className="form-container">
          <div className="form-header">
            <h2>Welcome Back</h2>
            <p className="form-subtitle">Continue your healing journey</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('')}
                placeholder="you@example.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className={`form-group ${focusedField === 'password' ? 'focused' : ''}`}>
              <label>Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <button type="button" className="forgot-password">
                Forgot Password?
              </button>
            </div>

            <button type="submit" className={`submit-button ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>

            {/* ✅ Success and Error Messages */}
            {successMessage && (
              <div className="success-message">{successMessage}</div>
            )}
            {errorMessage && (
              <div className="success-message" style={{ color: '#e11d48', backgroundColor: '#ffe4e6' }}>
                {errorMessage}
              </div>
            )}

            <p className="auth-link-text">
              Don’t have an account? <span className="auth-link" onClick={() => navigate('/signup')}>Sign Up</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
