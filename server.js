const express = require('express');
const path = require('path');
const { schemes, checkEligibility } = require('./data/schemes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── API: Check Eligibility ────────────────────────────────────────
app.post('/api/check-eligibility', (req, res) => {
  const { gender, age, income, occupation, category, education } = req.body;

  // Validate required fields
  if (!gender || age === undefined || income === undefined || !occupation || !category || !education) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const user = {
    gender: gender.trim().toLowerCase(),
    age: parseInt(age, 10),
    income: parseInt(income, 10),
    occupation: occupation.trim().toLowerCase(),
    category: category.trim().toLowerCase(),
    education: education.trim().toLowerCase()
  };

  // Filter eligible schemes
  const eligible = schemes.filter(scheme => checkEligibility(scheme, user));

  // Group by category
  const grouped = {};
  eligible.forEach(scheme => {
    if (!grouped[scheme.category]) grouped[scheme.category] = [];
    grouped[scheme.category].push(scheme);
  });

  res.json({
    total: eligible.length,
    schemes: grouped,
    user
  });
});

// ─── API: Get all schemes (for info) ────────────────────────────────
app.get('/api/schemes', (req, res) => {
  const grouped = {};
  schemes.forEach(s => {
    if (!grouped[s.category]) grouped[s.category] = [];
    grouped[s.category].push({ id: s.id, name: s.name, category: s.category });
  });
  res.json({ total: schemes.length, categories: Object.keys(grouped), grouped });
});

// ─── Serve frontend for any other route ─────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start Server ────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n✅  Welfare Checker running at: http://localhost:${PORT}\n`);
});
