import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { TRIPS } from '../data/trips';

const FEATURED = TRIPS[0]; // Coorg

const REVIEWS = [
  { text: '"Came alone. Left with 9 friends. Still WhatsApp-ing every day. That\'s Travellari."', name: 'Arjun S.', trip: 'Chikmagalur Sunrise Camp', init: 'A' },
  { text: '"I was so done with the city. Two days in Coorg and my whole head rearranged itself."', name: 'Priya M.', trip: 'Coorg Coffee Trail', init: 'P' },
  { text: '"Zero planning, zero stress. Just showed up at 5am and everything was sorted. Magic."', name: 'Rohit K.', trip: 'Nandi Hills Dawn Cycle', init: 'R' },
  { text: '"Best ₹3k I\'ve spent. The Kudremukh trek completely wrecked me — in the best way."', name: 'Sneha V.', trip: 'Kudremukh Trek', init: 'S' },
];

const WWD = [
  { title: 'Batch Trips', sub: 'Never solo, never awkward', img: './assets/trip-trekking.jpg' },
  { title: 'Full Plan', sub: 'Stay, food, transport', img: './assets/trip-camping.jpg' },
  { title: 'Real Outdoors', sub: 'Hike, kayak, cycle', img: './assets/activity-trek.jpg' },
  { title: 'New People', sub: 'Strangers → squad', img: './assets/team.jpg' },
];

const HIW = [
  { n: '01', title: 'Pick a Trip', desc: 'Browse upcoming batches. Filter by difficulty, date, or vibe.' },
  { n: '02', title: 'Book Your Slot', desc: 'Pay your token. We confirm within 2 hours via WhatsApp.' },
  { n: '03', title: 'Just Show Up', desc: 'Pickup at 6AM. We handle everything from there.' },
  { n: '04', title: 'Make Memories', desc: 'New friends, new places. Same group chat forever.' },
];

export default function Home() {
  return (
    <div className="page">
      <Header />

      {/* FEATURED TRIP */}
      <section className="featured-section">
        <div className="featured-header">
          <span className="featured-label">Upcoming Trip</span>
          <Link to="/trips" className="featured-view-all">See All →</Link>
        </div>
        <div className="featured-card">
          <img className="featured-card-img" src={FEATURED.image} alt={FEATURED.name} />
          <div className="featured-card-body">
            <h2 className="featured-name">{FEATURED.name}</h2>
            <p className="featured-sub">{FEATURED.activity}</p>
            <div className="featured-row">
              <span className="featured-date">📅 {FEATURED.date}</span>
              <span className="featured-price">{FEATURED.price}</span>
            </div>
            <div className="featured-slots">
              {FEATURED.totalSlots - FEATURED.slots}/{FEATURED.totalSlots} slots filled
            </div>
            <Link to="/trips" className="featured-enroll">Enroll Now</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-strip">
        <div className="stat-item">
          <span className="stat-num">500+</span>
          <span className="stat-label">Travelers</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">40+</span>
          <span className="stat-label">Trips Done</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">12+</span>
          <span className="stat-label">Destinations</span>
        </div>
      </div>

      {/* WHAT WE DO */}
      <section className="section">
        <div className="section-label">What We Do</div>
        <div className="section-title">More Than Just<br />A Trip.</div>
        <div className="hscroll">
          {WWD.map(c => (
            <div className="wwd-card" key={c.title}>
              <img className="wwd-card-bg" src={c.img} alt={c.title} loading="lazy" />
              <div className="wwd-title">{c.title}</div>
              <div className="wwd-sub">{c.sub}</div>
            </div>
          ))}
        </div>
      </section>



      {/* REVIEWS */}
      <section className="section" style={{ background: '#1c1c1c', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="section-label">Real Talk</div>
        <div className="section-title light">They Said It<br />Better Than Us.</div>
        <div className="hscroll" style={{ paddingBottom: 4 }}>
          {REVIEWS.map(r => (
            <div className="review-card" key={r.name}>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-avatar">{r.init}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-trip">{r.trip}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-label">The Process</div>
        <div className="section-title">How It<br />Works.</div>
        {HIW.map(s => (
          <div className="hiw-step" key={s.n}>
            <div className="hiw-num">{s.n}</div>
            <div className="hiw-content">
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">Travell<span>ari</span></div>
        <p className="footer-tagline">
          Built by Bangaloreans tired of planning trips alone. Every weekend, strangers become a story.
        </p>
        <div className="footer-links">
          <Link to="/trips" className="footer-link">Upcoming Trips</Link>
          <Link to="/bookings" className="footer-link">My Bookings</Link>
          <Link to="/profile" className="footer-link">Profile</Link>
          <a href="https://wa.me/917259354415" className="footer-link" target="_blank" rel="noopener">WhatsApp Us</a>
        </div>
        <div className="footer-bottom">© 2025 Travellari · Escape the traffic. Keep the chai. ☕</div>
      </footer>
    </div>
  );
}
