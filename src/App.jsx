import { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Trips from './pages/Trips';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import LoginModal from './components/LoginModal';

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);

  // 25s trigger — skip if user already exists
  useEffect(() => {
    if (localStorage.getItem('travellari_user')) return;
    const t = setTimeout(() => setShowModal(true), 25000);
    return () => clearTimeout(t);
  }, []);

  const handleModalClose = useCallback((name) => {
    setShowModal(false);
    if (name) {
      setToast(`Welcome, ${name}! 🎒`);
      setTimeout(() => setToast(null), 3000);
    }
  }, []);

  // Profile "Update Details" clears user → re-show modal next time
  const handleResetUser = useCallback(() => {
    const t = setTimeout(() => setShowModal(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <HashRouter>
      {showModal && <LoginModal onClose={handleModalClose} />}
      {toast && <div className="toast">{toast}</div>}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/profile" element={<Profile onResetUser={handleResetUser} />} />
      </Routes>

      <BottomNav />
    </HashRouter>
  );
}
