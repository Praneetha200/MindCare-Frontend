import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import HomePage from './components/HomePage';
import JournalEntry from './components/JournalEntry';
import JournalHistory from './components/JournalHistory';
import Profile from './components/ProfilePage'; // ✅ Import Profile
import NavBar from './components/NavBar';

function AppContent() {
  const location = useLocation();

  const hideNavbar = location.pathname === '/signin' || location.pathname === '/signup' || location.pathname === '/';

  return (
    <>
      {!hideNavbar && <NavBar />}
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/journal" element={<JournalEntry />} />
        <Route path="/history" element={<JournalHistory />} />
        <Route path="/profile" element={<Profile />} /> {/* ✅ Added Profile Route */}
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

