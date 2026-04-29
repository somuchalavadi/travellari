import { useState, useEffect } from 'react';
import Header from '../components/Header';

export default function Profile({ onResetUser }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travellari_user');
      if (raw) setUser(JSON.parse(raw));
    } catch (_) {}
  }, []);

  function handleUpdate() {
    localStorage.removeItem('travellari_user');
    setUser(null);
    if (onResetUser) onResetUser();
  }

  const initials = user?.name
    ? user.name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <div className="page">
      <Header />
      <div className="profile-hero">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-name">{user?.name || 'Traveller'}</div>
        <div className="profile-phone">{user?.phone ? `+91 ${user.phone}` : 'Not set'}</div>
      </div>

      <div className="profile-actions">
        <button className="profile-action-btn" onClick={handleUpdate}>
          <div className="action-icon orange">✏️</div>
          <div className="action-label">Update Details</div>
          <div className="action-arrow">›</div>
        </button>

        <a
          className="profile-action-btn"
          href="https://wa.me/917259354415"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="action-icon green">💬</div>
          <div className="action-label">Contact Us →</div>
          <div className="action-arrow">›</div>
        </a>

        <button
          className="profile-action-btn"
          onClick={() => {
            localStorage.removeItem('travellari_bookings');
            alert('Bookings cleared.');
          }}
        >
          <div className="action-icon blue">🗑️</div>
          <div className="action-label">Clear Bookings</div>
          <div className="action-arrow">›</div>
        </button>
      </div>
    </div>
  );
}
