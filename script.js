// ── Populate DOB Days ──
const daySelect = document.getElementById('dobDay');
for (let d = 1; d <= 31; d++) {
    const opt = document.createElement('option');
    opt.value = String(d).padStart(2, '0');
    opt.textContent = String(d).padStart(2, '0');
    daySelect.appendChild(opt);
}
daySelect.value = '05';

// ── Populate DOB Years ──
const yearSelect = document.getElementById('dobYear');
for (let y = 1950; y <= 2010; y++) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    yearSelect.appendChild(opt);
}
yearSelect.value = '1992';
document.getElementById('dobMonth').value = 'January';

// ── Verify Email Button ──
document.getElementById('verifyEmail').addEventListener('click', function () {
    const name = document.getElementById('candidateName').value.trim();
    if (!name) { alert('Please enter the candidate name first.'); return; }
    this.textContent = '✓ Verified';
    this.style.backgroundColor = '#4caf50';
});

// ── Verify Mobile Button ──
document.getElementById('verifyMobile').addEventListener('click', function () {
    const email = document.getElementById('emailAddress').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) { alert('Please enter a valid email address first.'); return; }
    this.textContent = '✓ Verified';
    this.style.backgroundColor = '#4caf50';
});

// ── Guardian Name validation ──
document.getElementById('guardianName').addEventListener('input', function () {
    const allowed = /^[a-zA-Z\s\)\-]{0,50}$/;
    if (!allowed.test(this.value)) this.value = this.value.slice(0, -1);
});

// ── Country → show/hide State ──
document.getElementById('country').addEventListener('change', function () {
    const stateRow = document.getElementById('state').closest('.form-row.form-row-full');
    if (stateRow) stateRow.style.display = (this.value === 'India' || this.value === '') ? 'grid' : 'none';
});

// ── Generate a random reference ID ──
function generateRefId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = 'APL-';
    for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
    return id;
}

// ── Confetti launcher ──
function launchConfetti() {
    const wrap = document.getElementById('confettiWrap');
    wrap.innerHTML = '';
    const colors = ['#f6c90e', '#2e6da4', '#e84393', '#43d66c', '#ff6b35', '#a855f7'];
    for (let i = 0; i < 48; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = Math.random() * 30 + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.width = (7 + Math.random() * 7) + 'px';
        piece.style.height = (7 + Math.random() * 7) + 'px';
        piece.style.animationDelay = (Math.random() * 0.6) + 's';
        piece.style.animationDuration = (1.0 + Math.random() * 0.8) + 's';
        wrap.appendChild(piece);
    }
}

// ── Show success overlay ──
function showSuccess() {
    document.getElementById('refId').textContent = generateRefId();
    const overlay = document.getElementById('successOverlay');
    overlay.classList.add('show');
    launchConfetti();
}

// ── Form submit handler ──
document.getElementById('personalDetailsForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic required-field check
    const name = document.getElementById('candidateName').value.trim();
    const email = document.getElementById('emailAddress').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
        document.getElementById('candidateName').focus();
        document.getElementById('candidateName').style.borderColor = '#e53e3e';
        setTimeout(() => document.getElementById('candidateName').style.borderColor = '', 2000);
        return;
    }
    if (!email || !emailRegex.test(email)) {
        document.getElementById('emailAddress').focus();
        document.getElementById('emailAddress').style.borderColor = '#e53e3e';
        setTimeout(() => document.getElementById('emailAddress').style.borderColor = '', 2000);
        return;
    }

    // Show success
    showSuccess();
});

// ── Close overlay on done button ──
document.getElementById('btnDone').addEventListener('click', function () {
    const overlay = document.getElementById('successOverlay');
    overlay.classList.remove('show');
    // Optional: reset form
    document.getElementById('personalDetailsForm').reset();
    daySelect.value = '05';
    document.getElementById('dobMonth').value = 'January';
    yearSelect.value = '1992';
});
