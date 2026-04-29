import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('travellari_bookings');
      if (raw) setBookings(JSON.parse(raw));
    } catch (_) {}
  }, []);

  return (
    <div className="page">
      <Header />
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>Your confirmed batch trips</p>
      </div>

      <div style={{ padding: '1rem 1.2rem' }}>
        {bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎒</div>
            <div className="empty-title">No Trips Booked Yet!</div>
            <p className="empty-sub">
              Your confirmed batch trips will appear here.<br />
              Find a trip and lock your slot now.
            </p>
            <Link to="/trips" className="btn-cta">Find Your Batch →</Link>
          </div>
        ) : (
          bookings.map((b, i) => (
            <div className="booking-card" key={i}>
              <div className="booking-card-header">
                <div className="booking-trip-name">{b.trip}</div>
                <div className="booking-status">✅ Confirmed</div>
              </div>
              <div className="booking-body">
                <div className="booking-field">
                  <label>Date</label>
                  <span>{b.date}</span>
                </div>
                <div className="booking-field">
                  <label>Price</label>
                  <span className="price">{b.price}</span>
                </div>
                <div className="booking-field">
                  <label>Activity</label>
                  <span>{b.activity}</span>
                </div>
                <div className="booking-field">
                  <label>Difficulty</label>
                  <span>{b.difficulty}</span>
                </div>
                {b.bookedAt && (
                  <div className="booking-field" style={{ gridColumn: '1 / -1' }}>
                    <label>Booked On</label>
                    <span style={{ fontSize: '0.8rem' }}>{b.bookedAt}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
