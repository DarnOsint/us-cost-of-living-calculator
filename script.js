'use strict';

// ─── CITY DATA — 2025 MEDIANS ────────────────────────────────────────────────
const CITIES = {
  'new-york': {
    name: 'New York, NY',
    state: 'NY',
    stateAbbr: 'NY',
    index: 100,
    rent1br: 3500,
    rent2br: 4800,
    groceries: 550,
    utilities: 220,
    transitCost: 132,
    carCost: 900,
    transitNote: 'NYC MTA MetroCard unlimited: $132/mo',
    health: 450,
    childcare: 2200,
    entertainment: 350,
    stateTaxRate: 0.0685,          // NY marginal ~6.85% (bracket)
    hasNoStateTax: false,
  },
  'los-angeles': {
    name: 'Los Angeles, CA',
    state: 'CA',
    stateAbbr: 'CA',
    index: 89,
    rent1br: 2200,
    rent2br: 3100,
    groceries: 480,
    utilities: 190,
    transitCost: 150,
    carCost: 850,
    transitNote: 'LA Metro monthly pass: $100/mo (car recommended)',
    health: 420,
    childcare: 1900,
    entertainment: 300,
    stateTaxRate: 0.093,
    hasNoStateTax: false,
  },
  'chicago': {
    name: 'Chicago, IL',
    state: 'IL',
    stateAbbr: 'IL',
    index: 75,
    rent1br: 1600,
    rent2br: 2200,
    groceries: 400,
    utilities: 180,
    transitCost: 105,
    carCost: 750,
    transitNote: 'CTA Ventra unlimited 30-day: $105/mo',
    health: 380,
    childcare: 1600,
    entertainment: 250,
    stateTaxRate: 0.0495,
    hasNoStateTax: false,
  },
  'houston': {
    name: 'Houston, TX',
    state: 'TX',
    stateAbbr: 'TX',
    index: 62,
    rent1br: 1250,
    rent2br: 1650,
    groceries: 360,
    utilities: 200,
    transitCost: 80,
    carCost: 720,
    transitNote: 'METRO monthly pass: $80/mo (car strongly recommended)',
    health: 350,
    childcare: 1100,
    entertainment: 200,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'phoenix': {
    name: 'Phoenix, AZ',
    state: 'AZ',
    stateAbbr: 'AZ',
    index: 65,
    rent1br: 1350,
    rent2br: 1750,
    groceries: 370,
    utilities: 210,
    transitCost: 64,
    carCost: 730,
    transitNote: 'Valley Metro monthly: $64/mo (car essential)',
    health: 360,
    childcare: 1150,
    entertainment: 200,
    stateTaxRate: 0.025,
    hasNoStateTax: false,
  },
  'philadelphia': {
    name: 'Philadelphia, PA',
    state: 'PA',
    stateAbbr: 'PA',
    index: 74,
    rent1br: 1600,
    rent2br: 2100,
    groceries: 400,
    utilities: 175,
    transitCost: 96,
    carCost: 760,
    transitNote: 'SEPTA TrailPASS monthly: $96/mo',
    health: 375,
    childcare: 1500,
    entertainment: 240,
    stateTaxRate: 0.0307,
    hasNoStateTax: false,
  },
  'san-antonio': {
    name: 'San Antonio, TX',
    state: 'TX',
    stateAbbr: 'TX',
    index: 57,
    rent1br: 1100,
    rent2br: 1400,
    groceries: 330,
    utilities: 180,
    transitCost: 38,
    carCost: 700,
    transitNote: 'VIA monthly pass: $38/mo (car recommended)',
    health: 340,
    childcare: 1000,
    entertainment: 175,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'san-diego': {
    name: 'San Diego, CA',
    state: 'CA',
    stateAbbr: 'CA',
    index: 88,
    rent1br: 2150,
    rent2br: 3000,
    groceries: 460,
    utilities: 175,
    transitCost: 99,
    carCost: 820,
    transitNote: 'MTS monthly pass: $99/mo',
    health: 415,
    childcare: 1800,
    entertainment: 280,
    stateTaxRate: 0.093,
    hasNoStateTax: false,
  },
  'dallas': {
    name: 'Dallas, TX',
    state: 'TX',
    stateAbbr: 'TX',
    index: 64,
    rent1br: 1350,
    rent2br: 1750,
    groceries: 360,
    utilities: 190,
    transitCost: 96,
    carCost: 740,
    transitNote: 'DART monthly pass: $96/mo (car recommended)',
    health: 355,
    childcare: 1150,
    entertainment: 210,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'san-jose': {
    name: 'San Jose, CA',
    state: 'CA',
    stateAbbr: 'CA',
    index: 95,
    rent1br: 2800,
    rent2br: 3800,
    groceries: 520,
    utilities: 195,
    transitCost: 105,
    carCost: 880,
    transitNote: 'VTA monthly pass: $105/mo',
    health: 440,
    childcare: 2000,
    entertainment: 320,
    stateTaxRate: 0.093,
    hasNoStateTax: false,
  },
  'austin': {
    name: 'Austin, TX',
    state: 'TX',
    stateAbbr: 'TX',
    index: 71,
    rent1br: 1500,
    rent2br: 1950,
    groceries: 380,
    utilities: 185,
    transitCost: 41,
    carCost: 750,
    transitNote: 'Cap Metro monthly: $41/mo (car recommended)',
    health: 365,
    childcare: 1200,
    entertainment: 230,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'jacksonville': {
    name: 'Jacksonville, FL',
    state: 'FL',
    stateAbbr: 'FL',
    index: 58,
    rent1br: 1200,
    rent2br: 1550,
    groceries: 340,
    utilities: 175,
    transitCost: 65,
    carCost: 710,
    transitNote: 'JTA monthly pass: $65/mo',
    health: 345,
    childcare: 1000,
    entertainment: 180,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'fort-worth': {
    name: 'Fort Worth, TX',
    state: 'TX',
    stateAbbr: 'TX',
    index: 62,
    rent1br: 1250,
    rent2br: 1600,
    groceries: 345,
    utilities: 185,
    transitCost: 80,
    carCost: 720,
    transitNote: 'Trinity Metro monthly: $80/mo (car recommended)',
    health: 348,
    childcare: 1050,
    entertainment: 190,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'columbus': {
    name: 'Columbus, OH',
    state: 'OH',
    stateAbbr: 'OH',
    index: 60,
    rent1br: 1200,
    rent2br: 1550,
    groceries: 340,
    utilities: 165,
    transitCost: 62,
    carCost: 710,
    transitNote: 'COTA monthly pass: $62/mo',
    health: 345,
    childcare: 1050,
    entertainment: 185,
    stateTaxRate: 0.04,
    hasNoStateTax: false,
  },
  'charlotte': {
    name: 'Charlotte, NC',
    state: 'NC',
    stateAbbr: 'NC',
    index: 66,
    rent1br: 1450,
    rent2br: 1850,
    groceries: 360,
    utilities: 170,
    transitCost: 88,
    carCost: 730,
    transitNote: 'CATS monthly pass: $88/mo',
    health: 355,
    childcare: 1150,
    entertainment: 210,
    stateTaxRate: 0.0525,
    hasNoStateTax: false,
  },
  'seattle': {
    name: 'Seattle, WA',
    state: 'WA',
    stateAbbr: 'WA',
    index: 91,
    rent1br: 2300,
    rent2br: 3200,
    groceries: 490,
    utilities: 165,
    transitCost: 120,
    carCost: 860,
    transitNote: 'King County Metro monthly: $120/mo',
    health: 430,
    childcare: 1950,
    entertainment: 300,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'denver': {
    name: 'Denver, CO',
    state: 'CO',
    stateAbbr: 'CO',
    index: 76,
    rent1br: 1800,
    rent2br: 2400,
    groceries: 410,
    utilities: 165,
    transitCost: 114,
    carCost: 780,
    transitNote: 'RTD EcoPass monthly: $114/mo',
    health: 390,
    childcare: 1600,
    entertainment: 260,
    stateTaxRate: 0.044,
    hasNoStateTax: false,
  },
  'boston': {
    name: 'Boston, MA',
    state: 'MA',
    stateAbbr: 'MA',
    index: 92,
    rent1br: 2700,
    rent2br: 3600,
    groceries: 500,
    utilities: 200,
    transitCost: 90,
    carCost: 870,
    transitNote: 'MBTA monthly LinkPass: $90/mo',
    health: 430,
    childcare: 2000,
    entertainment: 310,
    stateTaxRate: 0.05,
    hasNoStateTax: false,
  },
  'nashville': {
    name: 'Nashville, TN',
    state: 'TN',
    stateAbbr: 'TN',
    index: 69,
    rent1br: 1700,
    rent2br: 2200,
    groceries: 370,
    utilities: 170,
    transitCost: 65,
    carCost: 750,
    transitNote: 'WeGo monthly pass: $65/mo (car recommended)',
    health: 362,
    childcare: 1200,
    entertainment: 225,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
  'miami': {
    name: 'Miami, FL',
    state: 'FL',
    stateAbbr: 'FL',
    index: 83,
    rent1br: 2100,
    rent2br: 2900,
    groceries: 450,
    utilities: 195,
    transitCost: 112,
    carCost: 830,
    transitNote: 'Miami-Dade Easy Card monthly: $112/mo',
    health: 405,
    childcare: 1700,
    entertainment: 280,
    stateTaxRate: 0,
    hasNoStateTax: true,
  },
};

// ─── FEDERAL TAX BRACKETS 2025 (single filer) ────────────────────────────────
const FEDERAL_BRACKETS = [
  { limit: 11925,  rate: 0.10  },
  { limit: 48475,  rate: 0.12  },
  { limit: 103350, rate: 0.22  },
  { limit: 197300, rate: 0.24  },
  { limit: 250525, rate: 0.32  },
  { limit: 626350, rate: 0.35  },
  { limit: Infinity, rate: 0.37 },
];

const STANDARD_DEDUCTION_2025 = 14600; // single filer
const FICA_RATE = 0.0765; // Social Security + Medicare (employee share)

// ─── HOUSEHOLD MULTIPLIERS ────────────────────────────────────────────────────
const HOUSEHOLD = {
  'single':   { rentMult: 1.0, grocMult: 1.0, healthMult: 1.0, childcare: 0, childCount: 0 },
  'couple':   { rentMult: 1.0, grocMult: 1.7, healthMult: 2.0, childcare: 0, childCount: 0 },
  'family-1': { rentMult: 1.0, grocMult: 2.2, healthMult: 3.0, childcare: 1, childCount: 1 },
  'family-2': { rentMult: 1.0, grocMult: 2.8, healthMult: 4.0, childcare: 2, childCount: 2 },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function fmt(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function pct(part, total) {
  return total === 0 ? '0.0%' : (part / total * 100).toFixed(1) + '%';
}

function calcFederalTax(grossIncome) {
  const taxable = Math.max(0, grossIncome - STANDARD_DEDUCTION_2025);
  let tax = 0;
  let prev = 0;
  for (const bracket of FEDERAL_BRACKETS) {
    if (taxable <= prev) break;
    const slice = Math.min(taxable, bracket.limit) - prev;
    tax += slice * bracket.rate;
    prev = bracket.limit;
  }
  return tax;
}

function calcStateTax(grossIncome, rate) {
  return grossIncome * rate;
}

function grossUpSalary(monthlyTakeHome, stateTaxRate) {
  // Binary search: find gross annual salary that nets monthlyTakeHome * 12
  const target = monthlyTakeHome * 12;
  let lo = target, hi = target * 3;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const fedTax = calcFederalTax(mid);
    const stateTax = calcStateTax(mid, stateTaxRate);
    const fica = mid * FICA_RATE;
    const net = mid - fedTax - stateTax - fica;
    if (net < target) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

function effectiveTaxRate(gross, stateTaxRate) {
  const fedTax = calcFederalTax(gross);
  const stateTax = calcStateTax(gross, stateTaxRate);
  const fica = gross * FICA_RATE;
  return (fedTax + stateTax + fica) / gross;
}

// ─── STATE ────────────────────────────────────────────────────────────────────
let currentCity = 'new-york';
let currentHousehold = 'single';
let lastResults = null;

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  populateCityDefaults();
  renderIndexTable();

  document.getElementById('city-select').addEventListener('change', function () {
    currentCity = this.value;
    populateCityDefaults();
    updateIndexBar();
    updatePrimaryCityLabel();
    const results = document.getElementById('results-section');
    if (!results.classList.contains('hidden')) calculate();
  });

  document.getElementById('household-type').addEventListener('change', function () {
    currentHousehold = this.value;
    populateCityDefaults();
    const results = document.getElementById('results-section');
    if (!results.classList.contains('hidden')) calculate();
  });

  document.getElementById('calculate-btn').addEventListener('click', calculate);

  document.getElementById('compare-btn').addEventListener('click', compareCities);

  // Copy buttons
  document.querySelectorAll('.btn-copy').forEach(btn => {
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(this.dataset.copy).then(() => {
        this.textContent = 'Copied!';
        this.classList.add('copied');
        setTimeout(() => {
          this.textContent = 'Copy';
          this.classList.remove('copied');
        }, 2000);
      });
    });
  });

  updateIndexBar();
  updatePrimaryCityLabel();
});

// ─── POPULATE DEFAULTS ────────────────────────────────────────────────────────
function populateCityDefaults() {
  const city = CITIES[currentCity];
  const hh   = HOUSEHOLD[currentHousehold];

  // Rent: 1br for single/couple, 2br for families
  const rent = hh.childCount > 0 ? city.rent2br : city.rent1br;
  document.getElementById('rent-tag').textContent =
    hh.childCount > 0 ? '2BR median' : '1BR median';

  document.getElementById('rent').value          = rent;
  document.getElementById('groceries').value     = Math.round(city.groceries * hh.grocMult);
  document.getElementById('utilities').value     = city.utilities;
  document.getElementById('transport').value     = city.transitCost;
  document.getElementById('health').value        = Math.round(city.health * hh.healthMult);
  document.getElementById('childcare').value     = city.childcare * hh.childcare;
  document.getElementById('student-loans').value = 300;
  document.getElementById('entertainment').value = city.entertainment;
  document.getElementById('savings').value       = 500;

  document.getElementById('transit-hint').textContent = city.transitNote;
}

// ─── INDEX BAR ────────────────────────────────────────────────────────────────
function updateIndexBar() {
  const idx = CITIES[currentCity].index;
  document.getElementById('cost-index-display').textContent = idx;
  document.getElementById('index-fill').style.width = Math.min(idx, 100) + '%';
}

function updatePrimaryCityLabel() {
  document.getElementById('compare-city-a').textContent = CITIES[currentCity].name;
}

// ─── CALCULATE ────────────────────────────────────────────────────────────────
function calculate() {
  const get = id => parseFloat(document.getElementById(id).value) || 0;

  const items = [
    { label: 'Rent / Mortgage',       value: get('rent') },
    { label: 'Groceries',             value: get('groceries') },
    { label: 'Utilities',             value: get('utilities') },
    { label: 'Transportation',        value: get('transport') },
    { label: 'Health Insurance',      value: get('health') },
    { label: 'Child Care',            value: get('childcare') },
    { label: 'Student Loans',         value: get('student-loans') },
    { label: 'Entertainment',         value: get('entertainment') },
    { label: 'Retirement Savings',    value: get('savings') },
  ];

  const total = items.reduce((s, i) => s + i.value, 0);
  const annual = total * 12;

  const city         = CITIES[currentCity];
  const grossSalary  = grossUpSalary(total, city.stateTaxRate);
  const effRate      = effectiveTaxRate(grossSalary, city.stateTaxRate) * 100;

  lastResults = { items, total, annual, grossSalary, city };

  // ── Summary numbers
  document.getElementById('total-monthly').textContent = fmt(total);
  document.getElementById('total-annual').textContent  = fmt(annual);
  document.getElementById('take-home').textContent     = fmt(total);
  document.getElementById('gross-salary').textContent  = fmt(grossSalary);
  document.getElementById('tax-note').textContent      =
    `Effective tax rate: ~${effRate.toFixed(1)}% ` +
    (city.hasNoStateTax ? '(no state income tax)' : `(fed + ${(city.stateTaxRate * 100).toFixed(2)}% ${city.stateAbbr} state tax + FICA)`);

  // ── Breakdown table
  const tbody = document.getElementById('breakdown-body');
  tbody.innerHTML = '';
  items.forEach(item => {
    if (item.value === 0) return;
    const tr = document.createElement('tr');
    const barW = Math.round(item.value / total * 120);
    tr.innerHTML = `
      <td>${item.label}</td>
      <td>${fmt(item.value)}</td>
      <td>${fmt(item.value * 12)}</td>
      <td>${pct(item.value, total)}<span class="pct-bar" style="width:${barW}px"></span></td>
    `;
    tbody.appendChild(tr);
  });

  // totals row
  const tfoot = document.createElement('tfoot');
  tfoot.innerHTML = `<tr>
    <td>Total</td>
    <td>${fmt(total)}</td>
    <td>${fmt(annual)}</td>
    <td>100%</td>
  </tr>`;
  document.querySelector('.breakdown-table').appendChild(tfoot);

  const section = document.getElementById('results-section');
  section.classList.remove('hidden');
  section.classList.add('fade-in');
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── CITY COMPARISON ──────────────────────────────────────────────────────────
function compareCities() {
  const bKey = document.getElementById('compare-city-b').value;
  if (!bKey) { alert('Please select a comparison city.'); return; }

  const aKey  = currentCity;
  const cityA = CITIES[aKey];
  const cityB = CITIES[bKey];

  const hh = HOUSEHOLD[currentHousehold];
  const rentKey = hh.childCount > 0 ? 'rent2br' : 'rent1br';

  const rows = [
    { label: 'Rent',           a: cityA[rentKey],                               b: cityB[rentKey] },
    { label: 'Groceries',      a: Math.round(cityA.groceries * hh.grocMult),   b: Math.round(cityB.groceries * hh.grocMult) },
    { label: 'Utilities',      a: cityA.utilities,                              b: cityB.utilities },
    { label: 'Transportation', a: cityA.transitCost,                            b: cityB.transitCost },
    { label: 'Health Ins.',    a: Math.round(cityA.health * hh.healthMult),    b: Math.round(cityB.health * hh.healthMult) },
    { label: 'Child Care',     a: cityA.childcare * hh.childcare,              b: cityB.childcare * hh.childcare },
    { label: 'Entertainment',  a: cityA.entertainment,                          b: cityB.entertainment },
    { label: 'Cost Index',     a: cityA.index,                                  b: cityB.index, isIndex: true },
  ];

  const totA = rows.slice(0, 7).reduce((s, r) => s + r.a, 0) + 300 + 500; // +loans +savings
  const totB = rows.slice(0, 7).reduce((s, r) => s + r.b, 0) + 300 + 500;

  const grossA = grossUpSalary(totA, cityA.stateTaxRate);
  const grossB = grossUpSalary(totB, cityB.stateTaxRate);

  rows.push({ label: 'Est. Monthly Budget', a: totA,   b: totB });
  rows.push({ label: 'Required Gross Salary (annual)', a: grossA, b: grossB });

  document.getElementById('col-a-head').textContent = cityA.name;
  document.getElementById('col-b-head').textContent = cityB.name;

  const tbody = document.getElementById('compare-body');
  tbody.innerHTML = '';

  rows.forEach(row => {
    const diff = row.b - row.a;
    const diffFmt = row.isIndex
      ? (diff >= 0 ? '+' : '') + diff
      : (diff >= 0 ? '+' : '') + fmt(Math.abs(diff)) * Math.sign(diff);
    const diffStr = row.isIndex
      ? (diff >= 0 ? `+${diff}` : `${diff}`)
      : (diff >= 0 ? `+${fmt(diff)}` : `-${fmt(Math.abs(diff))}`);
    const diffClass = diff > 0 ? 'diff-positive' : diff < 0 ? 'diff-negative' : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.label}</td>
      <td>${row.isIndex ? row.a : fmt(row.a)}</td>
      <td>${row.isIndex ? row.b : fmt(row.b)}</td>
      <td class="${diffClass}">${diffStr}</td>
    `;
    tbody.appendChild(tr);
  });

  const savingsOrCost = totA - totB;
  const salDiff       = grossB - grossA;
  const summaryEl     = document.getElementById('compare-summary');

  if (savingsOrCost > 0) {
    summaryEl.textContent =
      `Moving from ${cityA.name} to ${cityB.name} could save you approximately ${fmt(savingsOrCost)}/month ` +
      `(${fmt(savingsOrCost * 12)}/year). You would need ${fmt(Math.abs(salDiff))} ${salDiff > 0 ? 'more' : 'less'} in gross annual salary.`;
  } else {
    summaryEl.textContent =
      `Living in ${cityB.name} costs approximately ${fmt(Math.abs(savingsOrCost))} more per month than ${cityA.name} ` +
      `(${fmt(Math.abs(savingsOrCost) * 12)}/year). You would need ${fmt(Math.abs(salDiff))} more in gross annual salary.`;
  }

  const results = document.getElementById('compare-results');
  results.classList.remove('hidden');
  results.classList.add('fade-in');
}

// ─── INDEX TABLE ──────────────────────────────────────────────────────────────
function renderIndexTable() {
  const tbody = document.getElementById('index-body');
  const sorted = Object.entries(CITIES).sort((a, b) => b[1].index - a[1].index);

  sorted.forEach(([key, city]) => {
    const estBudget = city.rent1br + city.groceries + city.utilities +
      city.transitCost + city.health + city.entertainment + 300 + 500;

    let scoreClass = 'low';
    if (city.index >= 85) scoreClass = 'high';
    else if (city.index >= 70) scoreClass = 'mid';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${city.name}</td>
      <td>${city.stateAbbr}</td>
      <td><span class="index-score ${scoreClass}">${city.index}</span></td>
      <td>${fmt(city.rent1br)}</td>
      <td>${fmt(estBudget)}</td>
    `;
    tbody.appendChild(tr);
  });
}
