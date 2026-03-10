/* ================================================================
   YojanaCheck – Frontend App Logic
   ================================================================ */

const CATEGORY_ORDER = ['Education', 'Agriculture', 'Health', 'Housing', 'Finance'];

// ── ELIGIBILITY CHECK ─────────────────────────────────────────────
async function checkEligibility() {
  const gender     = document.querySelector('input[name="gender"]:checked')?.value;
  const age        = document.getElementById('age').value.trim();
  const income     = document.getElementById('income').value.trim();
  const occupation = document.getElementById('occupation').value;
  const category   = document.getElementById('category').value;
  const education  = document.getElementById('education').value;

  // Validation
  const errEl = document.getElementById('formError');
  errEl.classList.add('hidden');

  if (!gender)           return showError('Please select your gender.');
  if (!age || isNaN(age) || +age < 0 || +age > 120)
    return showError('Please enter a valid age (0–120).');
  if (!income || isNaN(income) || +income < 0)
    return showError('Please enter a valid annual income (use 0 if no income).');
  if (!occupation)       return showError('Please select your occupation.');
  if (!category)         return showError('Please select your social category.');
  if (!education)        return showError('Please select your education level.');

  // Show loading
  const overlay = showLoading();
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;

  try {
    const res = await fetch('/api/check-eligibility', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        gender, age: +age, income: +income,
        occupation, category, education
      })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Server error. Please try again.');
    }

    const data = await res.json();
    renderResults(data);

  } catch (err) {
    showError(err.message || 'Could not connect to server. Make sure the server is running.');
  } finally {
    hideLoading(overlay);
    btn.disabled = false;
  }
}

// ── CACHED SCHEMES (for tab filtering) ───────────────────────────
let _cachedSchemes = null;

// ── RENDER RESULTS ────────────────────────────────────────────────
function renderResults(data) {
  const { total, schemes } = data;
  _cachedSchemes = schemes;

  // Show results section, hide form section
  document.getElementById('checker').classList.add('hidden');
  const resultsSection = document.getElementById('resultsSection');
  resultsSection.classList.remove('hidden');

  // Update banner
  document.getElementById('bannerCount').textContent = total;

  if (total === 0) {
    document.getElementById('schemesGrid').innerHTML = '';
    document.getElementById('noResults').classList.remove('hidden');
    document.getElementById('categoryTabs').innerHTML = '';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  document.getElementById('noResults').classList.add('hidden');

  // Build category tabs
  const tabsEl = document.getElementById('categoryTabs');
  const availableCats = CATEGORY_ORDER.filter(c => schemes[c] && schemes[c].length > 0);

  tabsEl.innerHTML = `
    <button class="tab-btn active" data-cat="all" onclick="filterCategory('all', this)">
      All <span style="font-size:11px;opacity:0.6;">(${total})</span>
    </button>
    ${availableCats.map(cat => `
      <button class="tab-btn" data-cat="${cat}" onclick="filterCategory('${cat}', this)">
        ${cat} <span style="font-size:11px;opacity:0.6;">(${schemes[cat].length})</span>
      </button>
    `).join('')}
  `;

  // Render all scheme cards
  renderCards(schemes, 'all');

  // Scroll to results
  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ── RENDER CARDS ─────────────────────────────────────────────────
function renderCards(schemesGrouped, activeCat) {
  const grid = document.getElementById('schemesGrid');

  let toRender = [];
  if (activeCat === 'all') {
    CATEGORY_ORDER.forEach(cat => {
      if (schemesGrouped[cat]) toRender.push(...schemesGrouped[cat]);
    });
  } else {
    toRender = schemesGrouped[activeCat] || [];
  }

  if (toRender.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);padding:32px 0;grid-column:1/-1;">No schemes in this category.</p>';
    return;
  }

  grid.innerHTML = toRender.map((s, i) => `
    <div class="scheme-card cat-${s.category}" style="animation-delay:${i * 40}ms">
      <div class="scheme-card-header">
        <span class="scheme-cat-badge">${s.category}</span>
        <h3 class="scheme-name">${escHtml(s.name)}</h3>
      </div>
      <div class="scheme-card-body">
        <p class="scheme-desc">${escHtml(s.shortDesc)}</p>
        <div class="scheme-benefit">
          <span class="benefit-label">Benefit</span>
          <span class="benefit-text">${escHtml(s.benefit)}</span>
        </div>
        <div class="scheme-tags">
          ${s.tags.map(t => `<span class="scheme-tag">${escHtml(t)}</span>`).join('')}
        </div>
      </div>
      <div class="scheme-card-footer">
        <span class="scheme-ministry">${escHtml(s.ministry)}</span>
        <a href="${s.portal}" target="_blank" rel="noopener noreferrer" class="apply-link">
          Apply Now ↗
        </a>
      </div>
    </div>
  `).join('');
}

// ── FILTER BY CATEGORY ────────────────────────────────────────────
function filterCategory(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (_cachedSchemes) renderCards(_cachedSchemes, cat);
}

// ── RESET FORM ────────────────────────────────────────────────────
function resetForm() {
  // Reset form values
  document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  document.getElementById('age').value = '';
  document.getElementById('income').value = '';
  document.getElementById('occupation').value = '';
  document.getElementById('category').value = '';
  document.getElementById('education').value = '';
  document.getElementById('formError').classList.add('hidden');

  // Show form, hide results
  document.getElementById('checker').classList.remove('hidden');
  document.getElementById('resultsSection').classList.add('hidden');
  _cachedSchemes = null;

  // Scroll to form
  setTimeout(() => {
    document.getElementById('checker').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

// ── UTILITIES ─────────────────────────────────────────────────────
function showError(msg) {
  const el = document.getElementById('formError');
  el.textContent = '⚠ ' + msg;
  el.classList.remove('hidden');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showLoading() {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = '<div class="loading-spinner"></div>';
  document.body.appendChild(overlay);
  return overlay;
}

function hideLoading(overlay) {
  if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
}

function escHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── ENTER KEY SUPPORT ─────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
    const checker = document.getElementById('checker');
    if (!checker.classList.contains('hidden')) {
      checkEligibility();
    }
  }
});
