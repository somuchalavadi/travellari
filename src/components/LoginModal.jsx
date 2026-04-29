import { useState } from 'react';
import { SHEETS_URL } from '../data/trips';

export default function LoginModal({ onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameErr, setNameErr] = useState('');
  const [phoneErr, setPhoneErr] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    let ok = true;
    if (name.trim().length < 2) { setNameErr('Enter at least 2 characters'); ok = false; }
    else setNameErr('');
    if (!/^\d{10}$/.test(phone.trim())) { setPhoneErr('Enter a valid 10-digit phone number'); ok = false; }
    else setPhoneErr('');
    return ok;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const n = name.trim();
    const p = phone.trim();

    // POST to Sheets
    fetch(SHEETS_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'lead', name: n, phone: p,
        page: window.location.href,
        status: 'Logged In — No Booking Yet',
      }),
    }).catch(() => {});

    // Save user
    localStorage.setItem('travellari_user', JSON.stringify({ name: n, phone: p }));
    setLoading(false);
    onClose(n); // pass name for toast
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-badge" />
        <div className="modal-title" id="modal-title">Join the Tribe 🏕️</div>
        <div className="modal-sub">
          Tell us who you are — we'll keep your spot ready and send trip updates on WhatsApp.
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-field">
            <label htmlFor="ml-name">Your Name</label>
            <input
              id="ml-name"
              className="modal-input"
              type="text"
              placeholder="e.g. Arjun Sharma"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={60}
              autoComplete="name"
            />
            {nameErr && <div className="modal-error">{nameErr}</div>}
          </div>
          <div className="modal-field">
            <label htmlFor="ml-phone">WhatsApp Number</label>
            <input
              id="ml-phone"
              className="modal-input"
              type="tel"
              placeholder="10-digit number"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              autoComplete="tel"
              inputMode="numeric"
            />
            {phoneErr && <div className="modal-error">{phoneErr}</div>}
          </div>
          <button className="modal-btn" type="submit" disabled={loading}>
            {loading ? 'Saving...' : "Let's Go →"}
          </button>
        </form>
      </div>
    </div>
  );
}
