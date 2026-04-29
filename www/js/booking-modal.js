/**
 * Travellari — Booking Confirmation Modal
 * js/booking-modal.js
 *
 * Replaces direct WhatsApp href on all "Book Now" buttons.
 * Injects the modal HTML once, then reuses it.
 */

// ─── Config ──────────────────────────────────────────
const SHEETS_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec'; // replace with live URL

// ─── Inject Modal HTML ────────────────────────────────
(function injectModal() {
  if (document.getElementById('bm-overlay')) return;

  const html = `
  <canvas id="bm-confetti" aria-hidden="true"></canvas>

  <div id="bm-overlay" class="bm-overlay" role="dialog" aria-modal="true" aria-labelledby="bm-headline">
    <div class="bm-card" id="bm-card">
      <button class="bm-close" id="bm-close-btn" aria-label="Close booking modal">✕</button>

      <!-- ── Main booking form content ── -->
      <div id="bm-form-view">

        <!-- Header -->
        <div class="bm-header">
          <div class="bm-check-wrap">
            <div class="bm-check-pulse"></div>
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
              <circle class="bm-check-circle" cx="22" cy="22" r="20" />
              <polyline class="bm-check-tick" points="13,22 19,29 32,15" />
            </svg>
          </div>
          <h2 class="bm-headline" id="bm-headline">You're Almost In!</h2>
          <p class="bm-subtext">Review your trip details and confirm your spot.</p>
        </div>

        <!-- Trip summary -->
        <div class="bm-summary">
          <div class="bm-summary-item">
            <label>Trip</label>
            <span id="bm-s-trip">—</span>
          </div>
          <div class="bm-summary-item">
            <label>Date</label>
            <span id="bm-s-date">—</span>
          </div>
          <div class="bm-summary-item">
            <label>Activity</label>
            <span id="bm-s-activity">—</span>
          </div>
          <div class="bm-summary-item">
            <label>Difficulty</label>
            <span id="bm-s-difficulty">—</span>
          </div>
          <div class="bm-summary-item" style="grid-column:1/-1">
            <label>Price</label>
            <span id="bm-s-price" class="bm-price">—</span>
          </div>
        </div>

        <!-- Traveller info -->
        <div class="bm-traveller">
          <div class="bm-field">
            <label>Your Name</label>
            <input type="text" id="bm-user-name" readonly value="" placeholder="—" />
          </div>
          <div class="bm-field">
            <label>WhatsApp</label>
            <input type="text" id="bm-user-phone" readonly value="" placeholder="—" />
          </div>
        </div>

        <!-- Location input -->
        <div class="bm-location-wrap">
          <label for="confirm-location">Your Pickup Area *</label>
          <input
            type="text"
            id="confirm-location"
            placeholder="e.g. Koramangala, HSR Layout, Whitefield"
            autocomplete="off"
            maxlength="120"
          />
          <span id="location-error" style="color:red;font-size:0.75rem;"></span>
        </div>

        <!-- Instructions -->
        <div class="bm-instructions">
          <p>
            <strong>📋 Important Info</strong>
            🚐 Pickup at <b>6AM sharp</b> · 🪪 Carry a valid ID · 👟 Trekking shoes recommended
            · 🍽️ Stay &amp; food included · 💳 Full payment confirms your slot
            · ❌ No refunds within 48hrs · 💬 WhatsApp confirmation will be sent
            · ⚠️ Trip may cancel if batch doesn't fill
          </p>
        </div>

        <!-- Actions -->
        <div class="bm-actions">
          <button class="bm-btn-confirm" id="bm-confirm-btn">Confirm My Spot! →</button>
          <button class="bm-btn-back" id="bm-back-btn">Go Back</button>
        </div>
      </div>

      <!-- ── Success screen ── -->
      <div id="bm-success-view" class="bm-success">
        <span class="bm-success-emoji">🎉</span>
        <h2 class="bm-success-title" id="bm-success-title">You're In! 🎒</h2>
        <p class="bm-success-sub">
          Check your WhatsApp — confirmation is on its way. See you at pickup! 🚐
        </p>
        <div class="bm-success-recap" id="bm-success-recap"></div>
        <button class="bm-btn-more-trips" id="bm-more-trips-btn">View More Trips →</button>
      </div>

    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
  bindEvents();
})();

// ─── Current trip data ────────────────────────────────
let _currentTrip = null;

// ─── Open Modal ───────────────────────────────────────
function openConfirmModal(t) {
  _currentTrip = t;

  // Reset to form view
  document.getElementById('bm-form-view').style.display = '';
  const sv = document.getElementById('bm-success-view');
  sv.classList.remove('is-visible');

  // Fill trip summary
  document.getElementById('bm-s-trip').textContent     = t.trip;
  document.getElementById('bm-s-date').textContent     = t.date;
  document.getElementById('bm-s-activity').textContent = t.activity;
  document.getElementById('bm-s-price').textContent    = t.price + ' pp · all-in';

  // Difficulty badge
  const diffEl = document.getElementById('bm-s-difficulty');
  const d = (t.difficulty || '').toLowerCase();
  const badgeClass = d === 'easy' ? 'bm-diff-badge--easy'
                   : d === 'hard' ? 'bm-diff-badge--hard'
                   : 'bm-diff-badge--moderate';
  diffEl.innerHTML = `<span class="bm-diff-badge ${badgeClass}">${t.difficulty}</span>`;

  // Auto-fill user from localStorage
  try {
    const user = JSON.parse(localStorage.getItem('travellari_user')) || {};
    document.getElementById('bm-user-name').value  = user.name  || '';
    document.getElementById('bm-user-phone').value = user.phone || '';
  } catch(_) {}

  // Clear location + error
  document.getElementById('confirm-location').value = '';
  document.getElementById('location-error').textContent = '';

  // Open overlay
  const overlay = document.getElementById('bm-overlay');
  overlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  // Focus location field after animation
  setTimeout(() => {
    document.getElementById('confirm-location').focus();
  }, 350);
}

// ─── Close Modal ──────────────────────────────────────
function closeConfirmModal() {
  document.getElementById('bm-overlay').classList.remove('is-open');
  document.body.style.overflow = '';
  stopConfetti();
}

// ─── Confirm Booking ──────────────────────────────────
async function confirmBooking(t) {
  // 1. Read & validate location (id must be exactly 'confirm-location')
  const locInput = document.getElementById('confirm-location');
  const locErr   = document.getElementById('location-error');
  const loc      = (locInput ? locInput.value : '').trim();

  if (loc.length < 3) {
    locErr.textContent = 'Please enter your area (at least 3 characters)';
    if (locInput) {
      locInput.focus();
      locInput.style.borderColor = '#dc2626';
      setTimeout(() => { locInput.style.borderColor = ''; }, 2000);
    }
    return;
  }
  locErr.textContent = '';

  // 2. Read user from localStorage
  let user = { name: 'Guest', phone: 'Unknown' };
  try {
    user = JSON.parse(localStorage.getItem('travellari_user')) || user;
  } catch(_) {}

  // 3. Build payload — column order: Name · Phone · Location · Trip · Date · Price · Activity · Difficulty · Booked At
  const payload = {
    name:       user.name,
    phone:      user.phone,
    location:   loc,           // ← location explicitly included
    trip:       t.trip,
    date:       t.date,
    price:      t.price,
    activity:   t.activity,
    difficulty: t.difficulty,
    bookedAt:   new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  };

  // 4. POST to Google Sheets (fire-and-forget, no-cors)
  fetch(SHEETS_URL, {
    method:  'POST',
    mode:    'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload)
  }).catch(() => {}); // silent fail if Sheet not configured

  // 5. WhatsApp deep link — always wrap in encodeURIComponent to handle ₹, &, newlines etc.
  const location = loc;
  const tripDetails = { trip: t.trip, date: t.date, activity: t.activity, price: t.price };
  const message = encodeURIComponent(
    `Hi Travellari! Confirming my booking:\nName: ${user.name}\nPhone: ${user.phone}\nLocation: ${location}\nTrip: ${tripDetails.trip}\nDate: ${tripDetails.date}\nActivity: ${tripDetails.activity}\nPrice: ${tripDetails.price}\n\nPlease confirm my slot!`
  );
  window.open(`https://wa.me/917259354415?text=${message}`, '_blank');

  // 6. Persist booking to localStorage for bookings.html
  try {
    var existing = JSON.parse(localStorage.getItem('travellari_bookings') || '[]');
    existing.unshift({
      trip:       t.trip,
      date:       t.date,
      price:      t.price,
      activity:   t.activity,
      difficulty: t.difficulty,
      bookedAt:   new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    });
    localStorage.setItem('travellari_bookings', JSON.stringify(existing));
  } catch(_) {}


  // 7. Show success screen
  showSuccessScreen(user.name, t);
}

// ─── Success Screen ───────────────────────────────────
function showSuccessScreen(name, t) {
  // Hide form
  document.getElementById('bm-form-view').style.display = 'none';

  // Populate success
  document.getElementById('bm-success-title').textContent =
    `You're In, ${name}! 🎒`;

  const recap = document.getElementById('bm-success-recap');
  recap.innerHTML = `
    <div><label>Trip</label><span>${t.trip}</span></div>
    <div><label>Date</label><span>${t.date}</span></div>
    <div><label>Activity</label><span>${t.activity}</span></div>
    <div><label>Price</label><span style="color:#f4622a">${t.price}</span></div>
  `;

  const sv = document.getElementById('bm-success-view');
  sv.classList.add('is-visible');

  // Scroll card to top
  document.getElementById('bm-card').scrollTop = 0;

  // Launch confetti
  launchConfetti();
}

// ─── Bind Events ─────────────────────────────────────
function bindEvents() {
  const overlay = document.getElementById('bm-overlay');

  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeConfirmModal();
  });

  // Close button
  document.getElementById('bm-close-btn').addEventListener('click', closeConfirmModal);

  // Go Back button
  document.getElementById('bm-back-btn').addEventListener('click', closeConfirmModal);

  // Confirm button
  document.getElementById('bm-confirm-btn').addEventListener('click', () => {
    if (_currentTrip) confirmBooking(_currentTrip);
  });

  // View More Trips button
  document.getElementById('bm-more-trips-btn').addEventListener('click', () => {
    closeConfirmModal();
    // Scroll to trips section if it exists on the page
    const tripsSection = document.getElementById('upcoming-trips') || document.getElementById('trips-grid');
    if (tripsSection) {
      setTimeout(() => {
        tripsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    } else {
      window.location.href = 'trips.html';
    }
  });

  // Location input: clear error on type
  document.getElementById('confirm-location').addEventListener('input', () => {
    document.getElementById('location-error').textContent = '';
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeConfirmModal();
  });
}

// ─── Confetti Engine ──────────────────────────────────
let _confettiAnim = null;
const CONFETTI_COLORS = ['#f4622a','#1a3c2e','#fbbf24','#60a5fa','#a78bfa','#f472b6','#34d399'];

function launchConfetti() {
  const canvas = document.getElementById('bm-confetti');
  canvas.classList.add('is-active');
  const ctx = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 120 }, () => ({
    x:  Math.random() * canvas.width,
    y:  -Math.random() * canvas.height * 0.5,
    w:  6 + Math.random() * 8,
    h:  10 + Math.random() * 8,
    r:  Math.random() * Math.PI * 2,
    dr: (Math.random() - 0.5) * 0.2,
    vx: (Math.random() - 0.5) * 3,
    vy: 2 + Math.random() * 4,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    opacity: 1
  }));

  let frame = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;

    pieces.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.r  += p.dr;
      p.vy += 0.06; // gravity
      if (frame > 120) p.opacity = Math.max(0, p.opacity - 0.015);

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    const done = pieces.every(p => p.y > canvas.height + 20 || p.opacity <= 0);
    if (!done) {
      _confettiAnim = requestAnimationFrame(draw);
    } else {
      stopConfetti();
    }
  }

  if (_confettiAnim) cancelAnimationFrame(_confettiAnim);
  _confettiAnim = requestAnimationFrame(draw);
}

function stopConfetti() {
  if (_confettiAnim) {
    cancelAnimationFrame(_confettiAnim);
    _confettiAnim = null;
  }
  const canvas = document.getElementById('bm-confetti');
  if (canvas) {
    canvas.classList.remove('is-active');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// ─── Expose globally ──────────────────────────────────
window.openConfirmModal = openConfirmModal;
window.closeConfirmModal = closeConfirmModal;
