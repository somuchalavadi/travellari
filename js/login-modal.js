/**
 * Travellari — Lead Capture Modal
 * Fires after 10 s on any page if user hasn't submitted name + phone yet.
 * On submit: POSTs to Google Sheets (no-cors), saves to localStorage,
 * closes the modal, and shows a welcome toast.
 */
(function () {
  'use strict';

  const LS_KEY    = 'travellari_user';
  const DELAY_MS  = 10000; // 10 seconds
  const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxvubh2v9PFVXsL1QJ-0mrHEa5V6Sug-gtCp0mnYZ1s-RARGBQFGkO8zk_7Qrp3YW9R/exec';

  /* ── Already submitted? Bail out immediately ─────────────── */
  if (localStorage.getItem(LS_KEY)) return;

  /* ── Inject modal HTML into <body> ──────────────────────── */
  const modalHTML = `
<div id="trav-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="trav-modal-headline">
  <div id="trav-modal-card">
    <span id="trav-modal-logo">Travell<span>ari</span></span>

    <h2 id="trav-modal-headline">You're 10 seconds away<br>from your next adventure.</h2>
    <p id="trav-modal-sub">Tell us who you are. We'll save your spot.</p>

    <form id="trav-modal-form" novalidate>
      <div class="trav-modal-field">
        <input
          type="text"
          id="trav-input-name"
          placeholder="Your name"
          autocomplete="given-name"
          inputmode="text"
          maxlength="60"
        />
        <p class="trav-modal-error" id="trav-err-name">Please enter at least 2 characters.</p>
      </div>

      <div class="trav-modal-field">
        <input
          type="tel"
          id="trav-input-phone"
          placeholder="Your WhatsApp number"
          autocomplete="tel"
          inputmode="numeric"
          maxlength="10"
        />
        <p class="trav-modal-error" id="trav-err-phone">Enter a valid 10-digit Indian number.</p>
      </div>

      <button type="submit" id="trav-modal-btn">Let's Go →</button>
    </form>

    <p id="trav-modal-fine">No spam. No calls. Just trip updates on WhatsApp.</p>
  </div>
</div>

<div id="trav-toast" role="status" aria-live="polite"></div>
`;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const overlay    = document.getElementById('trav-modal-overlay');
  const nameInput  = document.getElementById('trav-input-name');
  const phoneInput = document.getElementById('trav-input-phone');
  const nameErr    = document.getElementById('trav-err-name');
  const phoneErr   = document.getElementById('trav-err-phone');
  const form       = document.getElementById('trav-modal-form');
  const submitBtn  = document.getElementById('trav-modal-btn');
  const toast      = document.getElementById('trav-toast');

  /* ── Show modal after delay ──────────────────────────────── */
  setTimeout(() => {
    overlay.style.display = 'flex';
    void overlay.offsetWidth; // force reflow so transition fires
    overlay.classList.add('trav-modal--visible');
    setTimeout(() => nameInput.focus(), 420);
  }, DELAY_MS);

  /* ── Scroll lock helpers ─────────────────────────────────── */
  const lockScroll   = () => { document.body.style.overflow = 'hidden'; };
  const unlockScroll = () => { document.body.style.overflow = ''; };
  setTimeout(lockScroll, DELAY_MS);

  /* ── Phone — digits only ─────────────────────────────────── */
  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
  });

  /* ── Validation helpers ──────────────────────────────────── */
  function validateName() {
    const ok = nameInput.value.trim().length >= 2;
    nameInput.classList.toggle('trav-field--error', !ok);
    nameErr.classList.toggle('trav-error--show', !ok);
    return ok;
  }

  function validatePhone() {
    const ok = /^[6-9]\d{9}$/.test(phoneInput.value.trim());
    phoneInput.classList.toggle('trav-field--error', !ok);
    phoneErr.classList.toggle('trav-error--show', !ok);
    return ok;
  }

  nameInput.addEventListener('blur', validateName);
  phoneInput.addEventListener('blur', validatePhone);

  /* ── Close modal helper ──────────────────────────────────── */
  function closeLoginModal() {
    overlay.classList.add('trav-modal--hidden');
    overlay.classList.remove('trav-modal--visible');
    unlockScroll();
    setTimeout(() => overlay.remove(), 500);
  }

  /* ── Toast helper ────────────────────────────────────────── */
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('trav-toast--show');
    setTimeout(() => {
      toast.classList.remove('trav-toast--show');
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }

  /* ── Google Sheets submission ────────────────────────────── */
  async function submitForm(name, phone) {
    // Persist first — modal never blocks on network
    localStorage.setItem(LS_KEY, JSON.stringify({ name, phone }));

    try {
      await fetch(SHEETS_URL, {
        method:  'POST',
        mode:    'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type:   'lead',
          name:   name,
          phone:  phone,
          page:   window.location.href,
          status: 'Logged In — No Booking Yet'
        })
      });
    } catch (error) {
      console.error('Sheets submission error:', error);
    }

    closeLoginModal();
    showToast(`Welcome, ${name}! 🎒 Your adventure starts here.`);
  }

  /* ── Form submit ─────────────────────────────────────────── */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateName() | !validatePhone()) return; // | not || so both run

    const name  = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    // Show loading state on button
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Saving…';

    await submitForm(name, phone);

    // Button clean-up (modal is already gone, but just in case)
    submitBtn.disabled    = false;
    submitBtn.textContent = "Let's Go →";
  });

  /* ── Keyboard focus trap ─────────────────────────────────── */
  overlay.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = overlay.querySelectorAll(
      'input, button, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });
})();
