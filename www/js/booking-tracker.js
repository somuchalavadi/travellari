/**
 * Travellari — Booking Tracker
 * On every Book Now / Join Waitlist click:
 *   1. POST booking row  → Google Sheets
 *   2. POST lead update  → Google Sheets (status: "Booked — [trip]")
 *   3. window.open       → WhatsApp (reads href from the button itself)
 */
(function () {
  'use strict';

  const SHEETS_URL =
    'https://script.google.com/macros/s/AKfycbxvubh2v9PFVXsL1QJ-0mrHEa5V6Sug-gtCp0mnYZ1s-RARGBQFGkO8zk_7Qrp3YW9R/exec';

  /* ── Trip metadata keyed by button ID ───────────────────── */
  const TRIPS = {
    // index.html
    'book-coorg':         { trip: 'Coorg',        date: 'May 3–4',   price: '₹3,499', activity: 'Coffee Trail & River Rapids',    difficulty: 'Moderate' },
    'book-chikmagalur':   { trip: 'Chikmagalur',  date: 'May 10–11', price: '₹3,999', activity: 'Peak Hike & Sunrise Camp',       difficulty: 'Hard'     },
    'book-nandi':         { trip: 'Nandi Hills',  date: 'May 17–18', price: '₹2,499', activity: 'Dawn Cycle & Fog Run',           difficulty: 'Easy'     },
    // trips.html
    'book-coorg-trips':   { trip: 'Coorg',        date: 'May 3–4',   price: '₹3,499', activity: 'Coffee Trail & River Rapids',    difficulty: 'Moderate' },
    'book-chik-trips':    { trip: 'Chikmagalur',  date: 'May 10–11', price: '₹3,999', activity: 'Peak Hike & Sunrise Camp',       difficulty: 'Hard'     },
    'book-nandi-trips':   { trip: 'Nandi Hills',  date: 'May 17–18', price: '₹2,499', activity: 'Dawn Cycle & Fog Run',           difficulty: 'Easy'     },
    'waitlist-kudremukh': { trip: 'Kudremukh',    date: 'May 24–25', price: '₹4,299', activity: 'Grassland Trek & Waterfall Swim',difficulty: 'Hard'     },
    'book-sakle-trips':   { trip: 'Sakleshpur',   date: 'May 31',    price: '₹2,999', activity: 'Railway Cycle & Jungle Walk',    difficulty: 'Moderate' },
    'book-bheem-trips':   { trip: 'Bheemeshwari', date: 'Jun 7–8',   price: '₹3,799', activity: 'River Kayak & Cliff Camp',       difficulty: 'Moderate' },
  };

  /* ── Silent Sheets POST ──────────────────────────────────── */
  function post(body) {
    fetch(SHEETS_URL, {
      method:  'POST',
      mode:    'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    }).catch(function (err) { console.error('[booking-tracker]', err); });
  }

  /* ── Main bookTrip function ──────────────────────────────── */
  function bookTrip(t) {
    var raw  = localStorage.getItem('travellari_user');
    var user = raw ? JSON.parse(raw) : { name: 'Guest', phone: 'Unknown' };

    // 1. Booking row
    post({
      type:       'booking',
      name:       user.name,
      phone:      user.phone,
      trip:       t.trip,
      date:       t.date,
      price:      t.price,
      activity:   t.activity,
      difficulty: t.difficulty,
    });

    // 2. Lead status update
    post({
      type:   'lead',
      name:   user.name,
      phone:  user.phone,
      page:   window.location.href,
      status: 'Booked — ' + t.trip,
    });

    // 3. Open WhatsApp (URL comes from the button's href — nothing duplicated)
    window.open(t.whatsappUrl, '_blank');
  }

  /* ── Attach click listeners ──────────────────────────────── */
  function attachListeners() {
    Object.keys(TRIPS).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;

      el.addEventListener('click', function (e) {
        e.preventDefault();                          // stop native href nav
        var tripData = Object.assign({}, TRIPS[id]); // shallow copy
        tripData.whatsappUrl = el.getAttribute('href'); // read from element
        bookTrip(tripData);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachListeners);
  } else {
    attachListeners();
  }
})();
