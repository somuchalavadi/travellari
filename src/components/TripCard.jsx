import { SHEETS_URL, WA_NUMBER } from '../data/trips';

const DIFF_CLASS = { Easy: 'easy', Moderate: 'moderate', Hard: 'hard' };

export default function TripCard({ trip }) {
  const { name, date, price, activity, difficulty, slots, totalSlots, image } = trip;
  const filledPct = Math.round(((totalSlots - slots) / totalSlots) * 100);
  const diffClass = DIFF_CLASS[difficulty] || 'moderate';

  function handleBook() {
    // 1. Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('travellari_bookings') || '[]');
      existing.unshift({
        trip: name, date, price, activity, difficulty,
        bookedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      });
      localStorage.setItem('travellari_bookings', JSON.stringify(existing));
    } catch (_) {}

    // 2. Get user info
    let user = { name: 'Guest', phone: 'Unknown' };
    try { user = JSON.parse(localStorage.getItem('travellari_user')) || user; } catch (_) {}

    // 3. POST to Sheets
    fetch(SHEETS_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'booking', name: user.name, phone: user.phone, trip: name, date, price, activity, difficulty }),
    }).catch(() => {});

    // 4. Open WhatsApp
    const msg = encodeURIComponent(
      `Hi Travellari! Booking: ${name} | ${date} | ${price}\nName: ${user.name}\nPhone: ${user.phone}`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  }

  return (
    <article className="trip-card">
      <img className="trip-card-img" src={image} alt={name} loading="lazy" />
      <div className="trip-card-body">
        <div className="trip-card-name">{name}</div>
        <div className="trip-card-activity">{activity}</div>
        <div className="trip-card-meta">
          <span className="meta-pill">{date}</span>
          <span className={`meta-pill ${diffClass}`}>{difficulty}</span>
          <span className="meta-pill">{slots} slots left</span>
        </div>
        <div className="slot-bar-wrap">
          <div className="slot-label">Batch filling up</div>
          <div className="slot-bar">
            <div className="slot-fill" style={{ width: `${filledPct}%` }} />
          </div>
        </div>
      </div>
      <div className="trip-card-footer">
        <div className="trip-price">
          {price} <small>pp · all-in</small>
        </div>
        <button className="btn-book" onClick={handleBook}>
          Book Now →
        </button>
      </div>
    </article>
  );
}
