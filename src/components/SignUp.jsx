import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './SignUp.css';

const SignUp = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [failureMessage, setFailureMessage] = useState('');
  const emotions = ['😊', '😌', '🧘', '💭', '🌟', '✨', '🦋', '🌸'];
  const [currentEmotion, setCurrentEmotion] = useState(0);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3
    }));
    setParticles(newParticles);

    const interval = setInterval(() => {
      setParticles(prev =>
        prev.map(particle => ({
          ...particle,
          y: particle.y <= -10 ? 110 : particle.y - particle.speed * 0.1
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = e => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEmotion(prev => (prev + 1) % emotions.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be 6+ characters';
    return newErrors;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSuccessMessage('');
    setFailureMessage('');
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const message = await response.text();
        setSuccessMessage(message || '🎉 Registered successfully! You can now log in.');
        setFormData({ name: '', email: '', password: '' });
      } else {
        const errorText = await response.text();
        if (errorText.toLowerCase().includes('user already exists')) {
          setFailureMessage('User already exists');
        } else {
          setFailureMessage(errorText || 'Registration failed');
        }
      }
    } catch (error) {
      setFailureMessage('Server error. Please try again later.');
    }

    setIsSubmitting(false);
  };

  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    return strength;
  };

  return (
    <div className="signup-wrapper">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: `${p.id * 0.2}s`
          }}
        />
      ))}

      <div className="orb orb-top" />
      <div className="orb orb-bottom" />

      <div className="signup-left">
        <div className="brand-container">
          <div className="brand-title">🧠 MindCare</div>
          <div className="brand-subtitle">Your journey to emotional wellness starts here</div>
          <div className="brand-emoji">{emotions[currentEmotion]}</div>
          <div className="brand-quote">"Every emotion tells a story. Let's write yours together."</div>
          <div className="twinkle-dots">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="dot" style={{ animationDuration: `${1 + i * 0.2}s` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="signup-right">
        <div
          className="form-card"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        >
          <div className="form-header">
            <h2>Create Account</h2>
            <p>Join MindCare to start journaling your emotions ✨</p>
          </div>

          <form onSubmit={handleSubmit} className="form-body">
            <div className={`input-group ${focusedField === 'name' ? 'focused' : ''}`}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField('')}
                placeholder="Your full name"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className={`input-group ${focusedField === 'email' ? 'focused' : ''}`}>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('')}
                placeholder="you@example.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className={`input-group ${focusedField === 'password' ? 'focused' : ''}`}>
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField('')}
                placeholder="••••••••"
              />
              {formData.password && (
                <div className="password-strength">
                  <div
                    className="strength-bar"
                    style={{
                      width: `${getPasswordStrength()}%`,
                      background:
                        getPasswordStrength() < 50
                          ? '#ef4444'
                          : getPasswordStrength() < 75
                          ? '#f59e0b'
                          : '#10b981'
                    }}
                  />
                </div>
              )}
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <div className="spinner-wrap">
                  <div className="spinner" />
                  Creating Account...
                </div>
              ) : (
                'Sign Up ✨'
              )}
            </button>

            {successMessage && (
              <div className="success-message">{successMessage}</div>
            )}

            {failureMessage && (
              <div className="failure-message">{failureMessage}</div>
            )}

            <p className="signin-redirect">
              Already have an account?{' '}
              <Link to="/signin" className="signin-link">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
