import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    console.log('Profile clicked');
    setIsDropdownOpen(false);
    navigate('/profile'); // Uncomment if profile page is implemented
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    setIsDropdownOpen(false);
    // Clear auth tokens if needed
     localStorage.removeItem('token');
    navigate('/signin'); // Redirect to Sign In after logout
  };

  const ProfileIcon = () => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link to="/home" className="nav-link">Home</Link>
          </li>
            <li className="nav-item">
    <Link to="/journal" className="nav-link">Journal</Link> {/* ✅ New Journal Link */}
            </li>
          <li className="nav-item">
            <Link to="/history" className="nav-link">History</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <div className="profile-container">
          <div
            ref={profileRef}
            className="profile-icon"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            role="button"
            aria-haspopup="true"
            aria-expanded={isDropdownOpen}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setIsDropdownOpen(!isDropdownOpen);
              }
            }}
          >
            <ProfileIcon />
          </div>

          <div
            ref={dropdownRef}
            className={`dropdown ${isDropdownOpen ? 'show' : ''}`}
            role="menu"
          >
            <button className="dropdown-item" onClick={handleProfileClick}>Profile</button>
            <button className="dropdown-item" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

