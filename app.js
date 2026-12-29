// ========================================
// LEGO Collection Value Tracker - App Logic
// ========================================

(function() {
  'use strict';

  // --- State ---
  let currentPage = 'collection'; // 'collection' or 'wishlist'
  let currentView = 'table';
  let currentSort = { key: 'num', dir: 'asc' };
  let activeThemeFilter = null;
  let activeConditionFilter = null;
  let activeEraFilter = null;
  let searchQuery = '';

  // Wishlist state
  let wishlistFilter = 'all';
  let wishlistSearch = '';

  // Minifigs state
  let minifigsFranchiseFilter = 'all';  // 'all' | 'Star Wars' | 'Harry Potter' | 'Lord of the Rings'
  let minifigsOwnedFilter = 'all';      // 'all' | 'owned' | 'need'
  let minifigsSearch = '';
  let minifigsSort = 'franchise';
  let minifigsSetFilter = 'all';         // 'all' | 'sets' (came with a set we own) | 'loose'
  // The cabinet figs (minifigs-data.js) plus every fig that came in a set we own (set-minifigs-data.js)
  // Minifigs logged with missing parts on a set (missing entries with fig: "<BrickLink id>")
  const FIGS_MISSING_PARTS = new Set(LEGO_DATA.sets.flatMap(s => (s.missing || []).filter(m => m.fig).map(m => m.fig)));
  const ALL_MINIFIGS = ((typeof MINIFIGS_DATA !== 'undefined' && MINIFIGS_DATA.minifigs) || [])
    .concat(typeof SET_MINIFIGS !== 'undefined' ? SET_MINIFIGS : []);

  // --- Computed data ---
  const sets = LEGO_DATA.sets.map(s => ({
    ...s,
    projectedValue: +(s.currentValue * Math.pow(1 + s.growth, 3)).toFixed(2),
    appreciation: s.currentValue - s.retail,
    appreciationPct: s.retail > 0 ? ((s.currentValue - s.retail) / s.retail * 100) : 0,
    // What we actually paid, when logged (paid: 0 means it was free, e.g. a gift with purchase)
    paid: typeof s.paid === 'number' ? s.paid : null,
    // Gain vs. what we paid (null when no purchase price is logged, or it was free)
    paidGainPct: typeof s.paid === 'number' && s.paid > 0 ? ((s.currentValue - s.paid) / s.paid * 100) : null,
    gainVsPaid: typeof s.paid === 'number' ? s.currentValue - s.paid : null,
    // BrickLink 6-month averages: new in a sealed box, and used
    bought: s.bought || null,
    valueNew: s.valueNew > 0 ? s.valueNew : null,
    valueUsed: s.valueUsed > 0 ? s.valueUsed : null
  }));

  // Sets we might be able to build from the bins but aren't sure we own (To Build page only)
  const possibleSets = (LEGO_DATA.possible || []).map(s => ({ ...s, paid: null, possible: true }));

  const summary = {
    totalSets: sets.length,
    totalRetail: sets.reduce((a, s) => a + s.retail, 0),
    totalCurrent: sets.reduce((a, s) => a + s.currentValue, 0),
    totalProjected: sets.reduce((a, s) => a + s.projectedValue, 0),
  };
  summary.totalPieces = sets.reduce((a, s) => a + s.pieces, 0);
  summary.appreciation = summary.totalCurrent - summary.totalRetail;
  summary.appreciationPct = (summary.appreciation / summary.totalRetail * 100);
  summary.projectedGrowth = summary.totalProjected - summary.totalCurrent;
  const paidSets = sets.filter(s => s.paid !== null);
  summary.paidCount = paidSets.length;
  summary.totalPaid = paidSets.reduce((a, s) => a + s.paid, 0);
  summary.paidSetsValue = paidSets.reduce((a, s) => a + s.currentValue, 0);

  // Theme stats
  const themeStats = {};
  LEGO_DATA.categories.forEach(cat => {
    const catSets = sets.filter(s => s.category === cat.key);
    themeStats[cat.key] = {
      count: catSets.length,
      value: catSets.reduce((a, s) => a + s.currentValue, 0),
      retail: catSets.reduce((a, s) => a + s.retail, 0),
    };
  });

  // --- Utility ---
  function fmt(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  function fmtFull(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function pct(n) {
    return (n >= 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  // Status badge text and class; fully reviewed sets waiting on parts show that instead of their condition
  function conditionBadge(s, style) {
    const waiting = s.needsParts && !s.review;
    const cls = waiting ? 'needs-parts' : getConditionClass(s.condition);
    const label = waiting ? 'Waiting on Parts' : s.condition;
    return `<span class="condition-badge ${cls}"${style ? ` style="${style}"` : ''}>${label}</span>`;
  }

  function getConditionClass(c) {
    if (c.includes('Built')) return 'built';
    if (c.includes('Building')) return 'building';
    if (c === 'To Build') return 'to-build';
    if (c.includes('Way')) return 'on-the-way';
    return 'used';
  }

  function getGrowthClass(g) {
    if (g >= 0.08) return 'high';
    if (g >= 0.05) return 'medium';
    return 'low';
  }

  function getCategoryColor(catKey) {
    const cat = LEGO_DATA.categories.find(c => c.key === catKey);
    return cat ? cat.color : '#888';
  }

  function getCategoryIcon(catKey) {
    const cat = LEGO_DATA.categories.find(c => c.key === catKey);
    return cat ? cat.icon : '';
  }

  function getCategoryLabel(catKey) {
    const cat = LEGO_DATA.categories.find(c => c.key === catKey);
    return cat ? cat.label : catKey;
  }

  // --- Filter & Sort ---
  function getFilteredSets() {
    let result = [...sets];
    if (activeThemeFilter) {
      result = result.filter(s => s.category === activeThemeFilter);
    }
    if (activeConditionFilter) {
      result = result.filter(s => s.condition === activeConditionFilter);
    }
    if (activeEraFilter) {
      result = result.filter(s => eraOf(s) === activeEraFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.setNumber.toLowerCase().includes(q) ||
        s.theme.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        String(s.year).includes(q)
      );
    }
    return result;
  }

  function sortSets(arr) {
    const { key, dir } = currentSort;
    const mult = dir === 'asc' ? 1 : -1;

    return arr.sort((a, b) => {
      let va = a[key], vb = b[key];
      // Sets without a value (e.g. no purchase price logged) always sort last
      if (va === null || vb === null) return (va === null) - (vb === null);
      if (typeof va === 'string') {
        return mult * va.localeCompare(vb);
      }
      return mult * (va - vb);
    });
  }

  // --- Render Stats ---
  // What a set is worth as a complete used copy (falls back to its value when no used price yet)
  function usedValue(s) {
    return typeof s.valueUsed === 'number' ? s.valueUsed : s.currentValue;
  }

  function renderStats() {
    const grid = document.getElementById('statsGrid');
    const totalUsed = sets.reduce((a, s) => a + usedValue(s), 0);
    const paidSets = sets.filter(s => typeof s.paid === 'number');
    const paidTotal = paidSets.reduce((a, s) => a + s.paid, 0);
    const paidWorth = paidSets.reduce((a, s) => a + usedValue(s), 0);
    const gain = paidWorth - paidTotal;
    const gainPct = paidTotal > 0 ? gain / paidTotal * 100 : 0;
    const sign = gain >= 0 ? '+' : '−';
    const cards = [
      { label: 'Total Sets', value: summary.totalSets, sub: summary.totalPieces.toLocaleString() + ' pieces combined' },
      { label: 'What We Paid', value: fmt(paidTotal), sub: `${paidSets.length} of ${summary.totalSets} sets logged` },
      { label: 'Value (Used)', value: fmt(totalUsed), cls: 'accent',
        sub: `complete, used &middot; <span class="${gain >= 0 ? 'gain-up' : 'gain-down'}">${sign}${fmt(Math.abs(gain))} (${sign}${Math.abs(gainPct).toFixed(0)}%)</span> vs what we paid` }
    ];

    grid.innerHTML = cards.map(c => `
      <div class="stat-card">
        <div class="stat-label">${c.label}</div>
        <div class="stat-value ${c.cls || ''}">${c.value}</div>
        <div class="stat-sub">${c.sub}</div>
      </div>
    `).join('');
  }

  // --- Eras: the three stretches when we bought sets ---
  // Purchase date when we have one, otherwise the set's release year.
  const RECENT_START = '2025-09-01';
  function eraOf(s) {
    if (s.year < 2000) return 'childhood';
    if (s.bought) return s.bought >= RECENT_START ? 'recent' : 'middle';
    return s.year >= 2024 ? 'recent' : 'middle';
  }
  const ERAS = [
    { key: 'childhood', title: "Alex's childhood", icon: '<svg class="era-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="#f2c9a0"/><circle cx="4.4" cy="13.5" r="1.6" fill="#e8b88d"/><circle cx="19.6" cy="13.5" r="1.6" fill="#e8b88d"/><path d="M4.2 12.2C3.8 7 7.4 3.8 12 3.8s8.4 3.1 7.8 8.4c-.9-1.6-2.3-2.7-4-3.2-1.1 1-3.4 1.6-5.6 1.4-1.9-.2-3.3-.8-4 0-.9.6-1.5 1-2 1.8z" fill="#7a4a24"/><circle cx="9.2" cy="13.6" r="1" fill="#3b2a1e"/><circle cx="14.8" cy="13.6" r="1" fill="#3b2a1e"/><path d="M9.4 16.9q2.6 2 5.2 0" stroke="#3b2a1e" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>' },
    { key: 'middle', title: 'The 2010s', icon: '📦' },
    { key: 'recent', title: 'Since late 2025', icon: '🆕' }
  ];

  function eraSubtitle(key, list) {
    const years = list.map(s => s.year);
    const span = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : '';
    if (key === 'childhood') return `Classic sets from ${span}`;
    if (key === 'middle') {
      const bought = list.filter(s => s.bought).map(s => +s.bought.slice(0, 4));
      return bought.length
        ? `Sets from ${span}, mostly bought ${Math.min(...bought)}–${Math.max(...bought)}`
        : `Sets from ${span}`;
    }
    return 'Everything bought since fall 2025';
  }

  function renderEras() {
    const el = document.getElementById('erasGrid');
    if (!el) return;
    const MAX_THUMBS = 12;
    el.innerHTML = ERAS.map(e => {
      const list = sets.filter(s => eraOf(s) === e.key);
      const value = list.reduce((a, s) => a + usedValue(s), 0);
      const paidList = list.filter(s => typeof s.paid === 'number');
      const paid = paidList.reduce((a, s) => a + s.paid, 0);
      // Newest purchases first for the recent era, most valuable first otherwise
      const shown = [...list].sort(e.key === 'recent'
        ? (a, b) => (b.bought || String(b.year)).localeCompare(a.bought || String(a.year)) || b.currentValue - a.currentValue
        : (a, b) => b.currentValue - a.currentValue);
      const thumbs = shown.slice(0, MAX_THUMBS).map(s => {
        const img = setCatalogId(s.setNumber) || s.setNumber.replace(/-.*/, '') + '-1';
        return `<div class="era-thumb ph-clickable" data-set="${s.setNumber}" title="${s.name.replace(/"/g, '&quot;')} (${s.setNumber})">
          <div class="era-thumb-img"><img src="https://images.brickset.com/sets/images/${img}.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'"></div>
          <div class="era-thumb-name">${s.name}</div>
        </div>`;
      }).join('');
      const more = list.length > MAX_THUMBS
        ? `<button class="era-more" data-era="${e.key}">+${list.length - MAX_THUMBS} more</button>` : '';
      return `<div class="era-card${activeEraFilter === e.key ? ' active' : ''}" data-era="${e.key}">
        <div class="era-head">
          <div>
            <div class="era-title">${e.icon} ${e.title}</div>
            <div class="era-sub">${eraSubtitle(e.key, list)}</div>
          </div>
          <button class="era-filter" data-era="${e.key}">${activeEraFilter === e.key ? 'Showing ✓' : 'Show in list'}</button>
        </div>
        <div class="era-stats">
          <span><b>${list.length}</b> sets</span>
          <span><b>${fmt(value)}</b> value</span>
          ${paidList.length ? `<span><b>${fmt(paid)}</b> paid${paidList.length < list.length ? ` <small>(${paidList.length} logged)</small>` : ''}</span>` : ''}
          ${paidList.length ? (() => {
            // Gain only compares sets with a purchase price logged
            const worth = paidList.reduce((a, s) => a + usedValue(s), 0);
            const gain = worth - paid;
            const pctGain = paid > 0 ? gain / paid * 100 : 0;
            const cls = gain >= 0 ? 'up' : 'down';
            return `<span class="era-gain ${cls}" title="Those ${paidList.length} sets are worth ${fmt(worth)} now vs ${fmt(paid)} paid"><b>${gain >= 0 ? '+' : '−'}${fmt(Math.abs(gain))}</b> (${gain >= 0 ? '+' : '−'}${Math.abs(pctGain).toFixed(0)}%)</span>`;
          })() : ''}
        </div>
        <div class="era-thumbs">${thumbs}${more}</div>
      </div>`;
    }).join('');
  }

  // --- Render Theme Breakdown ---
  function renderThemeBreakdown() {
    // Remove any active bar info before re-rendering
    const existingInfo = document.querySelector('.theme-bar-info');
    if (existingInfo) existingInfo.remove();

    const bar = document.getElementById('themeBar');
    const legend = document.getElementById('themeLegend');

    const total = summary.totalCurrent;
    const sortedCats = [...LEGO_DATA.categories].sort((a, b) => themeStats[b.key].value - themeStats[a.key].value);

    bar.innerHTML = sortedCats.map(cat => {
      const stats = themeStats[cat.key];
      const widthPct = (stats.value / total * 100);
      if (widthPct < 0.5) return '';
      return `<div class="theme-bar-segment"
        style="width:${widthPct}%;background:${cat.color}"
        data-cat="${cat.key}"
        title="${cat.label}: ${fmt(stats.value)} (${widthPct.toFixed(1)}%)">${widthPct > 8 ? fmt(stats.value) : ''}</div>`;
    }).join('');

    legend.innerHTML = sortedCats.map(cat => {
      const stats = themeStats[cat.key];
      const isActive = activeThemeFilter === cat.key;
      return `<button class="theme-pill ${isActive ? 'active' : ''}" data-cat="${cat.key}">
        <span class="dot" style="background:${cat.color}"></span>
        ${cat.icon} ${cat.label}
        <span class="count">${stats.count}</span>
      </button>`;
    }).join('');

  }

  // --- Render Table ---
  function renderTable() {
    const tbody = document.getElementById('tableBody');
    const filtered = getFilteredSets();
    const sorted = sortSets(filtered);

    if (sorted.length === 0) {
      tbody.innerHTML = `<tr><td colspan="15"><div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>No sets found</h3>
        <p>Try adjusting your search or filter</p>
      </div></td></tr>`;
      updateResultsCount(0);
      return;
    }

    updateResultsCount(sorted.length);

    // Group by category if in default sort and no search
    const useGroups = currentSort.key === 'num' && currentSort.dir === 'asc' && !searchQuery;

    // When grouping, sort by category so all sets in the same category are contiguous
    if (useGroups) {
      const catOrder = {};
      sorted.forEach(s => { if (!(s.category in catOrder)) catOrder[s.category] = Object.keys(catOrder).length; });
      sorted.sort((a, b) => catOrder[a.category] - catOrder[b.category] || a.num - b.num);
    }

    let html = '';
    let lastCatTable = '';

    sorted.forEach(s => {
      if (useGroups && s.category !== lastCatTable) {
        lastCatTable = s.category;
        const catSets = sorted.filter(x => x.category === s.category);
        const catValue = catSets.reduce((a, x) => a + x.currentValue, 0);
        html += `<tr class="category-row"><td colspan="15">${getCategoryIcon(s.category)} ${getCategoryLabel(s.category)} <span class="category-row-stats">${catSets.length} sets &middot; ${fmt(catValue)}</span></td></tr>`;
      }

      const apprClass = s.paidGainPct === null ? '' : s.paidGainPct >= 0 ? 'positive' : 'negative';
      const apprSymbol = s.paidGainPct === null ? '' : s.paidGainPct >= 0 ? '↑' : '↓';

      html += `<tr class="ph-clickable" data-set="${s.setNumber}" title="Show price history">
        <td class="col-img"><div class="row-thumb"><img src="https://images.brickset.com/sets/images/${setCatalogId(s.setNumber) || s.setNumber.replace(/-.*/, '') + '-1'}.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'"></div></td>
        <td>${s.num}</td>
        <td><span class="set-number">${s.setNumber}</span></td>
        <td><span class="set-name">${s.name}</span>${retiringBadge(s.setNumber)}${missingBadge(s)}${checkedBadge(s)}</td>
        <td class="hide-mobile"><span class="theme-badge"><span class="dot" style="background:${getCategoryColor(s.category)};width:6px;height:6px;border-radius:50%;display:inline-block"></span> ${s.theme}</span></td>
        <td>${s.year}</td>
        <td class="hide-mobile">${s.pieces.toLocaleString()}</td>
        <td class="hide-mobile">${s.retail > 0 ? fmtFull(s.retail) : '—'}</td>
        <td class="hide-mobile">${s.paid !== null ? fmtFull(s.paid) : '<span class="paid-missing">—</span>'}${s.boughtFrom || s.bought ? `<br><span class="bought-from">${[s.boughtFrom, s.bought && fmtBought(s.bought)].filter(Boolean).join(' &middot; ')}</span>` : ''}</td>
        <td class="hide-mobile">${conditionBadge(s)}</td>
        <td>
          <span class="value-cell">${fmt(s.currentValue)}</span>
          <br><span class="appreciation ${apprClass}" title="Change vs. what we paid">${s.paidGainPct !== null ? `${apprSymbol} ${pct(s.paidGainPct)}` : '—'}</span>
        </td>
        <td class="hide-mobile">${s.valueNew !== null ? fmt(s.valueNew) : '<span class="paid-missing">—</span>'}</td>
        <td class="hide-mobile">${s.valueUsed !== null ? fmt(s.valueUsed) : '<span class="paid-missing">—</span>'}</td>
        <td class="hide-mobile"><span class="growth-badge ${getGrowthClass(s.growth)}">${(s.growth * 100).toFixed(0)}% / yr</span></td>
        <td class="hide-mobile value-cell">${fmt(s.projectedValue)}</td>
      </tr>`;
    });

    tbody.innerHTML = html;
  }

  // --- Render Cards ---
  function renderCards() {
    const container = document.getElementById('cardsView');
    const filtered = getFilteredSets();
    const sorted = sortSets(filtered);

    if (sorted.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔍</div>
        <h3>No sets found</h3>
        <p>Try adjusting your search or filter</p>
      </div>`;
      updateResultsCount(0);
      return;
    }

    updateResultsCount(sorted.length);

    const useGroups = currentSort.key === 'num' && currentSort.dir === 'asc' && !searchQuery;

    if (useGroups) {
      const catOrder = {};
      sorted.forEach(s => { if (!(s.category in catOrder)) catOrder[s.category] = Object.keys(catOrder).length; });
      sorted.sort((a, b) => catOrder[a.category] - catOrder[b.category] || a.num - b.num);
    }

    let html = '';
    let lastCatCards = '';

    sorted.forEach(s => {
      if (useGroups && s.category !== lastCatCards) {
        lastCatCards = s.category;
        const catSets = sorted.filter(x => x.category === s.category);
        html += `<div class="category-header">
          <h2>${getCategoryIcon(s.category)} ${getCategoryLabel(s.category)}</h2>
          <span class="cat-count">${catSets.length} sets &middot; ${fmt(themeStats[s.category].value)}</span>
          <div class="cat-line"></div>
        </div>`;
      }

      const apprClass = s.paidGainPct === null ? '' : s.paidGainPct >= 0 ? 'positive' : 'negative';
      const color = getCategoryColor(s.category);

      html += `<div class="set-card ph-clickable" data-set="${s.setNumber}" title="Show price history">
        <div style="display:flex;gap:12px;">
          <div class="card-category-indicator" style="background:${color}"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:10px;">
            <div class="card-top">
              <span class="card-title">${s.name}${retiringBadge(s.setNumber)}${missingBadge(s)}${checkedBadge(s)}</span>
              <span class="card-set-num">${s.setNumber}</span>
            </div>
            <div class="card-meta">
              <span class="card-meta-item"><strong>${s.theme}</strong></span>
              <span class="card-meta-item">&middot; ${s.year}</span>
              <span class="card-meta-item">&middot; ${s.pieces.toLocaleString()} pcs</span>
              <span class="card-meta-item">&middot; ${conditionBadge(s, 'padding:1px 6px;font-size:11px')}</span>
            </div>
            <div class="card-values">
              <div class="card-val-block">
                <label>Orig. Retail</label>
                <div class="val">${s.retail > 0 ? fmt(s.retail) : '—'}</div>
              </div>
              ${s.paid !== null ? `<div class="card-val-block">
                <label>Paid${s.boughtFrom ? ` &middot; ${s.boughtFrom}` : ''}</label>
                <div class="val">${fmt(s.paid)}</div>
                ${s.bought ? `<div class="bought-from">${fmtBought(s.bought)}</div>` : ''}
              </div>` : ''}
              <div class="card-val-block">
                <label>Current Value</label>
                <div class="val">${fmt(s.currentValue)}</div>
              </div>
              ${s.valueNew !== null || s.valueUsed !== null ? `<div class="card-val-block">
                <label>Boxed / Used</label>
                <div class="val">${s.valueNew !== null ? fmt(s.valueNew) : '—'} / ${s.valueUsed !== null ? fmt(s.valueUsed) : '—'}</div>
              </div>` : ''}
              <div class="card-val-block">
                <label>3-Yr Projected</label>
                <div class="val green">${fmt(s.projectedValue)}</div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="appreciation ${apprClass}" style="font-size:13px">${s.paidGainPct !== null ? `${s.paidGainPct >= 0 ? '↑' : '↓'} ${pct(s.paidGainPct)} vs. what we paid` : 'No purchase price logged'}</span>
              <span class="growth-badge ${getGrowthClass(s.growth)}">${(s.growth * 100).toFixed(0)}% / yr</span>
            </div>
          </div>
        </div>
      </div>`;
    });

    container.innerHTML = html;
  }

  function updateResultsCount(count) {
    document.getElementById('resultsCount').textContent =
      `Showing ${count} of ${sets.length} sets` +
      (activeThemeFilter ? ` in ${getCategoryLabel(activeThemeFilter)}` : '') +
      (activeConditionFilter ? ` · ${activeConditionFilter}` : '') +
      (activeEraFilter ? ` · ${ERAS.find(e => e.key === activeEraFilter).title}` : '') +
      (searchQuery ? ` matching "${searchQuery}"` : '');
  }

  // --- Render Collection Page ---
  function renderCollection() {
    renderStats();
    renderEras();
    renderThemeBreakdown();
    if (currentView === 'table') {
      renderTable();
    } else {
      renderCards();
    }
  }

  // ===================================================================
  // WISHLIST
  // ===================================================================

  function getFilteredWishlist() {
    let items = WISHLIST_DATA.items || [];

    if (wishlistFilter !== 'all') {
      items = items.filter(i => i.priority === wishlistFilter);
    }

    if (wishlistSearch) {
      const q = wishlistSearch.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.setNumber.toLowerCase().includes(q) ||
        i.theme.toLowerCase().includes(q) ||
        (i.notes && i.notes.toLowerCase().includes(q)) ||
        (i.wantedBy && i.wantedBy.toLowerCase().includes(q))
      );
    }

    return items;
  }

  function renderWishlistStats() {
    const statsEl = document.getElementById('wishlistStats');
    const items = WISHLIST_DATA.items || [];

    if (items.length === 0) {
      statsEl.innerHTML = '';
      return;
    }

    const totalItems = items.length;
    const totalRetail = items.reduce((a, i) => a + (i.retail || 0), 0);
    const highPriority = items.filter(i => i.priority === 'High').length;
    const pricedUsed = items.filter(i => i.used > 0);
    const totalUsed = pricedUsed.reduce((a, i) => a + i.used, 0);

    statsEl.innerHTML = `
      <div class="wl-stat-card">
        <div class="wl-stat-label">Wishlist Items</div>
        <div class="wl-stat-value">${totalItems}</div>
      </div>
      <div class="wl-stat-card">
        <div class="wl-stat-label">Est. Total Cost</div>
        <div class="wl-stat-value accent">${fmt(totalRetail)}</div>
      </div>
      ${pricedUsed.length ? `<div class="wl-stat-card">
        <div class="wl-stat-label">Est. Total Used</div>
        <div class="wl-stat-value">${fmt(totalUsed)}</div>
        ${pricedUsed.length < items.length ? `<div class="wl-stat-sub">${pricedUsed.length} of ${items.length} sets priced</div>` : ''}
      </div>` : ''}
      <div class="wl-stat-card">
        <div class="wl-stat-label">High Priority</div>
        <div class="wl-stat-value">${highPriority}</div>
      </div>
    `;
  }

  function renderWishlistGrid() {
    const grid = document.getElementById('wishlistGrid');
    const empty = document.getElementById('wishlistEmpty');
    const items = getFilteredWishlist();

    if ((WISHLIST_DATA.items || []).length === 0) {
      grid.style.display = 'none';
      empty.style.display = '';
      return;
    }

    if (items.length === 0) {
      grid.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted);">
        <p>No wishlist items match your search or filter.</p>
      </div>`;
      grid.style.display = '';
      empty.style.display = 'none';
      return;
    }

    grid.style.display = '';
    empty.style.display = 'none';

    // Category metadata for the wishlist (grouping + display)
    const WL_CATEGORIES = {
      'STAR WARS':    { label: 'Star Wars',                      icon: '⭐',           color: '#FFE81F', order: 1 },
      'HARRY POTTER': { label: 'Harry Potter',                   icon: '⚡',           color: '#7B3F00', order: 2 },
      'MARVEL':       { label: 'Marvel',                         icon: '🛡️', color: '#ED1D24', order: 3 },
      'LOTR':         { label: 'Lord of the Rings / The Hobbit', icon: '💍',     color: '#C9A84C', order: 4 },
      'SW GEONOSIS FIGS': { label: 'Star Wars: Battle of Geonosis', icon: '⚔️', color: '#C68E4E', order: 1.5 },
    };
    const DEFAULT_CAT = { label: 'Other', icon: '', color: '#888', order: 99 };

    // Group filtered items by category
    const groups = {};
    items.forEach(item => {
      const cat = item.category || 'OTHER';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    });

    // Order categories by their defined order
    const catKeys = Object.keys(groups).sort((a, b) => {
      const oa = (WL_CATEGORIES[a] || DEFAULT_CAT).order;
      const ob = (WL_CATEGORIES[b] || DEFAULT_CAT).order;
      return oa - ob;
    });

    // "3 sets · 22 figs": counts include quantities, minifigs (type M) counted separately
    const countLabel = list => {
      const n = (fig) => list.filter(i => (i.type === 'M') === fig).reduce((a, i) => a + (i.qty || 1), 0);
      const sets = n(false), figs = n(true);
      return [sets ? `${sets} set${sets === 1 ? '' : 's'}` : '', figs ? `${figs} fig${figs === 1 ? '' : 's'}` : ''].filter(Boolean).join(' &middot; ');
    };

    // Within each category, sort by priority: High → Medium → Low
    const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 };

    // Collapsed theme groups are remembered on this device
    const WL_COLLAPSE_KEY = 'wlCollapsedCats';
    let collapsedWl = [];
    try { collapsedWl = JSON.parse(localStorage.getItem(WL_COLLAPSE_KEY) || '[]'); } catch (e) { /* storage unavailable */ }
    if (!grid.dataset.collapseBound) {
      grid.dataset.collapseBound = '1';
      const toggle = header => {
        const cat = header.dataset.wlCat;
        let list = [];
        try { list = JSON.parse(localStorage.getItem(WL_COLLAPSE_KEY) || '[]'); } catch (e) {}
        const nowCollapsed = !header.classList.contains('collapsed');
        list = list.filter(c => c !== cat);
        if (nowCollapsed) list.push(cat);
        try { localStorage.setItem(WL_COLLAPSE_KEY, JSON.stringify(list)); } catch (e) {}
        header.classList.toggle('collapsed', nowCollapsed);
        header.setAttribute('aria-expanded', String(!nowCollapsed));
        const items = header.nextElementSibling;
        if (items && items.classList.contains('wl-cat-items')) items.classList.toggle('collapsed', nowCollapsed);
      };
      grid.addEventListener('click', e => {
        const h = e.target.closest('.wl-category-header[data-wl-cat]');
        if (h) toggle(h);
      });
      grid.addEventListener('keydown', e => {
        const h = e.target.closest('.wl-category-header[data-wl-cat]');
        if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(h); }
      });
    }

    let html = '';
    catKeys.forEach(catKey => {
      const meta = WL_CATEGORIES[catKey] || DEFAULT_CAT;
      const sorted = [...groups[catKey]].sort((a, b) => {
        const pa = priorityOrder[a.priority] ?? 1;
        const pb = priorityOrder[b.priority] ?? 1;
        return pa - pb;
      });

      const isCollapsed = collapsedWl.includes(catKey);
      html += `<div class="wl-category-header${isCollapsed ? ' collapsed' : ''}" data-wl-cat="${catKey}" role="button" tabindex="0" aria-expanded="${!isCollapsed}" title="${isCollapsed ? 'Show' : 'Hide'} ${meta.label}">
        <span class="wl-cat-chevron" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h2><span class="wl-cat-icon" style="color:${meta.color}">${meta.icon}</span> ${meta.label}</h2>
        <span class="wl-cat-count">${countLabel(sorted)}</span>
        <div class="wl-cat-line"></div>
      </div>`;

      html += `<div class="wl-cat-items${isCollapsed ? ' collapsed' : ''}">` + sorted.map(item => {
        const prioClass = (item.priority || 'Medium').toLowerCase();
        const piecesStr = item.pieces ? `${item.pieces.toLocaleString()} pcs` : '';
        const notesHtml = item.notes ? `<div class="wl-card-notes">${item.notes}</div>` : '';

        const isFig = item.type === 'M';
        const blUrl = `https://www.bricklink.com/v2/catalog/catalogitem.page?M=${item.setNumber}#T=P`;
        return `<div class="wl-card${isFig ? '' : ' ph-clickable'}"${isFig ? '' : ` data-set="${item.setNumber}" title="Show price history"`}>
          <div class="wl-priority-bar ${prioClass}"></div>
          <div class="row-thumb wl-thumb"><img src="${isFig ? `https://img.bricklink.com/ItemImage/MN/0/${item.setNumber}.png` : item.image || `https://images.brickset.com/sets/images/${setCatalogId(item.setNumber) || String(item.setNumber).replace(/-.*/, '') + '-1'}.jpg`}" alt="" loading="lazy" onerror="if(!this.dataset.bl){this.dataset.bl=1;this.src='https://img.bricklink.com/ItemImage/SN/0/${setCatalogId(item.setNumber) || String(item.setNumber).replace(/-.*/, '') + '-1'}.png'}else{this.style.visibility='hidden'}"></div>
          <div class="wl-card-body">
            <div class="wl-card-header">
              <span class="wl-card-name">${item.name}${item.qty > 1 ? ` <strong>&times;${item.qty}</strong>` : ''}</span>${retiringBadge(item.setNumber)}
              <span class="wl-card-set-num">${item.setNumber}</span>
            </div>
            <div class="wl-card-meta">
              <span>${item.theme}</span>
              ${piecesStr ? `<span>&middot; ${piecesStr}</span>` : ''}
              ${item.wantedBy ? `<span>&middot; Wanted by: <strong>${item.wantedBy}</strong></span>` : ''}
            </div>
            ${notesHtml}
            ${item.altBuild ? `<div class="wl-compare">
              <a class="wl-compare-fig" href="https://brickset.com/sets/${String(item.setNumber).replace(/-.*/, '')}-1" target="_blank" rel="noopener">
                <img src="https://images.brickset.com/sets/images/${String(item.setNumber).replace(/-.*/, '')}-1.jpg" alt="" loading="lazy">
                <span>LEGO original</span>
              </a>
              <a class="wl-compare-fig" href="${item.altBuild.href}" target="_blank" rel="noopener">
                <img src="${item.altBuild.image}" alt="" loading="lazy">
                <span>${item.altBuild.label}</span>
              </a>
            </div>
            <a class="wl-alt-link" href="${item.altBuild.href}" target="_blank" rel="noopener">${item.altBuild.linkText || 'Alternate build instructions'} &#8599;</a>` : ''}
          </div>
          <div class="wl-card-right">
            <span class="wl-card-price">${item.retail > 0 ? fmt(item.retail) : 'TBD'}</span>
            ${item.used > 0 ? `<span class="wl-card-used">Used ${fmt(item.used)}</span>` : ''}
            ${isFig ? `<a class="ph-hint" href="${blUrl}" target="_blank" rel="noopener">BrickLink &#8599;</a>` : '<span class="ph-hint">Price history</span>'}
            <span class="wl-priority-badge ${prioClass}">${item.priority || 'Medium'}</span>
          </div>
        </div>`;
      }).join('') + `</div>`;

      // Totals row under each group: new and used (stays visible when the group is collapsed)
      {
        const newTotal = sorted.reduce((a, i) => a + (i.retail || 0), 0);
        const usedTotal = sorted.reduce((a, i) => a + (i.used || 0), 0);
        html += `<div class="wl-cat-total">
          <span class="wl-cat-total-label">${meta.label} total &middot; ${countLabel(sorted)}</span>
          <span class="wl-cat-total-val"><span class="wl-cat-total-tag">New</span> ${fmt(newTotal)}</span>
          <span class="wl-cat-total-val"><span class="wl-cat-total-tag">Used</span> ${fmt(usedTotal)}</span>
        </div>`;
      }
    });

    grid.innerHTML = html;
  }

  function renderWishlist() {
    renderWishlistStats();
    renderWishlistGrid();
  }

  // ===================================================================
  // MINIFIGS (Force-users: Jedi, Sith, Inquisitors)
  // ===================================================================

  function minifigImageUrl(m) {
    // BrickLink minifig image URL pattern; supports an explicit override via m.image
    if (m.image) return m.image;
    if (!m.id) return '';
    return `https://img.bricklink.com/ItemImage/MN/0/${m.id}.png`;
  }

  function needsText(parts) {
    return parts.map(m => `${m.qty || 1}x ${m.name}${m.color ? ` (${m.color})` : ''}`).join(', ').replace(/"/g, '&quot;');
  }

  // Theme for figures that aren't in the minifig files, from the set's theme or the BrickLink id
  function figFranchise(id, theme) {
    if (theme === 'Batman') return 'DC';
    const p = (id.match(/^[a-z]+/) || [''])[0];
    if (p === 'sh') return ['sh0211', 'sh0219'].includes(id) ? 'DC' : 'Marvel';
    return { sw: 'Star Wars', hp: 'Harry Potter', lor: 'Lord of the Rings', njo: 'Ninjago', coltlnm: 'Ninjago', min: 'Minecraft', tlm: 'The LEGO Movie', bat: 'DC',
      cty: 'City', twn: 'City', trn: 'City', cop: 'City', air: 'City', hor: 'City', par: 'City', pln: 'City', oct: 'City', gen: 'City', soc: 'City', rac: 'City',
      zip: 'City', ovr: 'City', s: 'City', rsq: 'City' }[p] || 'Castle & Other';
  }

  // Everything on the Minifigs page: the two minifig files, plus figures logged elsewhere, so nothing
  // we have is left out: sets added since the files were built, bulk purchases (LEGO_DATA.lots with
  // countFigs) and loose figures with missing parts. Kept apart from ALL_MINIFIGS, which holds full prices.
  let mfPageList = null;
  function minifigPageList() {
    if (mfPageList) return mfPageList;
    const list = ALL_MINIFIGS.map(m => ({ ...m }));
    const logged = new Set(ALL_MINIFIGS.flatMap(m => m.fromSets || []));
    const setCopies = {};
    sets.filter(s => !logged.has(String(s.setNumber))).forEach(s => figsWeHave(s).forEach(f => {
      const seen = setCopies[f.id];
      if (seen) { seen.qty += f.qty; if (!seen.fromSets.includes(s.setNumber)) seen.fromSets.push(s.setNumber); return; }
      list.push(setCopies[f.id] = { id: f.id, name: f.name, franchise: figFranchise(f.id, s.theme), currentValue: f.worth / f.qty, owned: true, qty: f.qty, fromSets: [s.setNumber], inSet: true, needs: f.parts });
    }));
    Object.keys(LEGO_DATA.lots || {}).forEach(id => lotFigs(id).list.forEach(f => list.push({
      id: f.id, name: f.name, franchise: figFranchise(f.id, f.from && f.from.theme), currentValue: f.value / f.qty, owned: true, qty: f.qty, lot: id, needs: f.parts,
      sourceText: f.from ? `From ${f.from.setNumber} ${f.from.name} (set not built)` : 'Loose figure'
    })));
    (typeof MISSING_MINIFIGS !== 'undefined' ? MISSING_MINIFIGS : []).forEach(f => {
      const qty = f.copies || 1;
      list.push({ id: f.id, name: f.name, franchise: figFranchise(f.id), currentValue: Math.max(0, (figValue(f.id) || 0) - missingCost(f.missing).total / qty), owned: true, qty, needs: f.missing, sourceText: 'Loose figure' });
    });
    return mfPageList = list;
  }

  function getFilteredMinifigs() {
    let items = minifigPageList();

    if (minifigsFranchiseFilter === '__bought') {
      items = items.filter(m => m.purchased);
    } else if (minifigsFranchiseFilter !== 'all') {
      items = items.filter(m => m.franchise === minifigsFranchiseFilter);
    }

    if (minifigsSetFilter === 'sets') {
      items = items.filter(m => (m.fromSets || []).length);
    } else if (minifigsSetFilter === 'lots') {
      items = items.filter(m => m.lot);
    } else if (minifigsSetFilter === 'parts') {
      items = items.filter(m => (m.needs || []).length || FIGS_MISSING_PARTS.has(m.id));
    } else if (minifigsSetFilter === 'loose') {
      items = items.filter(m => !(m.fromSets || []).length);
    }

    if (minifigsOwnedFilter === 'owned') {
      items = items.filter(m => m.owned);
    } else if (minifigsOwnedFilter === 'need') {
      items = items.filter(m => !m.owned);
    }

    if (minifigsSearch) {
      const q = minifigsSearch.toLowerCase();
      items = items.filter(m =>
        m.name.toLowerCase().includes(q) ||
        (m.id || '').toLowerCase().includes(q) ||
        (m.sourceText || '').toLowerCase().includes(q) ||
        (m.fromSets || []).some(n => `${n} ${(sets.find(x => x.setNumber === n) || {}).name || ''}`.toLowerCase().includes(q)) ||
        (m.era || '').toLowerCase().includes(q) ||
        (m.source || '').toLowerCase().includes(q) ||
        (m.sourceSetName || '').toLowerCase().includes(q) ||
        (m.notes || '').toLowerCase().includes(q) ||
        (m.origin || '').toLowerCase().includes(q)
      );
    }

    return items;
  }

  function renderMinifigsStats() {
    const el = document.getElementById('mfStats');
    const all = minifigPageList();
    const owned = all.filter(m => m.owned);
    const totalOwnedCopies = owned.reduce((a, m) => a + (m.qty || 1), 0);
    const totalValue = owned.reduce((a, m) => a + (m.currentValue || 0) * (m.qty || 1), 0);
    // Figs that came in a set we own are already counted in that set's value
    const inSetValue = owned.filter(m => (m.fromSets || []).length).reduce((a, m) => a + (m.currentValue || 0) * (m.qty || 1), 0);
    const looseValue = totalValue - inSetValue;
    const swCount   = owned.filter(m => m.franchise === 'Star Wars').length;
    const hpCount   = owned.filter(m => m.franchise === 'Harry Potter').length;
    const lotrCount = owned.filter(m => m.franchise === 'Lord of the Rings').length;
    const otherCount = owned.length - swCount - hpCount - lotrCount;

    el.innerHTML = `
      <div class="mf-stat-card">
        <div class="mf-stat-label">Minifigs in Collection</div>
        <div class="mf-stat-value">${owned.length}</div>
        <div class="mf-stat-sub">${totalOwnedCopies} total figs, including the ones that came in our sets</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Total Value</div>
        <div class="mf-stat-value accent">${fmt(totalValue)}</div>
        <div class="mf-stat-sub">${fmt(inSetValue)} already in set values · ${fmt(looseValue)} loose figs</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">📦 From Our Sets</div>
        <div class="mf-stat-value">${owned.filter(m => (m.fromSets || []).length).length}</div>
        <div class="mf-stat-sub">worth ${fmt(inSetValue)}, counted in the set values</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">🛒 Bought Separately</div>
        <div class="mf-stat-value">${owned.filter(m => m.purchased).length}</div>
        <div class="mf-stat-sub">${fmt(owned.filter(m => m.purchased).reduce((a, m) => a + (m.purchased.paid || 0), 0))} paid, not from sets</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">⭐ Star Wars</div>
        <div class="mf-stat-value">${swCount}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">⚡ Harry Potter</div>
        <div class="mf-stat-value">${hpCount}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">💍 Lord of the Rings</div>
        <div class="mf-stat-value">${lotrCount}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">🧩 Other Themes</div>
        <div class="mf-stat-value">${otherCount}</div>
      </div>
    `;
  }

  function renderMinifigsGrid() {
    const grid = document.getElementById('minifigsGrid');
    const empty = document.getElementById('minifigsEmpty');
    const all = minifigPageList();

    if (all.length === 0) {
      grid.style.display = 'none';
      empty.style.display = '';
      return;
    }

    const items = getFilteredMinifigs();
    if (items.length === 0) {
      grid.style.display = 'none';
      empty.style.display = '';
      return;
    }

    grid.style.display = '';
    empty.style.display = 'none';

    // Franchise metadata for grouping/display
    const FRANCHISE_META = {
      'Star Wars':         { label: 'Star Wars',         icon: '⭐', color: '#FFE81F', order: 1 },
      'Harry Potter':      { label: 'Harry Potter',      icon: '⚡', color: '#7B3F00', order: 2 },
      'Lord of the Rings': { label: 'Lord of the Rings', icon: '💍', color: '#C9A84C', order: 3 },
      'Ninjago':           { label: 'Ninjago',           icon: '🥷', color: '#D7261E', order: 4 },
      'Minecraft':         { label: 'Minecraft',         icon: '⛏️', color: '#5B8731', order: 5 },
      'The LEGO Movie':    { label: 'The LEGO Movie',    icon: '🎬', color: '#F5C518', order: 6 },
      'Marvel':            { label: 'Marvel',            icon: '🦸', color: '#E23636', order: 7 },
      'DC':                { label: 'DC',                icon: '🦇', color: '#0476F2', order: 8 },
      'City':              { label: 'City & Town',       icon: '🏙️', color: '#1E88E5', order: 9 },
      'Castle & Other':    { label: 'Castle, Pirates & Other', icon: '🏰', color: '#8B6914', order: 10 },
      'Other':             { label: 'Other',             icon: '⚪', color: '#888',    order: 99 },
    };

    // Group by franchise, or one combined list when sorting across franchises
    const groups = {};
    items.forEach(m => {
      const f = minifigsSort === 'franchise' ? (m.franchise || 'Other') : 'All';
      if (!groups[f]) groups[f] = [];
      groups[f].push(m);
    });
    FRANCHISE_META['All'] = { label: minifigsSort === 'name' ? 'All minifigs, A to Z' : minifigsSort === 'value-asc' ? 'All minifigs, lowest value first' : 'All minifigs, highest value first', icon: '💰', color: '#16a34a', order: 0 };
    const franchiseKeys = Object.keys(groups).sort((a, b) => {
      return ((FRANCHISE_META[a] || {}).order || 99) - ((FRANCHISE_META[b] || {}).order || 99);
    });

    let html = '';
    franchiseKeys.forEach(franchiseKey => {
      const meta = FRANCHISE_META[franchiseKey] || FRANCHISE_META['Other'];
      // Highest price first (within a franchise by default), or the chosen sort
      const sorted = [...groups[franchiseKey]].sort((a, b) => {
        if (minifigsSort === 'name') return a.name.localeCompare(b.name);
        if (minifigsSort === 'value-asc') return (a.currentValue || 0) - (b.currentValue || 0);
        return (b.currentValue || 0) - (a.currentValue || 0);
      });

      const groupValue = sorted.reduce((sum, m) => sum + (m.currentValue || 0) * (m.qty || 1), 0);

      html += `<div class="mf-section-header">
        <h2><span class="mf-section-icon" style="color:${meta.color}">${meta.icon}</span> ${meta.label}</h2>
        <span class="mf-section-count">${sorted.length} fig${sorted.length === 1 ? '' : 's'} · ${fmt(groupValue)}</span>
        <div class="mf-section-line"></div>
      </div>`;

      html += '<div class="mf-grid-inner">';
      html += sorted.map(m => {
        const imgUrl = minifigImageUrl(m);
        const rarityClass = (m.rarity || 'Common').toLowerCase().replace(/[^a-z]/g, '');
        const ownedClass = m.owned ? 'owned' : 'need';
        const qtyBadge = (m.qty && m.qty > 1) ? `<span class="mf-qty-badge">×${m.qty}</span>` : '';
        const ownedBadge = (m.needs || []).length || FIGS_MISSING_PARTS.has(m.id) ? `<span class="mf-bought-badge mf-missing-badge" title="${(m.needs || []).length ? 'Missing: ' + needsText(m.needs) : 'Missing parts, see the Missing page'}">⚠️ Missing parts</span>` : m.purchased ? '<span class="mf-bought-badge" title="Bought on its own, not from a set">🛒 Bought</span>' : m.noSet ? '<span class="mf-bought-badge mf-noset-badge" title="Not from a set we own">📭 Not from our sets</span>' : '';
        const setLabel = (m.fromSets || []).map(n => { const st = sets.find(x => x.setNumber === n); return st ? `${n} ${st.name}` : n; }).join(', ');
        const sourceLabel = m.sourceText
          ? m.sourceText
          : m.inSet
          ? `Came in ${setLabel}`
          : m.purchased
          ? `${m.purchased.from ? 'Bought on ' + m.purchased.from : 'Bought separately'}${m.purchased.bought ? ' · ' + fmtDay(parseDay(m.purchased.bought)) : ''}${typeof m.purchased.paid === 'number' ? ' · paid ' + fmtFull(m.purchased.paid) : ''}`
          : m.origin
          ? `Likely from ${m.origin}`
          : m.source === 'BrickLink'
          ? 'BrickLink'
          : (m.sourceSetName ? `${m.source} · ${m.sourceSetName}` : m.source || 'Unknown');
        const ourSets = (m.fromSets || []).map(n => { const st = sets.find(x => x.setNumber === n); return st ? `${n} ${st.name}` : n; });
        const notesHtml = (ourSets.length && !m.inSet ? `<div class="mf-card-insets">📦 Also in our set${ourSets.length > 1 ? 's' : ''}: ${ourSets.join(', ')}</div>` : '') + (m.notes ? `<div class="mf-card-notes">${m.notes}</div>` : '');

        const imageBlock = imgUrl
          ? `<img class="mf-card-image" loading="lazy" src="${imgUrl}" alt="${m.name.replace(/"/g, '&quot;')}" data-alt="${m.image ? '' : minifigImgUrls(m.id).slice(1).join('|')}"
                 onerror="if(this.dataset.alt){nextImg(this)}else{this.style.display='none'; this.nextElementSibling.style.display='flex';}" />
             <div class="mf-card-image-placeholder" style="display:none;">⚔️</div>`
          : `<div class="mf-card-image-placeholder" style="display:flex;">⚔️</div>`;

        return `<div class="mf-card ${ownedClass}">
          <div class="mf-card-image-wrap">
            ${imageBlock}
            ${qtyBadge}
            ${ownedBadge}
          </div>
          <div class="mf-card-body">
            <div class="mf-card-name">${m.name}</div>
            ${lotStamp(m)}
            <div class="mf-card-meta">
              ${m.rarity ? `<span class="mf-rarity ${rarityClass}">${m.rarity}</span>` : ''}
              <span class="mf-era">${m.era || ''}</span>
            </div>
            <div class="mf-card-source">${m.sourceText || m.purchased || m.inSet || m.origin ? '' : 'From: '}${sourceLabel}${!m.purchased && m.year ? ` · ${m.year}` : ''}</div>
            ${notesHtml}
            <div class="mf-card-footer">
              <span class="mf-value">${m.currentValue ? fmt(m.currentValue) : 'No price yet'}</span>
            </div>
          </div>
        </div>`;
      }).join('');
      html += '</div>';
    });

    grid.innerHTML = html;
  }

  function renderMinifigs() {
    renderMinifigsStats();
    renderMinifigsGrid();
  }

  // ===================================================================
  // BUILDERS LEADERBOARD
  // ===================================================================

  function shareLabel(count, total) {
    if (count === total) return '';
    const f = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾' }[`${count}/${total}`];
    return f || `${count}/${total}`;
  }

  // ===================================================================
  // TO BUILD PAGE: sets in progress, new sets to build, old sets to review, sets on the way
  // ===================================================================

  function instructionsUrl(s) {
    if (s.instructionsPdf) return s.instructionsPdf;
    const n = String(s.setNumber).match(/^\d+/);
    if (!n) return '';
    return s.year && s.year < 2002
      ? `https://lego.brickinstructions.com/en/lego_instructions/set/${n[0]}/Instructions`
      : `https://www.lego.com/en-us/service/building-instructions/${n[0]}`;
  }

  // Stamp for things that came from a bulk purchase (LEGO_DATA.lots)
  function lotStamp(item) {
    const lot = item && item.lot && (LEGO_DATA.lots || {})[item.lot];
    if (!lot) return '';
    const day = lot.bought ? fmtDay(parseDay(lot.bought)) : '';
    const title = `${lot.name || lot.label}${day ? ' · ' + day : ''}${typeof lot.paid === 'number' ? ' · paid ' + fmtFull(lot.paid) + ' for the lot' : ''}${lot.note ? ' · ' + lot.note : ''}`;
    return `<span class="lot-stamp" title="${title.replace(/"/g, '&quot;')}">📦 ${lot.label}</span>`;
  }

  // Value shown on To Build cards: our current value for sets we own, the used value for possible builds
  function tbValue(s) { return s.possible ? (s.valueUsed || 0) : (s.currentValue || s.valueUsed || 0); }

  // What a set from a bulk purchase is worth right now: less any missing minifigures. Used for the purchase totals.
  function nowValue(s) {
    const v = valueWithFigs(s);
    return v === null ? tbValue(s) : v;
  }

  function toBuildCard(s) {
    const n = (String(s.setNumber).match(/^\d+/) || [''])[0];
    const missing = (s.missing || []).reduce((a, m) => a + (m.qty || 1), 0);
    const tags = [
      lotStamp(s),
      s.unable ? '<span class="tb-tag tb-tag-missing">Unable to complete</span>' : s.unlikely ? '<span class="tb-tag tb-tag-missing">Unlikely to complete</span>' : s.possible ? '<span class="tb-tag tb-tag-maybe">Not sure we have it</span>' : s.review ? '<span class="tb-tag tb-tag-old">Needs review</span>' : s.needsParts ? '<span class="tb-tag tb-tag-missing">Needs parts</span>' : s.condition === 'Built/Displayed' ? '<span class="tb-tag tb-tag-checked">&#10003; Built</span>' : s.rebuild ? '<span class="tb-tag tb-tag-old">Rebuild</span>' : '',
      missing ? `<span class="tb-tag tb-tag-missing">${missing} missing</span>` : '',
      s.checked ? `<span class="tb-tag tb-tag-checked">${s.checkedFull ? '&#10003; ' : ''}${checkedLabel(s)}</span>` : '',
      s.builtBy && s.builtBy.length ? `<span class="tb-tag">${s.builtBy.join(' & ')}</span>` : '',
      // plannedBy: who will build it. Move it to builtBy once it's built (builtBy earns credit on the Builders page)
      s.plannedBy && s.plannedBy.length ? `<span class="tb-tag">For ${s.plannedBy.join(' & ')}</span>` : ''
    ].join('');
    const instr = instructionsUrl(s);
    return `<div class="tb-card ph-clickable" data-set="${s.setNumber}">
      <div class="tb-img"><img src="https://images.brickset.com/sets/images/${setCatalogId(s.setNumber) || n + '-1'}.jpg" alt="" loading="lazy" onerror="if(!this.dataset.bl){this.dataset.bl=1;this.src='https://img.bricklink.com/ItemImage/SN/0/${setCatalogId(s.setNumber) || n + '-1'}.png'}else{this.style.visibility='hidden'}"></div>
      <div class="tb-body">
        <div class="tb-name">${s.name}</div>
        <div class="tb-meta"><span class="tb-year">${s.year}</span> &middot; ${s.setNumber} &middot; ${(s.pieces || 0).toLocaleString()} pcs</div>
        ${((v, now, keep) => !v ? '' : keep
          ? `<div class="tb-value">Used, complete: ~${fmt(v)}</div><div class="tb-value tb-now">Minifigs only (${keep.n}): ~${fmt(keep.value)}</div>`
          : now === null
          ? `<div class="tb-value">~${fmt(v)}${s.possible ? ' used' : ''}</div>`
          : `<div class="tb-value">Used, complete: ~${fmt(v)}</div><div class="tb-value tb-now">${(s.possible && !s.figsFound) || !figSummary(s).haveN ? 'Without minifigs' : 'Now, minifigs missing'}: ~${fmt(now)}</div>`)(tbValue(s), valueWithFigs(s), figsOnly(s))}
        <div class="tb-tags">${tags}</div>
        ${s.fit ? `<div class="tb-fit">&#129513; ${s.fit}${s.valueUsed && !s.possible ? ` &middot; ~${fmt(s.valueUsed)} used` : ''}</div>` : ''}
        ${instr ? `<a class="tb-link" href="${instr}" target="_blank" rel="noopener">${s.pdfLabel || (s.instructionsPdf ? 'Instructions + parts (PDF)' : 'Instructions')} &#8599;</a>` : ''}
        ${(s.extraPdfs || []).map(x => `<a class="tb-link" href="${x.href}" target="_blank" rel="noopener">${x.label} &#8599;</a>`).join('')}
      </div>
    </div>`;
  }

  // To Build filter: 'all' or a lot id from LEGO_DATA.lots (e.g. only the Nov 25 Facebook purchase)
  let tbLot = 'all';
  document.addEventListener('click', e => {
    const b = e.target.closest('#tbToolbar [data-lot]');
    if (!b) return;
    tbLot = b.dataset.lot;
    renderToBuild();
  });

  function renderToBuild() {
    const inLot = s => tbLot === 'all' || s.lot === tbLot;
    const allGroups = [
      { title: 'In progress', note: 'Being built right now', list: sets.filter(s => s.condition === 'Building' && !s.needsParts && !s.review) },
      { title: 'New sets to build', note: 'Bought and waiting to be built', list: sets.filter(s => s.condition === 'To Build' && !s.rebuild && !s.needsParts) },
      { title: 'On the way', note: 'Ordered, ready to build when they arrive', list: sets.filter(s => s.condition === 'On the Way') },
      { title: 'Fully Reviewed - Waiting on Parts', note: 'Checked piece by piece and almost done. Buy the missing pieces (see the Missing page) and finish them.', list: sets.filter(s => s.needsParts && !s.review) },
      { title: 'Old sets to review', note: 'Older sets to go through piece by piece, so we know what is missing before rebuilding', list: sets.filter(s => s.review || (s.condition === 'To Build' && s.rebuild && !s.needsParts)) },
      { title: 'Possible builds', note: 'Sets we might have the pieces for. Not counted in the collection until we know.', list: possibleSets.filter(s => !s.unable && !s.unlikely), extra: true },
      // Only shown when a lot is picked (e.g. the Nov 25 purchase), never in the All sets view
      { title: 'Unlikely to complete', note: 'We have some of the pieces, but probably not enough to finish. Not counted as possible sets.', list: possibleSets.filter(s => s.unlikely && !s.unable), extra: true, lotOnly: true },
      { title: 'Unable to complete', note: 'Too many missing pieces to be worth building, either after trying or from going through the instructions.', list: possibleSets.filter(s => s.unable), extra: true, lotOnly: true },
      // Finished sets from the picked lot, shown first
      { title: 'Completed', note: 'Built sets from this purchase. Their value counts in the collection.', list: sets.filter(s => s.lot && s.condition === 'Built/Displayed' && !s.needsParts && !s.review), extra: true, lotOnly: true, done: true }
    ];
    // Filter buttons: All, plus one per bought lot that has something on this page
    const everything = allGroups.filter(g => !g.lotOnly).reduce((a, g) => a.concat(g.list), []);
    const lotCount = id => allGroups.reduce((a, g) => a.concat(g.list), []).filter(s => s.lot === id).length;
    const lotBtns = Object.entries(LEGO_DATA.lots || {})
      .map(([id, lot]) => ({ id, lot, n: lotCount(id) }))
      .filter(x => x.n);
    if (tbLot !== 'all' && !lotBtns.some(x => x.id === tbLot)) tbLot = 'all';
    document.getElementById('tbToolbar').innerHTML = lotBtns.length ? `<div class="mf-filter-group">
        <button class="mf-filter-btn${tbLot === 'all' ? ' active' : ''}" data-lot="all">All sets (${everything.length})</button>
        ${lotBtns.map(x => `<button class="mf-filter-btn${tbLot === x.id ? ' active' : ''}" data-lot="${x.id}">📦 ${x.lot.label} (${x.n})</button>`).join('')}
      </div>` : '';
    const groups = allGroups.map(g => ({ ...g, list: g.lotOnly && tbLot === 'all' ? [] : g.list.filter(inLot) }));
    const all = groups.filter(g => !g.extra).reduce((a, g) => a.concat(g.list), []);
    // Pieces still to be built: only sets in progress, new sets to build and sets on the way
    const active = groups.slice(0, 3).reduce((a, g) => a.concat(g.list), []);
    const pieces = active.reduce((a, s) => a + (s.pieces || 0), 0);
    const missing = all.reduce((a, s) => a + (s.missing || []).reduce((b, m) => b + (m.qty || 1), 0), 0);
    document.getElementById('tbStats').innerHTML = `
      <div class="mf-stat-card">
        <div class="mf-stat-label">Sets To Build</div>
        <div class="mf-stat-value accent">${active.length}</div>
        <div class="mf-stat-sub">${groups[0].list.length} in progress &middot; ${groups[1].list.length} new &middot; ${groups[2].list.length} on the way</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Pieces Waiting</div>
        <div class="mf-stat-value">${pieces.toLocaleString()}</div>
        <div class="mf-stat-sub">in progress, new and on the way</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Old Sets To Review</div>
        <div class="mf-stat-value">${all.filter(s => s.rebuild || s.review).length}</div>
        <div class="mf-stat-sub">including ones in progress</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Missing Pieces</div>
        <div class="mf-stat-value">${missing}</div>
        <div class="mf-stat-sub">logged on these sets</div>
      </div>`;
    // One lot picked: show what it has turned into so far (same numbers as its card on Possible Buys)
    if (tbLot !== 'all') {
      const lot = LEGO_DATA.lots[tbLot];
      const sum = list => list.reduce((t, s) => t + tbValue(s), 0);
      const plural = n => `${n} set${n === 1 ? '' : 's'}`;
      const done = groups.find(g => g.done).list;
      const owned = sets.filter(inLot);
      const maybe = possibleSets.filter(s => inLot(s) && !s.unable && !s.unlikely && !s.clue);
      const sold = (lot.sold || []).reduce((t, x) => t + (x.price || 0), 0);
      const figs = lotFigs(tbLot);
      const sumNow = list => list.reduce((t, s) => t + nowValue(s), 0);
      const back = sumNow(owned) + figs.value + sold - (lot.paid || 0);
      const stat = (label, value, sub, cls = '') => `<div class="mf-stat-card">
        <div class="mf-stat-label">${label}</div>
        <div class="mf-stat-value ${cls}">${value}</div>
        <div class="mf-stat-sub">${sub}</div>
      </div>`;
      document.getElementById('tbStats').innerHTML =
        stat('Completed', fmt(sumNow(done)), `${plural(done.length)} built`, 'accent') +
        stat('Confirmed Value', fmt(sumNow(owned) + figs.value), figs.n ? `${plural(owned.length)} ${fmt(sumNow(owned))} + ${figs.n} minifigs ${fmt(figs.value)}` : `${plural(owned.length)} we have, built or not`) +
        stat('Possible Sets', fmt(sum(maybe)), `${plural(maybe.length)} if complete, not counted yet`) +
        (typeof lot.paid === 'number' ? stat(back >= 0 ? 'Ahead By' : 'Still To Earn Back', fmt(Math.abs(back)), `paid ${fmt(lot.paid)}${sold ? `, sold ${fmt(sold)}` : ''}`) : '');
    }
    const bySize = list => list.slice().sort((a, b) => (b.pieces || 0) - (a.pieces || 0));
    // Possible and unable sets: most valuable first
    const byValue = list => list.slice().sort((a, b) => tbValue(b) - tbValue(a) || (b.pieces || 0) - (a.pieces || 0));
    // Possible builds that came from a minifig clue (clue: "<id>") go in a folder per clue, closed until clicked
    const clues = LEGO_DATA.possibleClues || [];
    const groupBody = g => {
      if (g.done) return `<div class="tb-grid">${byValue(g.list).map(toBuildCard).join('')}</div>`;
      if (!g.extra) return `<div class="tb-grid">${bySize(g.list).map(toBuildCard).join('')}</div>`;
      const loose = g.list.filter(s => !s.clue || !clues.some(c => c.id === s.clue));
      const folders = clues.map(c => ({ c, list: g.list.filter(s => s.clue === c.id) })).filter(f => f.list.length);
      return (loose.length ? `<div class="tb-grid">${byValue(loose).map(toBuildCard).join('')}</div>` : '') +
        (folders.length ? `<h4 class="tb-folders-title">From minifigs we have</h4>` : '') +
        folders.map(f => `<details class="tb-folder">
          <summary><span class="tb-folder-icon">&#128193;</span><span class="tb-folder-title">${f.c.title}</span><span class="tb-folder-count">${f.list.length} sets</span></summary>
          <p class="tb-folder-have">${f.c.have}</p>
          <div class="tb-grid">${byValue(f.list).map(toBuildCard).join('')}</div>
        </details>`).join('');
    };
    // Minifigs Only: the lot's figures counted on their own, shown right under Completed
    const kept = tbLot === 'all' ? { n: 0 } : lotFigs(tbLot);
    const figsHtml = !kept.n ? '' : `
      <section class="tb-group">
        <div class="tb-group-head"><h3>Minifigs Only <span>${kept.n}</span></h3><p>Minifigures we have from sets that aren't built. Their value counts. Worth about ${fmt(kept.value)} used.</p></div>
        <div class="sf-grid tb-figs">${kept.list.slice().sort((a, b) => b.value - a.value).map(f => {
          const [title, detail] = f.name.split(/ - (.+)/);
          return `<div class="sf-card${f.from ? ' ph-clickable' : ''}"${f.from ? ` data-set="${f.from.setNumber}"` : ''}>
            ${f.qty > 1 ? `<span class="mp-qty">${f.qty}&times;</span>` : ''}
            ${imgTag(minifigImgUrls(f.id))}
            <div class="sf-name">${title}</div>
            ${detail ? `<div class="sf-detail">${detail}</div>` : ''}
            <div class="sf-meta">${f.from ? f.from.name : 'Loose figure'}</div>
            <div class="tb-value">${f.value ? fmtFull(f.value) : 'No price yet'}</div>
            ${f.parts.length ? `<span class="sf-status sf-parts" title="${needsText(f.parts)}">Missing parts</span>` : ''}
          </div>`;
        }).join('')}</div>
      </section>`;
    const shown = groups.filter(g => g.list.length).sort((a, b) => (b.done ? 1 : 0) - (a.done ? 1 : 0));
    const groupHtml = g => `
      <section class="tb-group">
        <div class="tb-group-head"><h3>${g.title} <span>${g.list.length}</span></h3><p>${g.note}${(v => v ? (g.done ? ` Worth about ${fmt(v)} used.` : g.lotOnly ? ` About ${fmt(v)} used if they were complete.` : g.extra ? ` About ${fmt(v)} used if we have them all.` : ` Worth about ${fmt(v)}.`) : '')(g.list.reduce((t, s) => t + (tbLot !== 'all' && !(g.extra && !g.done) ? nowValue(s) : tbValue(s)), 0))}</p></div>
        ${groupBody(g)}
      </section>`;
    document.getElementById('tbBoard').innerHTML = shown.filter(g => g.done).map(groupHtml).join('') + figsHtml + shown.filter(g => !g.done).map(groupHtml).join('') || '<p class="tb-empty">Nothing to build right now.</p>';
  }

  // ===================================================================
  // MISSING PIECES PAGE: every set's missing pieces in one place, plus a combined shopping list
  // ===================================================================

  // Theme of a minifig from its BrickLink ID prefix (sh = Super Heroes, split into Marvel and DC)
  const FIG_THEME_ORDER = ['Star Wars', 'Marvel', 'DC', 'Lord of the Rings', 'Harry Potter', 'Ninjago', 'Castle', 'Pirates', 'Space', 'Town & City', 'Collectible Minifigures', 'Jurassic World', 'Other'];
  const DC_FIGS = ['sh0057', 'sh0109', 'sh0211', 'sh0219'];
  function figTheme(id) {
    const p = (String(id).match(/^[a-z]+/) || [''])[0];
    if (p === 'sh') return DC_FIGS.includes(id) ? 'DC' : 'Marvel';
    if (p === 'coltlnm' || p === 'njo') return 'Ninjago';
    const map = { sw: 'Star Wars', bat: 'DC', lor: 'Lord of the Rings', hp: 'Harry Potter', cas: 'Castle', pi: 'Pirates', sp: 'Space', ac: 'Space', col: 'Collectible Minifigures', jw: 'Jurassic World',
      cty: 'Town & City', twn: 'Town & City', cop: 'Town & City', air: 'Town & City', oct: 'Town & City', hor: 'Town & City', par: 'Town & City',
      pln: 'Town & City', trn: 'Town & City', wtr: 'Town & City', hol: 'Town & City', gen: 'Town & City', rac: 'Town & City', soc: 'Town & City', bdp: 'Town & City', idea: 'Town & City' };
    return map[p] || 'Other';
  }

  // BrickLink colour IDs for pieces logged with a colour name only
  const BL_COLOR_IDS = { 'White': 1, 'Tan': 2, 'Yellow': 3, 'Orange': 4, 'Red': 5, 'Green': 6, 'Blue': 7, 'Brown': 8, 'Black': 11,
    'Dark Red': 59, 'Dark Bluish Gray': 85, 'Light Bluish Gray': 86, 'Reddish Brown': 88, 'Light Nougat': 90 };
  // Ballpark price of one piece (PART_PRICES in part-prices.js, keyed "part|colorId"), or null if unknown
  // Ballpark cost of a missing list from part-prices.js: { total, priced pieces, unpriced pieces }
  // What the set is worth used with nothing missing
  const completeValue = s => s.valueUsed || s.currentValue || 0;
  function missingCost(list) {
    let total = 0, unpriced = 0;
    (list || []).forEach(m => { const each = partPrice(m); if (each != null) total += each * (m.qty || 1); else unpriced += m.qty || 1; });
    return { total, unpriced };
  }
  function costLabel(c, short) {
    if (!c.total && c.unpriced) return short ? '' : 'not priced yet';
    const t = c.total >= 100 ? fmt(Math.round(c.total)) : fmtFull(c.total);
    return `~${t}${c.unpriced ? (short ? '+' : ` + ${c.unpriced} piece${c.unpriced === 1 ? '' : 's'} not priced yet`) : ''}`;
  }

  function partPrice(m) {
    if (typeof PART_PRICES === 'undefined' || !m.part) return null;
    const c = m.colorId != null ? m.colorId : BL_COLOR_IDS[m.color];
    const v = PART_PRICES[m.part + '|' + c];
    return typeof v === 'number' ? v : null;
  }

  // What kind of piece a missing entry is, for the piece-type filter on the Missing Pieces page
  const PIECE_TYPES = [
    ['head', 'Heads'], ['hair', 'Hair'], ['headgear', 'Helmets & hats'], ['hand', 'Hands'], ['arm', 'Arms'],
    ['legs', 'Legs'], ['torso', 'Torsos'], ['gear', 'Capes & accessories'], ['fig', 'Whole minifigs'], ['other', 'Other pieces']];
  function pieceType(m) {
    const n = (m.name || '').toLowerCase(), p = String(m.part || '');
    if (m.type === 'M') return 'fig';
    if (/\bhair\b/.test(n)) return 'hair';
    if (/helmet|\bhat\b|\bcap\b|hood|bandana|beanie|kepi|cowl|bandage|visor|plume|crown|tiara|fedora|headgear/.test(n)) return 'headgear';
    if (/^3626/.test(p) || /\bhead\b/.test(n)) return 'head';
    if (p === '983' || /\bhands?\b/.test(n)) return 'hand';
    if (p === '981' || p === '982' || /\barm\b/.test(n)) return 'arm';
    if (/^97[01]c|^41879/.test(p) || /\blegs\b|skirt/.test(n)) return 'legs';
    if (/^973/.test(p) || /torso/.test(n)) return 'torso';
    if (/cape|neck|collar|epaulette|armor|air tanks|backpack|basket|kama|flipper|regulator|whip|mallet|spear|corsèque|sword|connector|minifig tool/.test(n)) return 'gear';
    return 'other';
  }

  function renderMissing() {
    const withMissing = sets.filter(s => (s.missing || []).length);
    // Loose minifigures (not part of a set we own) with missing parts, from missing-minifigs-data.js
    const looseFigs = (typeof MISSING_MINIFIGS !== 'undefined' ? MISSING_MINIFIGS : []).filter(f => (f.missing || []).length);
    const count = list => list.reduce((b, m) => b + (m.qty || 1), 0);
    const setPieces = withMissing.reduce((a, s) => a + count(s.missing), 0);
    const figPieces = looseFigs.reduce((a, f) => a + count(f.missing), 0);
    const total = setPieces + figPieces;
    // Shopping list: the same piece in the same colour is merged across sets and minifigures
    const shop = {};
    const addToShop = (m, label) => {
      const key = m.part && m.colorId != null ? m.part + '|' + m.colorId : (m.element || m.part || m.name) + '|' + (m.color || '');
      if (!shop[key]) shop[key] = { m, qty: 0, sets: [] };
      shop[key].qty += m.qty || 1;
      if (!shop[key].sets.includes(label)) shop[key].sets.push(label);
    };
    withMissing.forEach(s => s.missing.forEach(m => addToShop(m, s.name)));
    looseFigs.forEach(f => f.missing.forEach(m => addToShop(m, f.name)));
    const shopList = Object.values(shop).sort((a, b) => (a.m.color || '').localeCompare(b.m.color || '') || (a.m.name || '').localeCompare(b.m.name || ''));
    // Every minifig with missing parts: the loose ones, plus the ones logged under a set (parts tagged with fig: "<id>")
    const figMap = {};
    withMissing.forEach(s => s.missing.forEach(m => {
      if (!m.fig) return;
      if (!figMap[m.fig]) {
        const name = (m.note || m.fig).replace(/ minifig \(\w+\)$/, '').replace(/ \(the nurse\)$/, '');
        figMap[m.fig] = { id: m.fig, name, from: `from our set ${s.setNumber} ${s.name}`, missing: [] };
      }
      figMap[m.fig].missing.push(m);
    }));
    const allFigs = looseFigs.concat(Object.values(figMap)).sort((a, b) => a.name.localeCompare(b.name));
    const allFigParts = allFigs.reduce((a, f) => a + count(f.missing), 0);
    const buyable = shopList.filter(x => x.m.part && x.m.colorId != null);
    // Ballpark cost from part-prices.js (BrickLink average sold price per piece)
    const priced = shopList.map(x => ({ x, each: partPrice(x.m) }));
    const costTotal = priced.reduce((a, p) => a + (p.each != null ? p.each * p.x.qty : 0), 0);
    const unpricedPieces = priced.filter(p => p.each == null).reduce((a, p) => a + p.x.qty, 0);
    const costRounded = '~$' + Math.round(costTotal).toLocaleString();
    const costNote = `<div class="ms-cost">
        <div><div class="ms-cost-label">Ballpark cost to replace everything</div>
        <div class="ms-cost-value">${costRounded}</div></div>
        <p>Based on what each piece has sold for on BrickLink recently${typeof PART_PRICES_DATE !== 'undefined' ? ` (prices checked ${PART_PRICES_DATE})` : ''}. Shipping is extra and adds up when pieces come from several shops.${unpricedPieces ? ` ${unpricedPieces} piece${unpricedPieces === 1 ? ' isn\'t' : 's aren\'t'} priced yet.` : ''}</p>
      </div>`;
    document.getElementById('msStats').innerHTML = `
      <div class="mf-stat-card">
        <div class="mf-stat-label">Pieces Missing</div>
        <div class="mf-stat-value accent">${total}</div>
        <div class="mf-stat-sub">${shopList.length} different pieces</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Sets Affected</div>
        <div class="mf-stat-value">${withMissing.length}</div>
        <div class="mf-stat-sub">${setPieces} pieces, of ${sets.length} sets</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Minifigs</div>
        <div class="mf-stat-value">${allFigs.length}</div>
        <div class="mf-stat-sub">${allFigParts} parts missing</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Cost To Replace</div>
        <div class="mf-stat-value">${costRounded}</div>
        <div class="mf-stat-sub">used on BrickLink, plus shipping${unpricedPieces ? ` &middot; ${unpricedPieces} not priced yet` : ''}</div>
      </div>`;
    if (!withMissing.length && !allFigs.length) {
      document.getElementById('msBoard').innerHTML = '<p class="tb-empty">No missing pieces logged. 🎉</p>';
      return;
    }
    // Piece-type filter shared by the By set and Minifigs views ('all' = everything)
    let pieceFilter = 'all';
    const pick = list => pieceFilter === 'all' ? list : list.filter(m => pieceType(m) === pieceFilter);
    const setCard = s => {
      const shown = pick(s.missing);
      const n = count(shown);
      const img = (String(s.setNumber).match(/^\d+/) || [''])[0];
      return `<section class="ms-set mp-sortable">
        <div class="ms-set-head ph-clickable" data-set="${s.setNumber}">
          <img src="https://images.brickset.com/sets/images/${setCatalogId(s.setNumber) || img + '-1'}.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
          <div><div class="ms-set-name">${s.name}</div><div class="tb-meta">${s.setNumber} &middot; ${s.year} &middot; ${n} missing &middot; ${s.condition}${s.checked ? ` &middot; ${checkedLabel(s)}` : ''}</div></div>
          <div class="ms-set-cost">${(c => c.total ? `<span>Cost to replace</span><b>${costLabel(c, true)}</b>` : '')(missingCost(shown))}${completeValue(s) ? `<span>Value when complete</span><b class="ms-complete">${fmt(completeValue(s))}</b>` : ''}</div>
        </div>
        ${shown.length > 1 ? missingSortBar() : ''}
        <div class="mp-grid">${shown.map((m, i) => missingCardHtml(m, i)).join('')}</div>
      </section>`;
    };
    // By set: grouped by theme in collapsible sections (closed by default, opened by a search or a piece filter)
    const openSetThemes = new Set(['finish']);
    const setMatches = (s, q) => !q || [s.name, s.setNumber, s.theme, s.category]
      .concat(s.missing.map(m => [m.name, m.color, m.part, m.element, m.note].join(' ')))
      .join(' ').toLowerCase().includes(q);
    const setsHtml = query => {
      const q = (query || '').trim().toLowerCase();
      const list = withMissing.filter(s => setMatches(s, q) && pick(s.missing).length);
      if (!withMissing.length) return '<p class="tb-empty">No missing pieces logged for sets.</p>';
      if (!list.length) return `<p class="tb-empty">No sets match${q ? ' that search' : ''}${pieceFilter !== 'all' ? ' with that kind of piece missing' : ''}.</p>`;
      const cats = LEGO_DATA.categories || [];
      const groups = {};
      list.forEach(s => { (groups[s.category] = groups[s.category] || []).push(s); });
      const pos = k => { const i = cats.findIndex(c => c.key === k); return i < 0 ? 99 : i; };
      const autoOpen = q || pieceFilter !== 'all';
      // Sets that are basically done and only need their missing pieces bought get their own section at the top
      const finish = list.filter(s => s.needsParts).sort((a, b) => a.name.localeCompare(b.name));
      const finishParts = finish.reduce((a, s) => a + count(pick(s.missing)), 0);
      const finishHtml = finish.length ? `<details class="ms-group-wrap ms-group-finish" data-theme="finish"${autoOpen || openSetThemes.has('finish') ? ' open' : ''}>
          <summary class="ms-group">🛒 Buy parts to finish <span>${finish.length} set${finish.length === 1 ? '' : 's'} &middot; ${finishParts} part${finishParts === 1 ? '' : 's'}${(c => c.total ? ` &middot; ${costLabel(c, true)} to buy` : '')(missingCost(finish.flatMap(s => pick(s.missing))))} &middot; almost done, just need these pieces</span></summary>
          ${finish.map(setCard).join('')}
        </details>` : '';
      Object.keys(groups).forEach(k => { groups[k] = groups[k].filter(s => !s.needsParts); if (!groups[k].length) delete groups[k]; });
      return finishHtml + Object.keys(groups).sort((a, b) => pos(a) - pos(b)).map(k => {
        const cat = cats.find(c => c.key === k) || { label: k, icon: '' };
        const items = groups[k].sort((a, b) => a.name.localeCompare(b.name));
        const parts = items.reduce((a, s) => a + count(pick(s.missing)), 0);
        return `<details class="ms-group-wrap" data-theme="${k}"${autoOpen || openSetThemes.has(k) ? ' open' : ''}>
          <summary class="ms-group">${cat.icon ? cat.icon + ' ' : ''}${cat.label} <span>${items.length} set${items.length === 1 ? '' : 's'} &middot; ${parts} part${parts === 1 ? '' : 's'}</span></summary>
          ${items.map(setCard).join('')}
        </details>`;
      }).join('');
    };
    const figCard = f => {
      const shown = pick(f.missing);
      const n = count(shown);
      const figUrl = `https://www.bricklink.com/v2/catalog/catalogitem.page?M=${encodeURIComponent(f.id)}`;
      return `<section class="ms-set">
        <div class="ms-set-head">
          ${imgTag(minifigImgUrls(f.id))}
          <div><div class="ms-set-name">${f.name}</div><div class="tb-meta"><a href="${figUrl}" target="_blank" rel="noopener">${f.id}</a> &middot; ${figTheme(f.id)}${f.copies > 1 ? ` &middot; ${f.copies} copies` : ''} &middot; ${n} missing${f.from ? ` &middot; ${f.from}` : ''}</div></div>
        </div>
        <div class="mp-grid">${shown.map((m, i) => missingCardHtml(m, i)).join('')}</div>
      </section>`;
    };
    // Search matches the minifig's name, ID, theme, set, or any of its missing parts
    const figMatches = (f, q) => !q || [f.name, f.id, figTheme(f.id), f.from || '']
      .concat(f.missing.map(m => [m.name, m.color, m.part, m.note].join(' ')))
      .join(' ').toLowerCase().includes(q);
    const openThemes = new Set();
    const figsHtml = (order, query) => {
      const q = (query || '').trim().toLowerCase();
      const figs = allFigs.filter(f => figMatches(f, q) && pick(f.missing).length);
      if (!figs.length) return `<p class="tb-empty">No minifigs match${q ? ' that search' : ''}${pieceFilter !== 'all' ? ' with that kind of piece missing' : ''}.</p>`;
      if (order === 'theme') {
        // Theme sections start collapsed; a search or piece filter opens the sections with matches
        const groups = {};
        figs.forEach(f => { (groups[figTheme(f.id)] = groups[figTheme(f.id)] || []).push(f); });
        const autoOpen = q || pieceFilter !== 'all';
        return Object.keys(groups).sort((a, b) => FIG_THEME_ORDER.indexOf(a) - FIG_THEME_ORDER.indexOf(b)).map(t =>
          `<details class="ms-group-wrap" data-theme="${t}"${autoOpen || openThemes.has(t) ? ' open' : ''}>
            <summary class="ms-group">${t} <span>${groups[t].length} minifig${groups[t].length === 1 ? '' : 's'} &middot; ${(n => `${n} part${n === 1 ? '' : 's'}`)(groups[t].reduce((a, f) => a + count(pick(f.missing)), 0))}</span></summary>
            ${groups[t].map(figCard).join('')}
          </details>`).join('');
      }
      const list = order === 'most' ? figs.slice().sort((a, b) => count(pick(b.missing)) - count(pick(a.missing)) || a.name.localeCompare(b.name)) : figs;
      return list.map(figCard).join('');
    };
    // Piece-type chips, with how many pieces of each kind are missing (sets and loose minifigs, each counted once)
    const allEntries = withMissing.flatMap(s => s.missing).concat(looseFigs.flatMap(f => f.missing));
    const typeCount = t => allEntries.filter(m => pieceType(m) === t).reduce((a, m) => a + (m.qty || 1), 0);
    const pieceChips = `<div class="ms-pieces"><span>Show:</span><button class="ms-piece-btn active" data-piece="all">All pieces</button>${
      PIECE_TYPES.map(([k, label]) => [k, label, typeCount(k)]).filter(x => x[2]).map(([k, label, n]) =>
        `<button class="ms-piece-btn" data-piece="${k}">${label} <small>${n}</small></button>`).join('')}</div>`;
    const rows = shopList.map(x => {
      const id = x.m.part || x.m.element || '';
      const link = x.m.part ? bricklinkPartUrl(x.m)
        : x.m.element ? `https://brickset.com/parts/${encodeURIComponent(x.m.element)}` : '';
      const each = partPrice(x.m);
      return `<tr><td class="ms-qty">${x.qty}</td><td>${x.m.name || 'Part'}</td><td>${x.m.color || ''}</td>
        <td>${link ? `<a href="${link}" target="_blank" rel="noopener">${id}</a>` : id}</td>
        <td class="ms-price">${each != null ? fmtFull(each * x.qty) : '<span class="paid-missing">—</span>'}</td><td class="ms-sets">${x.sets.join(', ')}</td></tr>`;
    }).join('');
    const text = shopList.map(x => `${x.qty}x ${x.m.color || ''} ${x.m.name || ''} (${x.m.part ? 'BrickLink ' + x.m.part : 'element ' + (x.m.element || '?')}) - ${x.sets.join(', ')}`).join('\n');
    // BrickLink wanted list (Wanted > Upload) so everything can be bought in one go
    const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const wantedXml = '<INVENTORY>\n' + buyable.map(x =>
      `<ITEM><ITEMTYPE>${x.m.type === 'M' ? 'M' : 'P'}</ITEMTYPE><ITEMID>${esc(x.m.part)}</ITEMID>${x.m.type === 'M' ? '' : `<COLOR>${x.m.colorId}</COLOR>`}<MINQTY>${x.qty}</MINQTY><REMARKS>${esc(x.sets.join(', ').slice(0, 250))}</REMARKS><NOTIFY>N</NOTIFY></ITEM>`
    ).join('\n') + '\n</INVENTORY>';
    document.getElementById('msBoard').innerHTML = `
      <div class="ms-tabs">
        <button class="ms-tab active" data-ms="sets">By set</button>
        ${allFigs.length ? `<button class="ms-tab" data-ms="figs">Minifigs (${allFigs.length})</button>` : ''}
        <button class="ms-tab" data-ms="shop">Shopping list</button>
      </div>
      <div class="ms-pieces-wrap">${pieceChips}</div>
      <div class="ms-pane" data-pane="sets">
        <div class="ms-sort"><input class="ms-search ms-set-search" type="search" placeholder="Search sets or parts…" aria-label="Search sets"></div>
        <div class="ms-sets-list">${setsHtml('')}</div>
      </div>
      <div class="ms-pane" data-pane="figs" style="display:none">
        <p class="ms-intro">Every minifigure that's missing parts. Ones from a set we own are also listed under that set. Tap a part's number or "Buy on BrickLink" to see it for sale in the right colour.</p>
        <div class="ms-sort">Sort: <button class="ms-sort-btn active" data-order="theme">By theme</button><button class="ms-sort-btn" data-order="name">A to Z</button><button class="ms-sort-btn" data-order="most">Most missing</button><input class="ms-search" type="search" placeholder="Search minifigs or parts…" aria-label="Search minifigs"></div>
        <div class="ms-figs">${figsHtml('theme')}</div>
      </div>
      <div class="ms-pane" data-pane="shop" style="display:none">
        <div class="ms-shop-head"><p>Every missing piece in one list. The same piece in the same colour is combined.</p>
          <div class="ms-actions"><button class="ms-copy" type="button">Copy list</button>
          ${buyable.length ? `<button class="ms-copy ms-wanted" type="button" title="Upload on BrickLink: Want > Upload, then Buy All">BrickLink wanted list (${buyable.length})</button>` : ''}</div></div>
        ${costNote}
        <div class="table-container"><table class="ms-table"><thead><tr><th>Qty</th><th>Piece</th><th>Colour</th><th>Part / element</th><th>Est. price</th><th>Needed for</th></tr></thead><tbody>${rows}</tbody>
          <tfoot><tr><td></td><td colspan="3"><strong>Total</strong></td><td class="ms-price"><strong>${costRounded}</strong></td><td></td></tr></tfoot></table></div>
        ${buyable.length ? '<p class="ms-intro">To buy everything at once: download the wanted list, then on BrickLink go to Want &rarr; Upload, open the file, and use "Buy All" to find shops that have the pieces.</p>' : ''}
      </div>`;
    const board = document.getElementById('msBoard');
    let figOrder = 'theme';
    const figSearch = board.querySelector('[data-pane="figs"] .ms-search');
    const setSearch = board.querySelector('.ms-set-search');
    setSearch.addEventListener('input', () => { board.querySelector('.ms-sets-list').innerHTML = setsHtml(setSearch.value); });
    board.querySelector('.ms-sets-list').addEventListener('toggle', e => {
      const d = e.target;
      if (!d.classList || !d.classList.contains('ms-group-wrap') || setSearch.value.trim()) return;
      if (d.open) openSetThemes.add(d.dataset.theme); else openSetThemes.delete(d.dataset.theme);
    }, true);
    const redrawFigs = () => { board.querySelector('.ms-figs').innerHTML = figsHtml(figOrder, figSearch.value); };
    board.querySelectorAll('.ms-sort-btn').forEach(b => b.addEventListener('click', () => {
      board.querySelectorAll('.ms-sort-btn').forEach(x => x.classList.toggle('active', x === b));
      figOrder = b.dataset.order;
      redrawFigs();
    }));
    figSearch.addEventListener('input', redrawFigs);
    // Remember which theme sections were opened by hand (not by a search) so they stay open
    board.querySelector('.ms-figs').addEventListener('toggle', e => {
      const d = e.target;
      if (!d.classList || !d.classList.contains('ms-group-wrap') || figSearch.value.trim()) return;
      if (d.open) openThemes.add(d.dataset.theme); else openThemes.delete(d.dataset.theme);
    }, true);
    board.querySelectorAll('.ms-piece-btn').forEach(b => b.addEventListener('click', () => {
      board.querySelectorAll('.ms-piece-btn').forEach(x => x.classList.toggle('active', x === b));
      pieceFilter = b.dataset.piece;
      board.querySelector('.ms-sets-list').innerHTML = setsHtml(setSearch.value);
      redrawFigs();
    }));
    board.querySelectorAll('.ms-tab').forEach(b => b.addEventListener('click', () => {
      board.querySelector('.ms-pieces-wrap').style.display = b.dataset.ms === 'shop' ? 'none' : '';
      board.querySelectorAll('.ms-tab').forEach(x => x.classList.toggle('active', x === b));
      board.querySelectorAll('.ms-pane').forEach(p => { p.style.display = p.dataset.pane === b.dataset.ms ? '' : 'none'; });
    }));
    board.querySelector('.ms-copy:not(.ms-wanted)').addEventListener('click', e => {
      const btn = e.currentTarget;
      const done = () => { btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = 'Copy list'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => window.prompt('Copy this list:', text));
      else window.prompt('Copy this list:', text);
    });
    const wantedBtn = board.querySelector('.ms-wanted');
    if (wantedBtn) wantedBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([wantedXml], { type: 'text/xml' }));
      a.download = 'missing-pieces-wanted-list.xml';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  function renderBuilders() {
    const builders = {};
    sets.forEach(s => {
      const list = s.builtBy || [];
      [...new Set(list)].forEach(name => {
        const count = list.filter(n => n === name).length;
        const credited = s.pieces * count / list.length;
        if (!builders[name]) builders[name] = { name, pieces: 0, sets: [] };
        builders[name].pieces += credited;
        builders[name].sets.push({ set: s, credited, share: shareLabel(count, list.length) });
      });
    });
    const ranked = Object.values(builders).sort((a, b) => b.pieces - a.pieces);
    const loggedPieces = ranked.reduce((a, b) => a + b.pieces, 0);
    const biggest = sets.filter(s => s.builtBy && s.builtBy.length).sort((a, b) => b.pieces - a.pieces)[0];
    // Builders are only tracked for the 100 largest sets
    const top100 = sets.slice().sort((a, b) => b.pieces - a.pieces).slice(0, 100);
    const unlogged = top100.filter(s => !s.builtBy && s.condition === 'Built/Displayed');
    const unloggedPieces = unlogged.reduce((a, s) => a + s.pieces, 0);

    document.getElementById('bdStats').innerHTML = `
      <div class="mf-stat-card">
        <div class="mf-stat-label">Pieces Logged</div>
        <div class="mf-stat-value accent">${Math.round(loggedPieces).toLocaleString()}</div>
        <div class="mf-stat-sub">across ${sets.filter(s => s.builtBy).length} sets</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Leader</div>
        <div class="mf-stat-value">${ranked[0] ? ranked[0].name : '—'}</div>
        <div class="mf-stat-sub">${ranked[1] ? 'ahead by ' + Math.round(ranked[0].pieces - ranked[1].pieces).toLocaleString() + ' pieces' : ''}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Biggest Single Build</div>
        <div class="mf-stat-value">${biggest ? biggest.pieces.toLocaleString() : '—'}</div>
        <div class="mf-stat-sub">${biggest ? biggest.name + ' · ' + biggest.builtBy.join(' & ') : ''}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Unknown Builder</div>
        <div class="mf-stat-value">${unlogged.length}</div>
        <div class="mf-stat-sub">of the 100 largest sets · ${unloggedPieces.toLocaleString()} pieces</div>
      </div>
    `;

    const medals = ['🥇', '🥈', '🥉'];
    document.getElementById('bdBoard').innerHTML = ranked.map((b, i) => {
      const pct = loggedPieces ? b.pieces / loggedPieces * 100 : 0;
      const rows = b.sets.sort((x, y) => y.credited - x.credited).map(({ set, credited, share }) => `
        <div class="bd-set">
          <span class="bd-set-name">${set.name}${share ? ` <span class="bd-share">${share}</span>` : ''}${set.needsParts ? ' <span class="bd-wip">waiting on parts</span>' : set.condition === 'Building' ? ` <span class="bd-wip">${set.rebuild ? 'being rebuilt' : 'in progress'}</span>` : set.condition === 'To Build' ? ` <span class="bd-wip">${set.rebuild ? 'currently broken' : 'not started'}</span>` : ''}</span>
          <span class="bd-set-pieces">${Math.round(credited).toLocaleString()}</span>
        </div>`).join('');
      return `
        <div class="bd-card">
          <div class="bd-head">
            <span class="bd-rank">${medals[i] || '#' + (i + 1)}</span>
            <span class="bd-name">${b.name}</span>
            <span class="bd-total">${Math.round(b.pieces).toLocaleString()} <small>pieces</small></span>
          </div>
          <div class="bd-bar"><div class="bd-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
          <div class="bd-meta">${b.sets.length} builds · ${pct.toFixed(0)}% of logged pieces</div>
          <details class="bd-sets">
            <summary>Show builds</summary>
            ${rows}
          </details>
        </div>`;
    }).join('') + (unlogged.length ? `
        <div class="bd-card bd-unknown">
          <div class="bd-head">
            <span class="bd-rank">?</span>
            <span class="bd-name">Unknown builder</span>
            <span class="bd-total">${unloggedPieces.toLocaleString()} <small>pieces</small></span>
          </div>
          <div class="bd-meta">${unlogged.length} built sets among the 100 largest with no builder logged yet</div>
          <details class="bd-sets">
            <summary>Show sets</summary>
            ${unlogged.slice().sort((x, y) => y.pieces - x.pieces).map(set => `
            <div class="bd-set">
              <span class="bd-set-name">${set.name} <span class="bd-share">${set.setNumber}</span></span>
              <span class="bd-set-pieces">${set.pieces.toLocaleString()}</span>
            </div>`).join('')}
          </details>
        </div>` : '');
  }

  // ===================================================================
  // PRICE HISTORY
  // ===================================================================

  const PRICE_SERIES = [
    { key: 'value', label: 'Collection value', color: '#dc2626' },
    { key: 'new',   label: 'Boxed (new)',      color: '#2563eb' },
    { key: 'used',  label: 'Used',             color: '#16a34a' },
  ];

  const HISTORY = (typeof PRICE_HISTORY !== 'undefined') ? PRICE_HISTORY : {};
  const DATES = (typeof SET_DATES !== 'undefined') ? SET_DATES : {};
  // Pull the chart window out to a retirement this close to the tracked prices
  const RETIRE_REACH = 150 * 864e5;

  function parseDay(d) {
    const [y, m = 1, day = 1] = d.split('-').map(Number);
    return new Date(y, m - 1, day);
  }

  // Purchase dates can be a full day ("2026-03-14"), a month ("2026-03") or just a year ("2026")
  function fmtBought(d) {
    const parts = d.split('-').length;
    return parts === 1 ? d : parts === 2 ? fmtMonth(parseDay(d)) : fmtDay(parseDay(d));
  }

  function fmtDay(d) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function fmtMonth(d) {
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  // "Retired Dec 2022" / "Retiring Dec 2026" from Brickset's LEGO.com exit date
  // "Retiring soon" badge for sets LEGO is expected to retire within the next 6 months
  const RETIRING_SOON_DAYS = 183;
  function retiringBadge(setNumber) {
    const exit = DATES[setNumber] && DATES[setNumber].exit;
    if (!exit) return '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = (parseDay(exit) - today) / 864e5;
    if (days < 0 || days > RETIRING_SOON_DAYS) return '';
    return ` <span class="retiring-badge" title="Expected to retire ${fmtMonth(parseDay(exit))}">Retiring soon</span>`;
  }

  function retirementLabel(exit, today) {
    return (exit <= today ? 'Retired ' : 'Retiring ') + fmtMonth(exit);
  }

  function renderPriceChart(hist, exitDate, paid, boughtDate) {
    const series = PRICE_SERIES
      .filter(s => hist[s.key] && hist[s.key].length)
      .map(s => ({ ...s, points: hist[s.key].map(p => ({ t: parseDay(p[0]), v: p[1], src: p[2] })) }));
    if (!series.length) return '';

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const all = series.flatMap(s => s.points);
    let tMin = Math.min(...all.map(p => p.t));
    let tMax = Math.max(today, ...all.map(p => p.t));
    const exit = exitDate ? parseDay(exitDate) : null;
    if (exit && exit < tMin && tMin - exit <= RETIRE_REACH) tMin = +exit - 14 * 864e5;
    if (exit && exit > tMax && exit - tMax <= RETIRE_REACH) tMax = +exit + 14 * 864e5;
    const bought = boughtDate ? parseDay(boughtDate) : null;
    if (bought && bought < tMin && tMin - bought <= RETIRE_REACH) tMin = +bought - 14 * 864e5;
    if (tMax - tMin < 30 * 864e5) tMin = tMax - 30 * 864e5;
    const vals = all.map(p => p.v).concat(paid > 0 ? [paid] : []);
    let vMin = Math.min(...vals);
    let vMax = Math.max(...vals);
    const padV = Math.max((vMax - vMin) * 0.15, vMax * 0.05, 5);
    vMin = Math.max(0, vMin - padV);
    vMax = vMax + padV;

    const W = 640, H = 270, L = 56, R = 16, T = 26, B = 30;
    const x = t => L + (t - tMin) / (tMax - tMin) * (W - L - R);
    const y = v => T + (1 - (v - vMin) / (vMax - vMin)) * (H - T - B);

    let svg = `<svg class="ph-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price history chart">`;

    // Price gridlines
    for (let i = 0; i <= 4; i++) {
      const v = vMin + (vMax - vMin) * i / 4;
      svg += `<line class="ph-grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/>`;
      svg += `<text class="ph-axis" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    }

    // Month labels
    const m = new Date(tMin);
    m.setDate(1);
    m.setMonth(m.getMonth() + 1);
    const months = [];
    for (; m <= tMax; m.setMonth(m.getMonth() + 1)) months.push(new Date(m));
    const step = Math.ceil(months.length / 8);
    months.forEach((d, i) => {
      if (i % step) return;
      const label = d.toLocaleDateString('en-US', { month: 'short' }) + (d.getMonth() === 0 ? ` '${String(d.getFullYear()).slice(2)}` : '');
      svg += `<text class="ph-axis" x="${x(d)}" y="${H - 8}" text-anchor="middle">${label}</text>`;
    });

    // What we paid, as a flat reference line
    if (paid > 0) {
      svg += `<line class="ph-paid" x1="${L}" x2="${W - R}" y1="${y(paid)}" y2="${y(paid)}"/>`;
      svg += `<text class="ph-paid-label" x="${W - R - 4}" y="${y(paid) - 5}" text-anchor="end">Paid ${fmt(paid)}</text>`;
    }

    // Purchase marker: a diamond on the paid line (or the baseline) on the day we bought it
    if (bought && bought >= tMin && bought <= tMax) {
      const bx = x(bought), by = paid > 0 ? y(paid) : H - B;
      const anchor = bx > W - R - 70 ? 'end' : bx < L + 70 ? 'start' : 'middle';
      svg += `<path class="ph-bought" d="M${bx} ${by - 6} L${bx + 6} ${by} L${bx} ${by + 6} L${bx - 6} ${by} Z"><title>Bought ${fmtDay(bought)}</title></path>`;
      svg += `<text class="ph-paid-label" x="${bx}" y="${by + 18}" text-anchor="${anchor}">Bought ${fmtDay(bought)}</text>`;
    }

    // Retirement marker: a line when it falls inside the chart, else a label at the nearest edge
    if (exit) {
      const label = retirementLabel(exit, today);
      if (exit >= tMin && exit <= tMax) {
        const ex = x(exit);
        const anchor = ex > W - R - 90 ? 'end' : ex < L + 90 ? 'start' : 'middle';
        svg += `<line class="ph-retire" x1="${ex}" x2="${ex}" y1="${T - 4}" y2="${H - B}"/>`;
        svg += `<text class="ph-retire-label" x="${ex}" y="${T - 10}" text-anchor="${anchor}">${label}</text>`;
      } else if (exit < tMin) {
        svg += `<text class="ph-retire-label" x="${L}" y="${T - 10}" text-anchor="start">← ${label}</text>`;
      } else {
        svg += `<text class="ph-retire-label" x="${W - R}" y="${T - 10}" text-anchor="end">${label} →</text>`;
      }
    }

    series.forEach(s => {
      const pts = s.points.map(p => `${x(p.t)},${y(p.v)}`).join(' ');
      const last = s.points[s.points.length - 1];
      if (s.points.length > 1) {
        svg += `<polyline class="ph-line" points="${pts}" stroke="${s.color}"/>`;
      }
      // Dashed carry-forward from the last known price to today
      if (last.t < today) {
        svg += `<line class="ph-carry" x1="${x(last.t)}" y1="${y(last.v)}" x2="${x(today)}" y2="${y(last.v)}" stroke="${s.color}"/>`;
      }
      s.points.forEach(p => {
        const hollow = p.src ? ' ph-dot-est' : '';
        svg += `<circle class="ph-dot${hollow}" cx="${x(p.t)}" cy="${y(p.v)}" r="3.5" stroke="${s.color}" fill="${p.src ? '#fff' : s.color}"` +
          ` data-date="${fmtDay(p.t)}" data-label="${s.label}" data-value="${fmt(p.v)}" data-color="${s.color}"${p.src ? ` data-src="${p.src}"` : ''}/>`;
      });
    });

    svg += `<line class="ph-guide" x1="0" x2="0" y1="${T}" y2="${H - B}" visibility="hidden"/>`;
    return `<div class="ph-chart-wrap">${svg}</svg><div class="ph-tip" hidden></div></div>`;
  }

  function openPriceModal(setNumber) {
    const item = sets.find(s => s.setNumber === setNumber) ||
      possibleSets.find(s => s.setNumber === setNumber) ||
      (WISHLIST_DATA.items || []).find(i => i.setNumber === setNumber);
    if (!item) return;
    const hist = HISTORY[setNumber] || {};

    const stats = PRICE_SERIES.filter(s => hist[s.key] && hist[s.key].length).map(s => {
      const pts = hist[s.key];
      const first = pts[0][1], last = pts[pts.length - 1][1];
      const change = last - first;
      const changeHtml = pts.length > 1
        ? `<span class="appreciation ${change >= 0 ? 'positive' : 'negative'}">${change >= 0 ? '↑' : '↓'} ${fmt(Math.abs(change))} (${pct(change / first * 100)}) since ${fmtDay(parseDay(pts[0][0]))}</span>`
        : `<span class="ph-stat-sub">Tracked since ${fmtDay(parseDay(pts[0][0]))}</span>`;
      return `<div class="ph-stat">
        <div class="ph-stat-label"><span class="dot" style="background:${s.color}"></span>${s.label}</div>
        <div class="ph-stat-value">${fmt(last)}</div>
        ${changeHtml}
      </div>`;
    }).join('');

    const hasEstimates = Object.values(hist).some(pts => pts.some(p => p[2]));
    const exitDate = DATES[setNumber] && DATES[setNumber].exit;
    const paid = typeof item.paid === 'number' ? item.paid : null;
    const chart = renderPriceChart(hist, exitDate, paid, item.bought && item.bought.length === 10 ? item.bought : null);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const retireHtml = exitDate ? ` &middot; <span class="ph-retire-tag">${retirementLabel(parseDay(exitDate), today)}</span>` : '';

    let modal = document.getElementById('priceModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'priceModal';
      modal.className = 'ph-overlay';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.ph-close')) closePriceModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePriceModal();
      });
    }

    let paidHtml = '';
    if (paid !== null) {
      const now = item.currentValue != null ? item.currentValue : null;
      const gain = now !== null ? now - paid : null;
      paidHtml = `<div class="ph-stat">
        <div class="ph-stat-label"><span class="dot paid-dot"></span>What we paid${item.boughtFrom ? ` at ${item.boughtFrom}` : ''}</div>
        <div class="ph-stat-value">${fmt(paid)}</div>
        ${item.bought ? `<span class="ph-stat-sub">Bought ${fmtBought(item.bought)}</span><br>` : ''}
        ${gain !== null ? `<span class="appreciation ${gain >= 0 ? 'positive' : 'negative'}">${gain >= 0 ? '↑' : '↓'} ${fmt(Math.abs(gain))}${paid > 0 ? ` (${pct(gain / paid * 100)})` : ''} vs. value now</span>` : ''}
      </div>`;
    }

    const isOwned = sets.some(s => s.setNumber === setNumber);

    modal.innerHTML = `<div class="ph-modal" role="dialog" aria-modal="true" aria-label="Price history for ${item.name}">
      <div class="ph-header">
        <div>
          <div class="ph-title">${item.name}</div>
          <div class="ph-subtitle">${item.setNumber} &middot; ${item.theme}${item.pieces ? ` &middot; ${item.pieces.toLocaleString()} pcs` : ''}${retireHtml}</div>
        </div>
        <button class="ph-close" title="Close" aria-label="Close">&times;</button>
      </div>
      ${setImageHtml(item.setNumber, item.name)}
      ${setLinksHtml(item.setNumber, item.year, item.instructionsPdf, item)}
      ${chart ? `<div class="ph-stats">${stats}${paidHtml}</div>${chart}` : '<p class="ph-empty">No price history recorded for this set yet. It will start building the next time prices are checked.</p>'}
      ${isOwned ? missingPiecesHtml(item.missing, completeValue(item)) : ''}
      ${setMinifigsHtml(item)}
      <p class="ph-footnote">Prices are BrickLink's average sold price over the last 6 months. The dashed line carries the last known price forward to today.${exitDate ? ' Retirement is the date the set left LEGO.com in the US, per Brickset; future dates are LEGO\'s expected retirement.' : ''}${hasEstimates ? ' Hollow dots are BrickEconomy estimates, used while BrickLink data was unavailable.' : ''} Some jumps reflect changes in how values were calculated, such as the Oct 2026 Brickify refresh, rather than market moves.</p>
    </div>`;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    wireChartHover(modal.querySelector('.ph-chart-wrap'));
    const pickBtn = modal.querySelector('.ph-pick-btn');
    if (pickBtn) pickBtn.addEventListener('click', () => {
      pickBtn.remove();
      openPicker(modal.querySelector('.ph-picker'), item);
    });
  }

  // Used value of one minifig by BrickLink id, or null if we don't have a price
  function figValue(id) {
    const f = ALL_MINIFIGS.find(m => m.id === id);
    if (f && f.currentValue) return f.currentValue;
    // Figs we no longer have aren't in the minifig lists; use the missing-pieces price instead
    const p = typeof PART_PRICES !== 'undefined' ? PART_PRICES[id + '|0'] : null;
    if (typeof p === 'number') return p;
    // Figs from wishlist sets we don't own
    const w = typeof SET_MINIFIG_VALUES !== 'undefined' ? SET_MINIFIG_VALUES[id] : null;
    return typeof w === 'number' ? w : null;
  }

  // Minifigs we have (figsFound) from a lot's sets that aren't confirmed yet: { n, value }.
  // Only for lots marked countFigs. Once a set moves into the collection its figures are part of
  // the set's own value, so they drop out of here and are never counted twice.
  // list: one entry per figure id, { id, qty, name, from, parts (still needed), value (all copies) }.
  function lotFigs(lotId) {
    const lot = (LEGO_DATA.lots || {})[lotId] || {};
    if (!lot.countFigs) return { n: 0, value: 0, list: [] };
    const lists = typeof SET_MINIFIG_LISTS !== 'undefined' ? SET_MINIFIG_LISTS : {};
    const list = [];
    const add = (id, name) => list.push({ id, qty: 1, name: name || id, from: null, parts: [], value: figValue(id) || 0 });
    possibleSets.filter(s => s.lot === lotId && !s.clue).forEach(s => {
      figsWeHave(s).forEach(f => list.push({ id: f.id, qty: f.qty, name: f.name, from: s, parts: f.parts, value: f.worth }));
      (s.figsKept || []).forEach(id => add(id, (s.figsKeptNames || {})[id]));
    });
    // looseFigs: figures from the lot whose set isn't on the list (e.g. the Dragon Knight from Outpost Attack)
    (lot.looseFigs || []).forEach(id => {
      const f = Object.values(lists).flat().find(x => x[0] === id);
      add(id, f && f[2]);
    });
    return { list, n: list.reduce((t, f) => t + f.qty, 0), value: list.reduce((t, f) => t + f.value, 0) };
  }

  // The figures from a set's list that we actually have: [{ id, qty, name, worth, parts }].
  // worth is the used value of all copies, less any parts they still need (parts).
  function figsWeHave(item) {
    const figs = (typeof SET_MINIFIG_LISTS !== 'undefined' ? SET_MINIFIG_LISTS : {})[item.setNumber] || [];
    const missing = item.missing || [];
    return figs.map(([id, setQty, name]) => {
      const gone = missing.filter(m => m.missingFig === id || (m.type === 'M' && m.part === id));
      const found = item.figsFound ? item.figsFound.includes(id) : !item.possible;
      const qty = found ? Math.max(0, Math.min(setQty, (item.figsHave || {})[id] || setQty) - gone.reduce((a, m) => a + (m.qty || 1), 0)) : 0;
      const parts = missing.filter(m => m.fig === id && !gone.includes(m));
      return { id, qty, name, parts, worth: Math.max(0, (figValue(id) || 0) * qty - missingCost(parts).total) };
    }).filter(f => f.qty);
  }

  // A set's minifigures in numbers: how many we have and what they're worth. null if there's no list or none came with it.
  function figSummary(item) {
    const figs = (typeof SET_MINIFIG_LISTS !== 'undefined' ? SET_MINIFIG_LISTS : {})[item.setNumber];
    if (!figs || !figs.length) return null;
    const total = figs.reduce((a, f) => a + f[1], 0);
    // figsFound lists the figures we have so far (figsHave gives a count when it's fewer than the set's);
    // without it, an owned set has everything not logged as missing.
    const known = !item.possible || !!item.figsFound;
    const have = figsWeHave(item);
    const allWorth = figs.reduce((a, f) => a + (figValue(f[0]) || 0) * f[1], 0);
    const haveWorth = have.reduce((a, f) => a + f.worth, 0);
    const haveN = have.reduce((a, f) => a + f.qty, 0);
    const showHave = known && allWorth - haveWorth > 0.005;
    return { total, allWorth, haveWorth, haveN, known, showHave };
  }

  // Used value of a bulk-purchase set with only the minifigures we have; null when none are missing.
  // Uses the complete used price less the missing figures' share.
  function valueWithFigs(item) {
    const full = item.valueUsed || item.currentValue;
    const f = item.lot && full ? figSummary(item) : null;
    if (!f || !f.allWorth || (f.known && !f.showHave)) return null;
    const bricks = Math.max(full - f.allWorth, full * 0.25);
    return f.known ? bricks + (full - bricks) * (f.haveWorth / f.allWorth) : bricks;
  }

  // Sets we're not going to finish (unable / unlikely): the minifigures we're keeping, { n, value }, or null.
  // figsKept: [ids] on the set for figures kept with it that aren't on its official list.
  function figsOnly(item) {
    if (!item.unable && !item.unlikely) return null;
    const f = figSummary(item);
    const kept = item.figsKept || [];
    const n = (f && f.known ? f.haveN : 0) + kept.length;
    return n ? { n, value: (f && f.known ? f.haveWorth : 0) + kept.reduce((t, id) => t + (figValue(id) || 0), 0) } : null;
  }

  // Sets from a bulk purchase: used price if the set is complete, and with only the minifigs we have.
  // The missing figures' value comes off the complete price. Figures sold one by one can add up to more
  // than the set itself, so the bricks alone never go below a quarter of the complete price.
  function setPriceHtml(item, f) {
    const full = item.valueUsed || item.currentValue;
    if (!item.lot || !full) return '';
    const box = (label, value, sub) => `<div class="sp-box"><span>${label}</span><b>${fmt(value)}</b><small>${sub}</small></div>`;
    let boxes = box('Complete', full, f ? `with ${f.total === 1 ? 'its minifigure' : `all ${f.total} minifigures`}${f.known && !f.showHave ? (f.total === 1 ? ', which we have' : ', and we have them all') : ''}` : 'no minifigures in this set');
    const now = valueWithFigs(item);
    const keep = figsOnly(item);
    if (keep) {
      boxes += box('Minifigs only', keep.value, `the ${keep.n === 1 ? 'one' : keep.n} we're keeping`);
    } else if (now !== null) {
      boxes += !f.known || !f.haveN
        ? box('Without minifigures', now, f.known ? 'none found yet' : 'not sure which ones we have')
        : box('With the minifigures we have', now, `${f.haveN} of ${f.total}${f.haveN === f.total ? ', some need parts' : ''}`);
    }
    return `<div class="sf-title">Used price</div><div class="sp-row">${boxes}</div><p class="sf-note sp-note">Estimates. ${keep ? "We don't plan to finish this set, so only the minifigures count." : 'This assumes all the bricks are there.'}</p>`;
  }

  // Every minifig that came in the set (set-minifig-lists.js, from BrickLink), with picture, value
  // and whether it's missing or missing parts according to the set's missing list
  function setMinifigsHtml(item) {
    const lists = typeof SET_MINIFIG_LISTS !== 'undefined' ? SET_MINIFIG_LISTS : {};
    const figs = lists[item.setNumber];
    if (!figs) return '';
    // [] in the list: BrickLink confirms the set came without minifigures
    if (!figs.length) return '<div class="sf-wrap">' + setPriceHtml(item, null) + '<div class="sf-title">Minifigures</div><p class="sf-note">This set didn\'t come with any minifigures.</p></div>';
    const valueOf = figValue;
    const missing = item.missing || [];
    const total = figs.reduce((a, f) => a + f[1], 0);
    const cards = figs.map(([id, qty, name]) => {
      const whole = missing.filter(m => m.missingFig === id || (m.type === 'M' && m.part === id));
      const parts = missing.filter(m => m.fig === id && !(m.missingFig === id || m.type === 'M'));
      const status = whole.length
        ? `<span class="sf-status sf-gone">Missing${qty > 1 && whole.reduce((a, m) => a + (m.qty || 1), 0) < qty ? ` ${whole.reduce((a, m) => a + (m.qty || 1), 0)} of ${qty}` : ''}</span>`
        : parts.length
          ? `<span class="sf-status sf-parts" title="${parts.map(m => `${m.qty || 1}x ${m.name} (${m.color || ''})`).join(', ').replace(/"/g, '&quot;')}">Missing parts</span>`
          : '';
      // figsHave: { id: n } on the set when we have more copies than the set came with
      const have = (item.figsHave || {})[id];
      const extra = have && have > qty
        ? `<span class="sf-status sf-have" title="The set comes with ${qty}; we have ${have}">We have ${have}</span>`
        : '';
      // figsFound: [ids] on a possible build for figures we've found (fully or in part) in the bins
      const found = (item.figsFound || []).includes(id) && !whole.length
        ? `<span class="sf-status sf-have">Found</span>`
        : item.figsFound && !whole.length ? `<span class="sf-status sf-parts">Not found yet</span>` : '';
      const [title, detail] = name.split(/ - (.+)/);
      const val = valueOf(id);
      return `<div class="sf-card${whole.length ? ' sf-card-gone' : ''}">
        ${qty > 1 ? `<span class="mp-qty">${qty}&times;</span>` : ''}
        ${imgTag(minifigImgUrls(id))}
        <div class="sf-name">${title}</div>
        ${detail ? `<div class="sf-detail">${detail}</div>` : ''}
        <div class="sf-meta"><a href="https://www.bricklink.com/v2/catalog/catalogitem.page?M=${encodeURIComponent(id)}" target="_blank" rel="noopener">${id}</a>${val ? ` &middot; ${fmtFull(val)}` : ''}</div>
        ${found}${status}${extra}
      </div>`;
    }).join('');
    const { allWorth, haveWorth, haveN, known, showHave } = figSummary(item);
    const unpriced = figs.filter(f => !valueOf(f[0])).length;
    const totals = allWorth ? `<div class="sf-totals">
        <span>${total === 1 ? 'Minifigure' : `All ${total} minifigures`} <b>${fmtFull(allWorth)}${unpriced ? '+' : ''}</b></span>
        ${showHave ? `<span>We have ${haveN} of ${total} <b>${fmtFull(haveWorth)}</b></span><span>Missing <b>${fmtFull(allWorth - haveWorth)}</b></span>` : ''}
      </div>` : '';
    return `<div class="sf-wrap">
      ${setPriceHtml(item, figSummary(item))}
      <div class="sf-title">Minifigures (${total})</div>
      ${totals}
      <div class="sf-grid">${cards}${(item.figsKept || []).map(id => `<div class="sf-card">
        ${imgTag(minifigImgUrls(id))}
        <div class="sf-name">${(item.figsKeptNames || {})[id] || id}</div>
        <div class="sf-detail">From another set</div>
        <div class="sf-meta"><a href="https://www.bricklink.com/v2/catalog/catalogitem.page?M=${encodeURIComponent(id)}" target="_blank" rel="noopener">${id}</a>${figValue(id) ? ` &middot; ${fmtFull(figValue(id))}` : ''}</div>
        <span class="sf-status sf-have">Found</span>
      </div>`).join('')}</div>
      <p class="sf-note">From BrickLink's list for this set. Values are recent used sales on BrickLink (some from BrickEconomy).</p>
    </div>`;
  }

  // Catalog id for Brickset/Rebrickable/BrickLink, e.g. "6862-2". LEGO reused some set numbers,
  // so a set can say variant: 2 in data.js to point at the right one (default -1).
  function setCatalogId(setNumber) {
    const base = String(setNumber).match(/^\d+/);
    if (!base) return '';
    const s = LEGO_DATA.sets.find(x => x.setNumber === setNumber);
    return `${base[0]}-${(s && s.variant) || 1}`;
  }

  // A set can name its own picture with image: "<url>" (for sets Brickset has no good photo of)
  function customSetImage(setNumber) {
    const s = LEGO_DATA.sets.find(x => x.setNumber === setNumber) ||
      (typeof WISHLIST_DATA !== 'undefined' ? (WISHLIST_DATA.items || []).find(x => x.setNumber === setNumber) : null);
    return (s && s.image) || '';
  }

  // Official set picture from Brickset; hidden if there isn't one
  function setImageHtml(setNumber, name) {
    const id = setCatalogId(setNumber);
    if (!id) return '';
    const own = customSetImage(setNumber);
    if (own) return `<div class="ph-set-img"><img src="${own}" alt="${name}" onerror="this.parentNode.remove()"></div>`;
    return `<div class="ph-set-img"><img src="https://images.brickset.com/sets/images/${id}.jpg" alt="${name}" onerror="if(!this.dataset.bl){this.dataset.bl=1;this.src='https://img.bricklink.com/ItemImage/SN/0/${id}.png'}else{this.parentNode.remove()}"></div>`;
  }

  // Links to LEGO's building instructions and the set's parts list
  function setLinksHtml(setNumber, year, pdf, item) {
    const base = String(setNumber).match(/^\d+/);
    if (!base) return '';
    const n = base[0];
    // LEGO.com only hosts instructions from about 2002 on; older sets use BrickInstructions' scans
    const instr = year && year < 2002
      ? `https://lego.brickinstructions.com/en/lego_instructions/set/${n}/Instructions`
      : `https://www.lego.com/en-us/service/building-instructions/${n}`;
    return `<div class="ph-links">
      ${pdf ? `<a href="${pdf}" target="_blank" rel="noopener">${(item && item.pdfLabel) || 'Enhanced instructions + parts (PDF)'} &#8599;</a>` : ''}
      ${((item && item.extraPdfs) || []).map(x => `<a href="${x.href}" target="_blank" rel="noopener">${x.label} &#8599;</a>`).join('')}
      <a href="${instr}" target="_blank" rel="noopener">Building instructions &#8599;</a>
      <a href="https://rebrickable.com/sets/${setCatalogId(setNumber) || n + '-1'}/" target="_blank" rel="noopener">Parts list &#8599;</a>
    </div>`;
  }

  // Missing pieces recorded in data.js as missing: [{ qty, part, color, name, note }]
  function missingPiecesHtml(missing, complete) {
    const list = Array.isArray(missing) ? missing : [];
    if (!list.length) return '<p class="ph-missing-none">No missing pieces recorded.</p><button class="ph-pick-btn" type="button">Choose missing pieces from the parts list</button><div class="ph-picker"></div>';
    const total = list.reduce((a, m) => a + (m.qty || 1), 0);
    const rows = list.map((m, i) => missingCardHtml(m, i)).join('');
    return `<div class="ph-missing mp-sortable">
      <div class="ph-missing-title">Missing pieces (${total})</div>
      ${(c => `<div class="ph-missing-cost"><span>Cost to replace</span><b>${costLabel(c) || 'not priced yet'}</b>${complete ? `<span class="ph-complete">Value when complete</span><b class="ms-complete">${fmt(complete)}</b>` : ''}<small>BrickLink average sold price per piece, shipping extra</small></div>`)(missingCost(list))}
      ${list.length > 1 ? missingSortBar() : ''}
      <div class="mp-grid">${rows}</div>
    </div>
    <button class="ph-pick-btn" type="button">Choose missing pieces from the parts list</button>
    <div class="ph-picker"></div>`;
  }

  // BrickLink page for a part, opened on the "for sale" tab in the right colour when we know it
  function bricklinkPartUrl(m) {
    if (!m.part) return '';
    const p = encodeURIComponent(m.part);
    if (m.type === 'M') return `https://www.bricklink.com/v2/catalog/catalogitem.page?M=${p}#T=S`;  // a whole minifigure
    return m.colorId != null
      ? `https://www.bricklink.com/v2/catalog/catalogitem.page?P=${p}&idColor=${m.colorId}#T=S&C=${m.colorId}`
      : `https://www.bricklink.com/v2/catalog/catalogitem.page?P=${p}`;
  }

  // ---- Image fallbacks: BrickLink images go down when BrickLink does, so every BrickLink
  // image gets backups (Brickset part photos, BrickEconomy minifig thumbnails).
  window.nextImg = function (img) {
    const alts = (img.dataset.alt || '').split('|').filter(Boolean);
    if (alts.length) { img.dataset.alt = alts.slice(1).join('|'); img.src = alts[0]; return; }
    if (img.dataset.hide === 'remove') img.parentNode && img.parentNode.remove();
    else img.style.visibility = 'hidden';
  };
  function minifigImgUrls(id) {
    if (!id) return [];
    const e = encodeURIComponent(id);
    const unpadded = String(id).replace(/^([a-z]+)0(\d{3}[a-z]?)$/i, '$1$2');
    const urls = [`https://img.bricklink.com/ItemImage/MN/0/${e}.png`,
      `https://www.brickeconomy.com/resources/images/minifigs/${encodeURIComponent(unpadded)}_thumb.png`];
    if (unpadded !== id) urls.push(`https://www.brickeconomy.com/resources/images/minifigs/${e}_thumb.png`);
    return urls;
  }
  // BrickLink color name -> Rebrickable color id, for Rebrickable part images
  const RB_COLOR = {"Black":0,"Blue":1,"Brown":6,"Dark Blue":272,"Dark Bluish Gray":72,"Dark Brown":308,"Dark Gray":8,"Dark Orange":484,"Dark Red":320,"Dark Tan":28,"Flat Silver":179,"Green":2,"Light Bluish Gray":71,"Light Gray":7,"Light Nougat":78,"Medium Nougat":84,"Olive Green":326,"Orange":25,"Pearl Dark Gray":148,"Pearl Gold":297,"Pearl Titanium":1103,"Red":4,"Reddish Brown":70,"Sand Blue":379,"Trans-Bright Green":35,"Trans-Light Blue":41,"Trans-Purple":52,"Trans-Red":36,"White":15,"Yellow":14,"Bright Light Yellow":226,"Trans-Dark Blue":33,"Trans-Neon Green":42,"Lime":27,"Tan":19,"Dark Purple":85,"Metallic Silver":80,"Medium Blue":73,"Dark Green":288,"Sand Green":378,"Medium Azure":322,"Dark Pink":5,"Bright Pink":29,"Magenta":26,"Trans-Clear":47,"Trans-Yellow":46,"Trans-Orange":182,"Pearl Light Gray":135,"Chrome Gold":334,"Dark Azure":321,"Nougat":92,"Bright Green":10,"Medium Lavender":30,"Light Aqua":323,"Dark Turquoise":3,"Bright Light Orange":191,"Trans-Neon Orange":57,"Chrome Silver":383,"Metallic Gold":82};
  function rebrickablePartImg(m) {
    const c = RB_COLOR[m.color];
    return c != null && m.part ? `https://cdn.rebrickable.com/media/parts/ldraw/${c}/${encodeURIComponent(m.part)}.png` : '';
  }
  function imgTag(urls, extra) {
    urls = urls.filter(Boolean);
    if (!urls.length) return '';
    return `<img src="${urls[0]}" data-alt="${urls.slice(1).join('|')}" alt="" loading="lazy" onerror="nextImg(this)"${extra || ''}>`;
  }

  // Broad kind of piece for sorting a missing list by type ("Brick", "Plate", "Minifig parts"...)
  const PART_KINDS = ['Whole minifigs', 'Minifig parts', 'Brick', 'Plate', 'Tile', 'Slope', 'Wedge', 'Arch', 'Panel', 'Technic', 'Hinge', 'Support', 'Bar', 'Hose', 'Chain', 'Plant', 'Turntable', 'Seat', 'Antenna', 'Other'];
  function partKind(m) {
    const t = pieceType(m);
    if (t === 'fig') return 'Whole minifigs';
    const n = (m.name || '').toLowerCase();
    if (t !== 'other' && !/technic|brick|plate|tile/.test(n)) return 'Minifig parts';
    const k = PART_KINDS.slice(2, -1).find(x => n.includes(x.toLowerCase()));
    return k || (t !== 'other' || /torso|cape/.test(n) ? 'Minifig parts' : 'Other');
  }
  // Sort bar for a list of missing-piece cards (sorting happens in the page, see the .mp-sort-btn handler)
  function missingSortBar() {
    return `<div class="mp-sortbar">Sort: ${[['', 'As logged'], ['price-desc', 'Price ↓'], ['price-asc', 'Price ↑'], ['type', 'Type'], ['color', 'Colour'], ['qty', 'Quantity']]
      .map(([k, l]) => `<button type="button" class="mp-sort-btn${k ? '' : ' active'}" data-sort="${k}">${l}</button>`).join('')}</div>`;
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('.mp-sort-btn');
    if (!btn) return;
    const wrap = btn.closest('.mp-sortable');
    const grid = wrap && wrap.querySelector('.mp-grid');
    if (!grid) return;
    wrap.querySelectorAll('.mp-sort-btn').forEach(b => b.classList.toggle('active', b === btn));
    const how = btn.dataset.sort;
    const num = (el, k) => parseFloat(el.dataset[k]);
    const cards = [...grid.children];
    const byPrice = (a, b) => num(b, 'total') - num(a, 'total');
    const cmp = {
      '': (a, b) => num(a, 'i') - num(b, 'i'),
      'price-desc': byPrice,
      'price-asc': (a, b) => { const x = num(a, 'total'), y = num(b, 'total'); return (x < 0) - (y < 0) || x - y; },
      'type': (a, b) => num(a, 'kind') - num(b, 'kind') || byPrice(a, b),
      'color': (a, b) => a.dataset.color.localeCompare(b.dataset.color) || byPrice(a, b),
      'qty': (a, b) => num(b, 'qty') - num(a, 'qty') || byPrice(a, b)
    }[how];
    cards.sort(cmp).forEach(c => grid.appendChild(c));
    // Group headings when sorted by type or colour
    grid.querySelectorAll('.mp-group-label').forEach(x => x.remove());
    if (how === 'type' || how === 'color') {
      let last = null;
      [...grid.children].forEach(c => {
        const key = how === 'type' ? c.dataset.kindname : (c.dataset.color || 'Other');
        if (key !== last) {
          const sub = [...grid.children].filter(x => (how === 'type' ? x.dataset.kindname : (x.dataset.color || 'Other')) === key);
          const pcs = sub.reduce((a, x) => a + num(x, 'qty'), 0);
          const cost = sub.reduce((a, x) => a + Math.max(0, num(x, 'total')), 0);
          const h = document.createElement('div');
          h.className = 'mp-group-label';
          h.innerHTML = `${key} <span>${pcs} piece${pcs === 1 ? '' : 's'}${cost ? ' &middot; ' + fmtFull(cost) : ''}</span>`;
          grid.insertBefore(h, c);
          last = key;
        }
      });
    }
  });

  function missingCardHtml(m, i) {
      const blUrl = bricklinkPartUrl(m);
      const part = m.part && m.colorId != null
        ? `<a href="${blUrl}" target="_blank" rel="noopener">${m.part}</a>`
        : m.element
          ? `<a href="https://brickset.com/parts/${encodeURIComponent(m.element)}" target="_blank" rel="noopener">${m.element}</a>`
          : m.part
            ? `<a href="${blUrl}" target="_blank" rel="noopener">${m.part}</a>`
            : '';
      const urls = m.img ? [m.img] : m.type === 'M' ? minifigImgUrls(m.part) : [
        m.element ? `https://images.brickset.com/parts/${encodeURIComponent(m.element)}.jpg` : '',
        rebrickablePartImg(m),
        m.part && m.colorId != null ? `https://img.bricklink.com/ItemImage/PN/${m.colorId}/${encodeURIComponent(m.part)}.png` : ''];
      const img = imgTag(urls) || '<div class="mp-noimg">?</div>';
      const each = partPrice(m), qty = m.qty || 1, kindName = partKind(m);
      const attrs = `data-i="${i || 0}" data-qty="${qty}" data-total="${each != null ? each * qty : -1}" data-kind="${PART_KINDS.indexOf(kindName)}" data-kindname="${kindName}" data-color="${(m.type === 'M' ? 'Whole minifigure' : m.color || '').replace(/"/g, '&quot;')}"`;
      return `<div class="mp-card" ${attrs}>
        <span class="mp-qty">${m.qty || 1}&times;</span>
        ${img}
        <div class="mp-name">${m.name || 'Part'}</div>
        <div class="mp-meta">${m.color || ''}${part ? ` &middot; ${part}` : ''}</div>
        ${m.note ? `<div class="mp-note">${m.note}</div>` : ''}
        ${(each => each != null ? `<div class="mp-price">${fmtFull(each)} each${(m.qty || 1) > 1 ? ` &middot; <b>${fmtFull(each * (m.qty || 1))}</b>` : ''}</div>` : '<div class="mp-price mp-price-none">Not priced yet</div>')(partPrice(m))}
        ${m.part && m.colorId != null ? `<a class="mp-buy" href="${blUrl}" target="_blank" rel="noopener">Buy on BrickLink</a>` : ''}
      </div>`;
  }

  // ---- Missing-pieces picker: browse the set's parts list (inventories/<set>.json) and mark what's missing.
  // Selections are kept in this browser until they're sent to Claude to save in data.js.
  function draftKey(setNumber) { return 'missing-draft-' + setNumber; }

  function loadDraft(setNumber, recorded) {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey(setNumber)) || 'null');
      if (saved) return saved;
    } catch (e) { /* storage unavailable */ }
    const draft = {};
    (recorded || []).forEach(m => { if (m.element) draft[m.element] = m.qty || 1; });
    return draft;
  }

  function saveDraft(setNumber, draft) {
    try { localStorage.setItem(draftKey(setNumber), JSON.stringify(draft)); } catch (e) { /* storage unavailable */ }
  }

  async function openPicker(container, item) {
    const base = (String(item.setNumber).match(/^\d+/) || [''])[0];
    container.innerHTML = '<p class="ph-missing-none">Loading parts list…</p>';
    let parts;
    try {
      const res = await fetch(`inventories/${base}.json`);
      if (!res.ok) throw new Error(res.status);
      parts = await res.json();
    } catch (e) {
      container.innerHTML = '<p class="ph-missing-none">The parts list for this set hasn\'t been added yet. Ask Claude to add it.</p>';
      return;
    }
    const draft = loadDraft(item.setNumber, item.missing);
    const cats = [...new Set(parts.map(p => p[3]).filter(Boolean))].sort();
    const colors = [...new Set(parts.map(p => p[2]).filter(Boolean))].sort();
    const total = parts.reduce((a, p) => a + p[1], 0);

    container.innerHTML = `
      <div class="pk-bar">
        <input type="search" class="pk-search" placeholder="Search ${parts.length} parts (e.g. 1x2 plate)">
        <select class="pk-cat"><option value="">All categories</option>${cats.map(c => `<option>${c}</option>`).join('')}</select>
        <select class="pk-color"><option value="">All colors</option>${colors.map(c => `<option>${c}</option>`).join('')}</select>
        <label class="pk-only"><input type="checkbox" class="pk-only-sel"> Marked only</label>
      </div>
      <div class="pk-summary"></div>
      <div class="pk-grid"></div>
      <p class="ph-missing-none">${parts.length} parts, ${total.toLocaleString()} pieces, from Brickset. Your selections stay in this browser until you send them to Claude to save.</p>`;

    const grid = container.querySelector('.pk-grid');
    const summary = container.querySelector('.pk-summary');
    const search = container.querySelector('.pk-search');
    const cat = container.querySelector('.pk-cat');
    const color = container.querySelector('.pk-color');
    const onlySel = container.querySelector('.pk-only-sel');

    function listText() {
      const picked = parts.filter(p => draft[p[0]] > 0);
      return `Missing pieces for ${item.setNumber} ${item.name}:\n` +
        picked.map(p => `${draft[p[0]]}x ${p[4]} (${p[2]}) [element ${p[0]}]`).join('\n');
    }

    function renderSummary() {
      const n = Object.values(draft).reduce((a, q) => a + (q > 0 ? q : 0), 0);
      summary.innerHTML = n
        ? `<strong>${n} piece${n === 1 ? '' : 's'} marked missing</strong>
           <button type="button" class="pk-copy">Copy list for Claude</button>
           <button type="button" class="pk-clear">Clear</button>`
        : 'Tap + on any part that\'s missing.';
    }

    function render() {
      const q = search.value.trim().toLowerCase();
      const shown = parts.filter(p =>
        (!q || `${p[4]} ${p[2]} ${p[0]}`.toLowerCase().includes(q)) &&
        (!cat.value || p[3] === cat.value) &&
        (!color.value || p[2] === color.value) &&
        (!onlySel.checked || draft[p[0]] > 0));
      grid.innerHTML = shown.map(p => {
        const n = draft[p[0]] || 0;
        return `<div class="pk-part${n ? ' pk-marked' : ''}" data-el="${p[0]}">
          <img src="https://images.brickset.com/parts/${p[0]}.jpg" alt="" loading="lazy">
          <div class="pk-name">${p[4]}</div>
          <div class="pk-meta">${p[2]} &middot; ${p[1]} in set</div>
          <div class="pk-step">
            <button type="button" data-d="-1" aria-label="One fewer missing">&minus;</button>
            <span>${n}</span>
            <button type="button" data-d="1" aria-label="One more missing">+</button>
          </div>
        </div>`;
      }).join('') || '<p class="ph-missing-none">No parts match.</p>';
      renderSummary();
    }

    [search, cat, color, onlySel].forEach(el => el.addEventListener('input', render));
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.pk-step button');
      if (!btn) return;
      const el = btn.closest('.pk-part').dataset.el;
      const max = (parts.find(p => p[0] === el) || [0, 99])[1];
      draft[el] = Math.max(0, Math.min(max, (draft[el] || 0) + Number(btn.dataset.d)));
      if (!draft[el]) delete draft[el];
      saveDraft(item.setNumber, draft);
      render();
    });
    summary.addEventListener('click', async (e) => {
      if (e.target.closest('.pk-clear')) {
        Object.keys(draft).forEach(k => delete draft[k]);
        saveDraft(item.setNumber, draft);
        render();
      } else if (e.target.closest('.pk-copy')) {
        const text = listText();
        try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied! Paste it to Claude'; }
        catch (err) { window.prompt('Copy this list and paste it to Claude:', text); }
      }
    });
    render();
  }

  // Piece check: checked: "YYYY-MM-DD" (or true if the date isn't known), checkedFull: true once every piece was checked
  function checkedLabel(set) {
    if (!set.checked) return '';
    const when = typeof set.checked === 'string' ? ' ' + fmtBought(set.checked) : '';
    return (set.checkedFull ? 'Fully checked' : 'Partly checked') + when;
  }

  function checkedBadge(set) {
    const label = checkedLabel(set);
    return label
      ? ` <span class="checked-badge${set.checkedFull ? '' : ' checked-partial'}" title="Gone through piece by piece for missing parts">${set.checkedFull ? '&#10003; ' : ''}${label}</span>`
      : '';
  }

  function missingBadge(set) {
    return Array.isArray(set.missing) && set.missing.length
      ? ' <span class="missing-badge" title="This set has missing pieces recorded">Missing pieces</span>'
      : '';
  }

  // Hover (or drag on touch) over the chart: snap to the nearest date and show every price on it
  function wireChartHover(wrap) {
    if (!wrap) return;
    const svg = wrap.querySelector('svg');
    const tip = wrap.querySelector('.ph-tip');
    const guide = svg.querySelector('.ph-guide');
    const dots = [...svg.querySelectorAll('.ph-dot')];
    const SNAP = 40; // viewBox units

    function hide() {
      tip.hidden = true;
      guide.setAttribute('visibility', 'hidden');
      dots.forEach(d => d.classList.remove('active'));
    }

    function show(e) {
      const rect = svg.getBoundingClientRect();
      const scale = rect.width / svg.viewBox.baseVal.width;
      const px = (e.clientX - rect.left) / scale;
      let nearest = null, best = Infinity;
      dots.forEach(d => {
        const dist = Math.abs(+d.getAttribute('cx') - px);
        if (dist < best) { best = dist; nearest = d; }
      });
      if (!nearest || best > SNAP) return hide();

      const cx = +nearest.getAttribute('cx');
      const group = dots.filter(d => Math.abs(+d.getAttribute('cx') - cx) < 0.5);
      dots.forEach(d => d.classList.toggle('active', group.includes(d)));
      guide.setAttribute('x1', cx);
      guide.setAttribute('x2', cx);
      guide.setAttribute('visibility', 'visible');

      tip.innerHTML = `<div class="ph-tip-date">${nearest.dataset.date}</div>` + group.map(d =>
        `<div class="ph-tip-row"><span class="dot" style="background:${d.dataset.color}"></span>${d.dataset.label}<strong>${d.dataset.value}</strong></div>` +
        (d.dataset.src ? `<div class="ph-tip-src">${d.dataset.src} estimate</div>` : '')
      ).join('');
      tip.hidden = false;

      // Place beside the point, flipping left near the right edge
      const top = Math.min(...group.map(d => +d.getAttribute('cy'))) * scale;
      const left = cx * scale;
      const flip = left + tip.offsetWidth + 16 > rect.width;
      tip.style.left = (flip ? left - tip.offsetWidth - 12 : left + 12) + 'px';
      tip.style.top = Math.max(0, Math.min(top - tip.offsetHeight / 2, rect.height - tip.offsetHeight)) + 'px';
    }

    svg.addEventListener('pointermove', show);
    svg.addEventListener('pointerdown', show);
    svg.addEventListener('pointerleave', hide);
  }

  function closePriceModal() {
    const modal = document.getElementById('priceModal');
    if (!modal || modal.style.display === 'none') return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }


  // ===================================================================
  // POSSIBLE BUYS (deals-data.js)
  // ===================================================================
  let dealsTab = null;
  // Status changes made with the buttons show right away (saved in this browser) until the redeployed data catches up
  const DEAL_OVR_KEY = 'dealStatusOverrides';
  function dealOverrides() { try { return JSON.parse(localStorage.getItem(DEAL_OVR_KEY) || '{}'); } catch (e) { return {}; } }
  function saveDealOverrides(o) { try { localStorage.setItem(DEAL_OVR_KEY, JSON.stringify(o)); } catch (e) {} }
  function dealActions(d) {
    const btns = d.status === 'New' ? [['Considering', '👀 Considering'], ['Passed', '👎 Pass']]
      : d.status === 'Considering' || d.status === 'Offered' ? [['Bought', '✅ Bought'], ['Passed', '👎 Pass']]
      : d.status === 'Passed' ? [['Considering', '↩︎ Back to Considering']] : [];
    if (!btns.length) return '';
    return `<div class="dl-actions" data-id="${d.id}">
      ${btns.map(([st, label]) => `<button type="button" class="dl-act dl-act-${st.toLowerCase()}" data-status="${st}">${label}</button>`).join('')}
      ${btns.some(([st]) => st === 'Passed') ? `<form class="dl-act-form" hidden>
        <input type="text" name="reason" maxlength="600" placeholder="Why pass? (optional, e.g. too far, mostly Friends)" aria-label="Why are you passing? Optional">
        <button type="submit" class="dl-act dl-act-passed">Pass</button>
        <button type="button" class="dl-act dl-act-cancel">Cancel</button>
      </form>` : ''}
      <div class="dl-act-msg"></div>
    </div>`;
  }
  async function saveDealStatus(box, status, reason = '') {
    const id = box.dataset.id;
    const msg = box.querySelector('.dl-act-msg');
    msg.textContent = 'Saving…';
    box.querySelectorAll('button').forEach(b => b.disabled = true);
    try {
      const r = await fetch('/.netlify/functions/deal-status', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, status, reason }) });
      const out = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(out.error || ('Error ' + r.status));
      const o = dealOverrides(); o[id] = { status, reason, at: Date.now() }; saveDealOverrides(o);
      renderDeals();
      showDealToast(`Moved to ${status === 'Passed' ? 'Passed' : status}. The site updates for everyone in about a minute.`);
    } catch (e) {
      msg.textContent = "Couldn't save: " + e.message;
      box.querySelectorAll('button').forEach(b => b.disabled = false);
    }
  }
  function showDealToast(text) {
    let t = document.getElementById('dlToast');
    if (!t) { t = document.createElement('div'); t.id = 'dlToast'; t.className = 'dl-toast'; document.body.appendChild(t); }
    t.textContent = text; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 4000);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.dl-actions button');
    if (!b || b.type === 'submit') return;
    const box = b.closest('.dl-actions');
    const form = box.querySelector('.dl-act-form');
    // Pass opens a box for an optional note first; Cancel closes it.
    if (b.classList.contains('dl-act-cancel')) { form.hidden = true; return; }
    const st = b.dataset.status;
    if (st === 'Passed' && form && form.hidden) { form.hidden = false; form.reason.focus(); return; }
    saveDealStatus(box, st);
  });
  document.addEventListener('submit', e => {
    const form = e.target.closest && e.target.closest('.dl-actions .dl-act-form');
    if (!form) return;
    e.preventDefault();
    saveDealStatus(form.closest('.dl-actions'), 'Passed', form.reason.value.trim());
  });

  // When the listing first went onto Possible Buys, plus the last check if that was later.
  const addedTxt = d => {
    const add = d.added || d.checked;
    const out = add ? `<span class="dl-added">📌 added ${fmtDay(parseDay(add))}</span>` : '';
    return d.checked && d.checked !== add ? `${out} &middot; checked ${fmtDay(parseDay(d.checked))}` : out;
  };
  const milesTxt = d => typeof d.miles === 'number' ? ` &middot; <span class="dl-miles">📍 ~${d.miles} mi from Newtown</span>` : '';
  const autoPassPct = typeof AUTO_PASS_PCT === 'number' ? AUTO_PASS_PCT : 85;
  const dealPct = d => d.estimate && d.asking ? Math.round(d.asking / ((d.estimate.low + d.estimate.high) / 2) * 100) : null;
  let passedFilter = 'all';
  // Full sweep of every active listing (scan-data.js): rows still waiting for a full review, plus what was skipped
  function scanHtml() {
    if (typeof SCAN === 'undefined' || !SCAN) return '';
    const reviewed = new Set((typeof DEALS !== 'undefined' ? DEALS : []).map(d => d.id));
    const rows = (SCAN.rows || []).filter(r => !reviewed.has(r.id));
    const esc2 = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const total = Object.values(SCAN.counts || {}).reduce((a, n) => a + n, 0);
    return `<details class="dl-section dl-scan"><summary>🔎 Quick scan: ${rows.length} listing${rows.length === 1 ? '' : 's'} waiting for a full review &middot; ${total} active listings checked ${fmtDay(parseDay(SCAN.scanned))}</summary>
      <p class="dl-intro">${Object.entries(SCAN.counts || {}).map(([k, n]) => `${esc2(k)}: ${n}`).join(' &middot; ')}</p>
      <div class="dl-scan-table">${rows.map(r => `<a class="dl-scan-row" href="${esc2(r.url)}" target="_blank" rel="noopener">
          <span class="dl-scan-src">${esc2(r.source.replace(' (local pickup)', ''))}</span>
          <span class="dl-scan-price">${fmt(r.price)}</span>
          <span class="dl-scan-title">${esc2(r.title)}${r.note ? `<small>${esc2(r.note)}</small>` : ''}</span>
          <span class="dl-scan-town">${esc2(r.town)}</span>
          <span class="dl-scan-status">${esc2(r.status)}</span></a>`).join('')}</div>
      ${(SCAN.skipped || []).length ? `<div class="dl-scan-skip"><b>Skipped without a review:</b><ul class="dl-list">${SCAN.skipped.map(x => `<li>${x.n} &middot; ${esc2(x.why)}</li>`).join('')}</ul></div>` : ''}
    </details>`;
  }
  function renderDeals() {
    const ovr = dealOverrides();
    const DAY = 864e5;
    const deals = (typeof DEALS !== 'undefined' ? DEALS : []).map(d => {
      const o = ovr[d.id];
      if (!o || o.status === d.status || Date.now() - o.at > DAY) return d;
      return Object.assign({}, d, { status: o.status, passedBy: o.status === 'Passed' ? 'Alex' : d.passedBy, passReason: o.status === 'Passed' ? (o.reason || 'Passed from the Possible Buys page.') : d.passReason });
    }).map(d => {
      if (d.status !== 'New') return d;
      const pctOf = dealPct(d);
      if (d.verdict === 'Pass' || (pctOf != null && pctOf >= autoPassPct)) {
        return Object.assign({}, d, { status: 'Passed', passedBy: 'auto', passReason: d.passReason || `Asking is about ${pctOf}% of the estimated value. ${d.summary || ''}` });
      }
      return d;
    });
    const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const range = r => r[0] === r[1] ? fmt(r[0]) : `${fmt(r[0])}–${fmt(r[1])}`;
    const open = deals.filter(d => d.status === 'Considering' || d.status === 'Offered');
    const bought = deals.filter(d => d.status === 'Bought');
    const passedCount = deals.filter(d => d.status === 'Passed').length;
    document.getElementById('dlStats').innerHTML = `
      <div class="mf-stat-card">
        <div class="mf-stat-label">Listings Reviewed</div>
        <div class="mf-stat-value accent">${deals.length}</div>
        <div class="mf-stat-sub">${deals.filter(d => d.status === 'New').length} new &middot; ${open.length} open &middot; ${bought.length} bought &middot; ${passedCount} passed</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Asking (open)</div>
        <div class="mf-stat-value">${fmt(open.reduce((a, d) => a + d.asking, 0))}</div>
        <div class="mf-stat-sub">for ${open.length} listing${open.length === 1 ? '' : 's'}</div>
      </div>
      <div class="mf-stat-card">
        <div class="mf-stat-label">Estimated Value (open)</div>
        <div class="mf-stat-value">${fmt(open.reduce((a, d) => a + d.estimate.low, 0))}–${fmt(open.reduce((a, d) => a + d.estimate.high, 0))}</div>
        <div class="mf-stat-sub">as shown in the photos</div>
      </div>`;
    if (!deals.length) {
      document.getElementById('dlBoard').innerHTML = '<p class="dl-empty">No listings yet.</p>';
      return;
    }
    const figImg = id => `https://img.bricklink.com/ItemImage/MN/0/${id}.png`;
    const setImg = n => `https://images.brickset.com/sets/images/${n}-1.jpg`;
    const card = d => {
      const base = `deals/${d.id}/`;
      const pct = Math.round(d.asking / ((d.estimate.low + d.estimate.high) / 2) * 100);
      const figsAll = d.sets.reduce((a, s) => a + s.figs.length, 0);
      const figsSeen = d.sets.reduce((a, s) => a + s.figs.filter(f => f[2]).length, 0);
      const setsTotal = d.sets.reduce((a, s) => a + s.used, 0);
      const shownLow = d.sets.reduce((a, s) => a + s.asShown[0], 0);
      const shownHigh = d.sets.reduce((a, s) => a + s.asShown[1], 0);
      const unLow = d.unidentified.reduce((a, u) => a + u.value[0], 0);
      const unHigh = d.unidentified.reduce((a, u) => a + u.value[1], 0);
      const photos = d.photos.map(p => `<a class="dl-photo" href="${base}${p.src}" target="_blank" rel="noopener" title="${esc(p.caption)}"><img src="${base}${p.src}" alt="${esc(p.caption)}" loading="lazy"><span>${esc(p.caption)}</span></a>`).join('');
      const setRows = d.sets.map(s => {
        const seen = s.figs.filter(f => f[2]).length;
        const figs = s.figs.map(f => `<div class="dl-fig${f[2] ? ' seen' : ''}" title="${esc(f[1])}${f[2] ? ' (seen in the listing)' : ' (not seen)'}"><img src="${figImg(f[0])}" alt="${esc(f[1])}" loading="lazy"><span>${esc(f[1])}</span></div>`).join('');
        return `<div class="dl-set">
          <img class="dl-set-img" src="${setImg(s.setNumber)}" alt="${esc(s.name)}" loading="lazy">
          <div class="dl-set-body">
            <div class="dl-set-head">
              <div><span class="dl-set-num">${s.setNumber}</span> <strong>${esc(s.name)}</strong>${s.sure ? '' : ' <span class="dl-maybe">probably</span>'}
                <div class="dl-set-meta">${esc(s.theme)} &middot; ${s.year}</div></div>
              <div class="dl-set-val"><div>${fmt(s.used)} <small>used, complete${s.usedNote ? ` (${esc(s.usedNote)})` : ''}</small></div><div class="dl-asshown">${range(s.asShown)} <small>as shown</small></div></div>
            </div>
            <p class="dl-set-note">${esc(s.note)}</p>
            ${s.figs.length ? `<div class="dl-figs-label">Minifigs: ${seen} of ${s.figs.length} seen</div><div class="dl-figs">${figs}</div>` : ''}
          </div>
        </div>`;
      }).join('');
      return `<article class="dl-card">
        <div class="dl-head">
          <div>
            <div class="dl-source">${esc(d.source)} &middot; ${esc(d.location)}${milesTxt(d)} &middot; ${addedTxt(d)}</div>
            <h3>${esc(d.title)}</h3>
            <div class="dl-sub">${esc(d.condition)} &middot; ${esc(d.listed)}</div>
          </div>
          <div class="dl-head-right">
            <div class="dl-price">${fmt(d.asking)}${d.askingWas ? ` <s>${fmt(d.askingWas)}</s>` : ''}</div>
            <span class="dl-status dl-status-${d.status.toLowerCase()}">${esc(d.status)}</span>
            <a class="dl-link" href="${esc(d.url)}" target="_blank" rel="noopener">Open listing ↗</a>
          </div>
        </div>
        ${dealActions(d)}
        <div class="dl-verdict dl-verdict-${d.verdict.toLowerCase().replace(/[^a-z]/g, '')}">
          <div class="dl-verdict-top"><strong>${esc(d.verdict)}</strong> &middot; asking is about ${pct}% of the estimated value</div>
          <p>${esc(d.verdictNote)}</p>
          <div class="dl-nums">
            <div><span>Estimated value, as shown</span><b>${fmt(d.estimate.low)}–${fmt(d.estimate.high)}</b></div>
            <div><span>If every set were complete</span><b>~${fmt(d.estimate.complete)}</b></div>
            <div><span>Offer</span><b>${fmt(d.offer)}</b></div>
            <div><span>Pay up to</span><b>${fmt(d.maxPay)}</b></div>
          </div>
          ${d.message ? `<div class="dl-message"><span>Message to send</span>“${esc(d.message)}”</div>` : ''}
        </div>
        <details class="dl-section"><summary>Photos (${d.photos.length})</summary><div class="dl-photos">${photos}</div></details>
        <details class="dl-section"><summary>Sets identified (${d.sets.length}) &middot; ${fmt(setsTotal)} complete &middot; ${range([shownLow, shownHigh])} as shown &middot; ${figsSeen} of ${figsAll} set minifigs seen</summary><div class="dl-sets">${setRows}</div></details>
        <details class="dl-section"><summary>Other minifigs in the lot (${d.otherFigs.length}) &middot; all minifigs worth about ${range(d.minifigValue)}</summary>
          <ul class="dl-list">${d.otherFigs.map(f => `<li><strong>${esc(f.name)}</strong> <span>${esc(f.from)}</span></li>`).join('')}</ul>
          ${d.checklistImage ? `<a class="dl-checklist" href="${base}${d.checklistImage}" target="_blank" rel="noopener"><img src="${base}${d.checklistImage}" alt="Minifig checklist" loading="lazy"><span>Minifig checklist (opens full size)</span></a>` : ''}
        </details>
        <details class="dl-section"><summary>Seen but not identified &middot; about ${range([unLow, unHigh])}</summary>
          <ul class="dl-list">${d.unidentified.map(u => `<li><strong>${esc(u.what)}</strong>${u.value[1] ? ` <span>${range(u.value)}</span>` : ''}</li>`).join('')}</ul>
        </details>
        ${d.sellerSays ? `<details class="dl-section"><summary>What the seller says</summary><p class="dl-seller">${esc(d.sellerSays)}</p></details>` : ''}
        ${d.checklist ? `<details class="dl-section"><summary>Check at pickup</summary><ul class="dl-list dl-checks">${d.checklist.map(c => `<li>${esc(c)}</li>`).join('')}</ul></details>` : ''}
      </article>`;
    };
    const passedCard = d => {
      const base = `deals/${d.id}/`;
      const ph = d.photos && d.photos[0];
      return `<article class="dl-passed">
        ${ph ? `<a href="${base}${ph.src}" target="_blank" rel="noopener"><img src="${base}${ph.src}" alt="${esc(ph.caption)}" loading="lazy"></a>` : ''}
        <div class="dl-passed-body">
          <div class="dl-passed-head">
            <h3>${esc(d.title)}</h3>
            <div class="dl-price">${fmt(d.asking)}</div>
          </div>
          <div class="dl-passed-by">${d.passedBy === 'auto'
            ? `<span class="dl-pill dl-pill-auto">🤖 Passed automatically</span>${dealPct(d) != null ? ` asking was ~${dealPct(d)}% of value` : ''}`
            : '<span class="dl-pill dl-pill-alex">👤 Passed by Alex</span>'}</div>
          <div class="dl-source">${esc(d.source)}${d.location ? ' &middot; ' + esc(d.location) : ''}${milesTxt(d)} &middot; ${addedTxt(d)}${d.status === 'Passed' && d.statusChanged ? ` &middot; passed ${fmtDay(parseDay(d.statusChanged))}` : ''}${d.estimate ? ` &middot; worth about ${fmt(d.estimate.low)}–${fmt(d.estimate.high)}` : ''}</div>
          <p>${esc(d.passReason || d.summary || '')}</p>
          ${d.url ? `<a class="dl-link" href="${esc(d.url)}" target="_blank" rel="noopener">Open listing ↗</a>` : ''}
          ${dealActions(d)}
        </div>
      </article>`;
    };
    // Listings the daily Marketplace check found and reviewed automatically (status "New")
    const newCard = d => {
      const base = `deals/${d.id}/`;
      const mid = d.estimate ? (d.estimate.low + d.estimate.high) / 2 : 0;
      const pct = mid ? Math.round(d.asking / mid * 100) : null;
      const v = (d.verdict || 'Unsure');
      return `<article class="dl-new dl-new-${v.toLowerCase().replace(/[^a-z]/g, '')}">
        <div class="dl-new-photos">${(d.photos || []).slice(0, 6).map(ph => `<a href="${base}${ph.src}" target="_blank" rel="noopener"><img src="${base}${ph.src}" alt="${esc(ph.caption || '')}" loading="lazy"></a>`).join('')}</div>
        <div class="dl-new-body">
          <div class="dl-passed-head">
            <h3>${esc(d.title)}</h3>
            <div class="dl-price">${fmt(d.asking)}</div>
          </div>
          <div class="dl-source">${esc(d.source || 'Facebook Marketplace')}${d.location ? ' &middot; ' + esc(d.location) : ''}${milesTxt(d)}${d.listed ? ' &middot; ' + esc(d.listed) : ''} &middot; ${addedTxt(d)}</div>
          <div class="dl-new-verdict"><span class="dl-pill dl-pill-${v.toLowerCase().replace(/[^a-z]/g, '')}">${esc(v)}</span>
            ${d.estimate ? `worth about <b>${fmt(d.estimate.low)}–${fmt(d.estimate.high)}</b>${pct != null ? ` &middot; asking is ~${pct}% of value` : ''}` : ''}
            ${d.offer ? ` &middot; offer about <b>${fmt(d.offer)}</b>` : ''}</div>
          <p>${esc(d.summary || '')}</p>
          ${(d.items || []).length ? `<ul class="dl-list">${d.items.map(it => `<li><strong>${esc(it.what)}</strong>${it.value ? ` <span>${range(it.value)}</span>` : ''}${it.note ? ` <span>&middot; ${esc(it.note)}</span>` : ''}</li>`).join('')}</ul>` : ''}
          <div class="dl-new-foot">${d.url ? `<a class="dl-link" href="${esc(d.url)}" target="_blank" rel="noopener">Open listing ↗</a>` : ''}<span>${d.status === 'New' ? 'First look from the daily check. Ask Claude for a full review before buying.' : ''}</span></div>
          ${dealActions(d)}
        </div>
      </article>`;
    };
    // A bought lot (LEGO_DATA.lots): every set that came from it, what it's worth, and what we've sold
    const lotCard = d => {
      const lot = (LEGO_DATA.lots || {})[d.lot] || {};
      const paid = typeof lot.paid === 'number' ? lot.paid : d.asking;
      const clues = LEGO_DATA.possibleClues || [];
      const owned = sets.filter(s => s.lot === d.lot);
      const maybe = possibleSets.filter(s => s.lot === d.lot && !s.clue && !s.unable && !s.unlikely);
      const unlikely = possibleSets.filter(s => s.lot === d.lot && s.unlikely && !s.unable);
      const unable = possibleSets.filter(s => s.lot === d.lot && s.unable);
      const clueSets = possibleSets.filter(s => s.lot === d.lot && s.clue);
      const sold = lot.sold || [];
      const val = s => s.currentValue || s.valueUsed || 0;
      const sum = (list, f) => list.reduce((t, s) => t + f(s), 0);
      const haveV = sum(owned, nowValue), maybeV = sum(maybe, val), soldV = sum(sold, x => x.price || 0);
      const figs = lotFigs(d.lot);
      const back = haveV + figs.value + soldV - paid;
      const row = (s, status) => {
        const now = owned.includes(s) ? valueWithFigs(s) : null;
        const keep = figsOnly(s);
        const miss = (s.missing || []).reduce((t, m) => t + (m.qty || 1), 0);
        return `<tr><td><b>${esc(s.name)}</b><br><span class="dl-lot-num">${s.setNumber} &middot; ${s.year}</span></td>
          <td>${status}${miss ? `<br><span class="dl-lot-miss">${miss} missing</span>` : ''}</td><td class="dl-lot-val">${fmt(keep ? keep.value : now === null ? val(s) : now)}${keep ? `<br><span class="dl-lot-num">minifigs only</span>` : now === null ? '' : `<br><span class="dl-lot-num">${fmt(val(s))} complete</span>`}</td></tr>`;
      };
      const statusOf = s => s.condition === 'Building' ? 'Building' : s.condition === 'Built/Displayed' ? 'Built' : s.condition === 'To Build' ? 'To build' : esc(s.condition || '');
      const clueHtml = clues.map(c => ({ c, list: clueSets.filter(s => s.clue === c.id) })).filter(x => x.list.length).map(x =>
        `<tr class="dl-lot-clue"><td colspan="3">${esc(x.c.title)}: probably one of ${x.list.map(s => `${esc(s.name)} (${fmt(val(s))})`).join(', ')}. Not counted yet.</td></tr>`).join('');
      return `<article class="dl-new dl-lot">
        <div class="dl-new-body">
          <div class="dl-passed-head"><h3>${esc(lot.name || d.title)}</h3><div class="dl-price">${fmt(paid)}</div></div>
          <div class="dl-source">${esc(lot.from || d.source || '')}${lot.bought ? ' &middot; bought ' + fmtDay(parseDay(lot.bought)) : ''}${lot.note ? ' &middot; ' + esc(lot.note) : ''}</div>
          <div class="dl-lot-stats">
            <div><span>Paid</span><b>${fmt(paid)}</b></div>
            <div><span>Sets we have (${owned.length})</span><b>${fmt(haveV)}</b></div>
            ${figs.n ? `<div><span>Minifigs we have (${figs.n})</span><b>${fmt(figs.value)}</b></div>` : ''}
            <div><span>Possible sets (${maybe.length})</span><b>${fmt(maybeV)}</b></div>
            <div><span>Sold (${sold.length})</span><b>${fmt(soldV)}</b></div>
            <div><span>Ahead by</span><b class="${back >= 0 ? 'dl-lot-up' : 'dl-lot-down'}">${back >= 0 ? '' : '−'}${fmt(Math.abs(back))}</b></div>
          </div>
          <p class="dl-lot-note">"Ahead by" is what the sets we have are worth${figs.n ? ' plus the minifigs we have from possible sets' : ''} plus what we've sold them for, minus what we paid. Possible sets count once we confirm them. Values are used prices. Sets we have are counted without their missing minifigures, but missing bricks aren't taken off. Possible sets show the complete price.</p>
          <table class="dl-lot-table"><thead><tr><th>Set</th><th>Status</th><th>Value</th></tr></thead><tbody>
            ${owned.sort((a, b) => val(b) - val(a)).map(s => row(s, statusOf(s))).join('')}
            ${maybe.sort((a, b) => val(b) - val(a)).map(s => row(s, '<span class="dl-pill">Possible</span>')).join('')}
            ${unlikely.sort((a, b) => val(b) - val(a)).map(s => row(s, '<span class="dl-pill">Unlikely to complete</span>')).join('')}
            ${unable.sort((a, b) => val(b) - val(a)).map(s => row(s, '<span class="dl-pill">Unable to complete</span>')).join('')}
            ${clueHtml}
            ${sold.map(x => `<tr class="dl-lot-sold"><td><b>${esc(x.name || x.setNumber)}</b><br><span class="dl-lot-num">${esc(x.setNumber || '')}</span></td><td>Sold${x.on ? ' ' + fmtDay(parseDay(x.on)) : ''}${x.where ? ' &middot; ' + esc(x.where) : ''}</td><td class="dl-lot-val">${fmt(x.price || 0)}</td></tr>`).join('')}
          </tbody></table>
        </div>
      </article>`;
    };
    const fresh = deals.filter(d => d.status === 'New').sort((a, b) => {
      const rank = x => ({ Deal: 0, Fair: 1, Unsure: 2, Pass: 3 }[x.verdict] ?? 2);
      return b.checked.localeCompare(a.checked) || rank(a) - rank(b);
    });
    const order = { Considering: 0, Offered: 1, Bought: 2 };
    const active = deals.filter(d => d.status === 'Considering' || d.status === 'Offered').sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || b.checked.localeCompare(a.checked));
    const boughtList = deals.filter(d => d.status === 'Bought').sort((a, b) => (b.boughtOn || b.checked).localeCompare(a.boughtOn || a.checked));
    const passed = deals.filter(d => d.status === 'Passed').sort((a, b) => b.checked.localeCompare(a.checked));
    // Weekend estate/garage sales and local auctions that mention LEGO (sales-data.js)
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const sales = (typeof SALES !== 'undefined' ? SALES : [])
      .filter(x => (x.days || []).some(d => parseDay(d.date) >= today))
      .sort((a, b) => (b.worthTrip ? 1 : 0) - (a.worthTrip ? 1 : 0) || (a.days[0] || {}).date.localeCompare((b.days[0] || {}).date));
    const saleCard = x => {
      const where = [x.address, x.town].filter(Boolean).join(', ');
      const map = where ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}` : '';
      const when = (x.days || []).map(d => `<li><b>${parseDay(d.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</b>${d.hours ? ' &middot; ' + esc(d.hours) : ''}</li>`).join('');
      return `<article class="dl-passed dl-sale${x.worthTrip ? ' dl-sale-go' : ''}">
        ${x.photo ? `<a href="${esc(x.photo)}" target="_blank" rel="noopener"><img src="${esc(x.photo)}" alt="" loading="lazy"></a>` : ''}
        <div class="dl-passed-body">
          <div class="dl-passed-head"><h3>${esc(x.name)}</h3>${x.worthTrip ? '<span class="dl-pill dl-pill-deal">Worth a trip</span>' : ''}</div>
          <div class="dl-source">${esc(x.type || 'Sale')} &middot; ${esc(x.source || '')}${where ? ' &middot; ' + esc(where) : ''}${milesTxt(x)}</div>
          <ul class="dl-list dl-sale-days">${when}</ul>
          <p><strong>LEGO:</strong> ${esc(x.lego || '')}${x.note ? ' ' + esc(x.note) : ''}</p>
          <div class="dl-new-foot">${x.url ? `<a class="dl-link" href="${esc(x.url)}" target="_blank" rel="noopener">See the sale ↗</a>` : ''}${map ? `<a class="dl-link dl-map" href="${map}" target="_blank" rel="noopener">Map ↗</a>` : ''}</div>
        </div>
      </article>`;
    };
    if (!dealsTab) dealsTab = fresh.some(d => d.verdict === 'Deal') ? 'new' : 'active';
    const tab = dealsTab;
    document.getElementById('dlBoard').innerHTML = `
      <div class="dl-tabs">
        <button class="dl-tab${tab === 'new' ? ' active' : ''}" data-dltab="new">🆕 New finds (${fresh.length})</button>
        <button class="dl-tab${tab === 'sales' ? ' active' : ''}" data-dltab="sales">📍 Weekend sales (${sales.length})</button>
        <button class="dl-tab${tab === 'active' ? ' active' : ''}" data-dltab="active">Considering (${active.length})</button>
        <button class="dl-tab${tab === 'bought' ? ' active' : ''}" data-dltab="bought">Bought (${boughtList.length})</button>
        <button class="dl-tab${tab === 'passed' ? ' active' : ''}" data-dltab="passed">Passed (${passed.length})</button>
      </div>
      ${tab === 'sales'
        ? `<p class="dl-intro">Estate sales, garage sales and local auctions within 20 miles that mention LEGO. Checked every Thursday for the weekend ahead.</p>` + (sales.map(saleCard).join('') || '<p class="dl-empty">No sales with LEGO found yet. The check runs every Thursday morning.</p>')
        : tab === 'new'
        ? `<p class="dl-intro">New LEGO listings within 20 miles, checked every morning. Deals are listed first.</p>` + (fresh.map(newCard).join('') || '<p class="dl-empty">No new listings yet. The daily check runs every morning.</p>') + scanHtml()
        : tab === 'active'
        ? (active.map(d => d.sets ? card(d) : newCard(d)).join('') || '<p class="dl-empty">Nothing we\'re considering right now.</p>')
        : tab === 'bought'
        ? (boughtList.map(d => d.lot ? lotCard(d) : d.sets ? card(d) : newCard(d)).join('') || '<p class="dl-empty">Nothing bought from here yet.</p>')
        : `<p class="dl-intro">Listings are passed automatically when the asking price is ${autoPassPct}% or more of the estimated value, when the daily check rates them a Pass, or when they're shipped instead of local pickup.</p>
          <div class="dl-subtabs">${[['all', 'All', passed.length], ['Alex', '👤 Passed by Alex', passed.filter(d => d.passedBy !== 'auto').length], ['auto', '🤖 Passed automatically', passed.filter(d => d.passedBy === 'auto').length]]
            .map(([k, l, n]) => `<button type="button" class="dl-subtab${passedFilter === k ? ' active' : ''}" data-pf="${k}">${l} (${n})</button>`).join('')}</div>` +
          (passed.filter(d => passedFilter === 'all' || (passedFilter === 'auto' ? d.passedBy === 'auto' : d.passedBy !== 'auto')).map(passedCard).join('') || '<p class="dl-empty">No passed listings here.</p>')}`;
    document.querySelectorAll('.dl-subtab').forEach(b => b.addEventListener('click', () => { passedFilter = b.dataset.pf; renderDeals(); }));
    document.querySelectorAll('.dl-tab').forEach(b => b.addEventListener('click', () => { dealsTab = b.dataset.dltab; renderDeals(); }));
  }

  // ===================================================================
  // PAGE SWITCHING
  // ===================================================================

  function switchPage(page) {
    currentPage = page;

    // Update tab buttons
    document.querySelectorAll('.page-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.page === page);
    });

    // Toggle page visibility
    document.getElementById('collectionPage').style.display = page === 'collection' ? '' : 'none';
    document.getElementById('wishlistPage').style.display = page === 'wishlist' ? '' : 'none';
    document.getElementById('minifigsPage').style.display = page === 'minifigs' ? '' : 'none';
    document.getElementById('buildersPage').style.display = page === 'builders' ? '' : 'none';
    document.getElementById('toBuildPage').style.display = page === 'tobuild' ? '' : 'none';
    document.getElementById('missingPage').style.display = page === 'missing' ? '' : 'none';
    document.getElementById('dealsPage').style.display = page === 'deals' ? '' : 'none';

    // Toggle footer visibility
    document.getElementById('collectionFooter').style.display = page === 'collection' ? '' : 'none';
    document.getElementById('wishlistFooter').style.display = page === 'wishlist' ? '' : 'none';
    document.getElementById('minifigsFooter').style.display = page === 'minifigs' ? '' : 'none';
    document.getElementById('buildersFooter').style.display = page === 'builders' ? '' : 'none';
    document.getElementById('tobuildFooter').style.display = page === 'tobuild' ? '' : 'none';
    document.getElementById('missingFooter').style.display = page === 'missing' ? '' : 'none';
    document.getElementById('dealsFooter').style.display = page === 'deals' ? '' : 'none';

    // Toggle header controls visibility (search/view toggle only for collection)
    document.querySelector('.header-controls').style.display = page === 'collection' ? '' : 'none';

    // Render the active page
    if (page === 'collection') {
      renderCollection();
    } else if (page === 'wishlist') {
      renderWishlist();
    } else if (page === 'minifigs') {
      renderMinifigs();
    } else if (page === 'builders') {
      renderBuilders();
    } else if (page === 'tobuild') {
      renderToBuild();
    } else if (page === 'missing') {
      renderMissing();
    } else if (page === 'deals') {
      renderDeals();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Event Listeners ---

  // Page toggle
  document.querySelectorAll('.page-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      switchPage(btn.dataset.page);
    });
  });

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;

      document.getElementById('tableView').style.display = currentView === 'table' ? '' : 'none';
      document.getElementById('cardsView').style.display = currentView === 'cards' ? '' : 'none';

      renderCollection();
    });
  });

  // Search
  let searchTimeout;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value.trim();
      renderCollection();
    }, 200);
  });

  // Sort select
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    const [key, dir] = e.target.value.split('-');
    currentSort = { key, dir };
    renderCollection();
  });

  // Table header sort
  document.querySelectorAll('.sets-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (currentSort.key === key) {
        currentSort.dir = currentSort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        currentSort = { key, dir: key === 'name' || key === 'setNumber' || key === 'theme' || key === 'condition' ? 'asc' : 'desc' };
      }

      // Update select to match
      const selectVal = `${key}-${currentSort.dir}`;
      const sel = document.getElementById('sortSelect');
      if ([...sel.options].some(o => o.value === selectVal)) {
        sel.value = selectVal;
      } else {
        sel.value = 'num-asc'; // fallback
      }

      // Update header styling
      document.querySelectorAll('.sets-table th').forEach(h => h.classList.remove('sorted'));
      th.classList.add('sorted');
      th.querySelector('.sort-arrow').textContent = currentSort.dir === 'asc' ? '\u25B2' : '\u25BC';

      renderCollection();
    });
  });

  // Theme filter pills
  document.getElementById('themeLegend').addEventListener('click', (e) => {
    const pill = e.target.closest('.theme-pill');
    if (!pill) return;
    const cat = pill.dataset.cat;
    activeThemeFilter = activeThemeFilter === cat ? null : cat;
    renderCollection();
  });

  // Hovering a small set picture (table rows, era cards) shows a bigger one next to it
  const hoverPreview = document.createElement('div');
  hoverPreview.className = 'thumb-preview';
  hoverPreview.innerHTML = '<img alt=""><div class="thumb-preview-name"></div>';
  document.body.appendChild(hoverPreview);
  let hoverThumb = null;
  document.addEventListener('mouseover', (e) => {
    const thumb = e.target.closest('.row-thumb, .era-thumb-img');
    if (thumb === hoverThumb) return;
    hoverThumb = thumb;
    const img = thumb && thumb.querySelector('img');
    if (!img || img.style.visibility === 'hidden' || !matchMedia('(hover: hover)').matches) {
      hoverPreview.classList.remove('show');
      return;
    }
    const holder = thumb.closest('[data-set]');
    const s = holder && (sets.find(x => x.setNumber === holder.dataset.set) ||
      (WISHLIST_DATA.items || []).find(x => x.setNumber === holder.dataset.set));
    hoverPreview.querySelector('img').src = img.src;
    hoverPreview.querySelector('.thumb-preview-name').textContent = s ? `${s.name} (${s.setNumber})` : '';
    const r = thumb.getBoundingClientRect();
    const W = 280, H = 250, gap = 10;
    let left = r.right + gap;
    if (left + W > window.innerWidth - 8) left = Math.max(8, r.left - gap - W);
    const top = Math.min(Math.max(8, r.top + r.height / 2 - H / 2), window.innerHeight - H - 8);
    hoverPreview.style.left = left + 'px';
    hoverPreview.style.top = top + 'px';
    hoverPreview.classList.add('show');
  });
  window.addEventListener('scroll', () => { hoverThumb = null; hoverPreview.classList.remove('show'); }, { passive: true });

  // Era cards: "Show in list" / "+N more" filter the list below to that era
  document.getElementById('erasGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('.era-filter, .era-more');
    if (!btn) return;
    const era = btn.dataset.era;
    activeEraFilter = btn.classList.contains('era-more') || activeEraFilter !== era ? era : null;
    renderCollection();
    if (activeEraFilter) document.querySelector('.controls-bar').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Condition filter buttons
  document.querySelector('.condition-filter-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.condition-filter-btn');
    if (!btn) return;
    const cond = btn.dataset.condition;
    activeConditionFilter = cond === 'all' ? null : cond;
    document.querySelectorAll('.condition-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCollection();
  });

  // Theme bar click — show info bar with value below
  function removeBarInfo() {
    const existing = document.querySelector('.theme-bar-info');
    if (existing) existing.remove();
  }

  document.getElementById('themeBar').addEventListener('click', (e) => {
    const seg = e.target.closest('.theme-bar-segment');
    if (!seg) return;

    const catKey = seg.dataset.cat;
    const cat = LEGO_DATA.categories.find(c => c.key === catKey);
    const stats = themeStats[catKey];
    if (!cat || !stats) return;

    // Remove any existing info bar
    removeBarInfo();

    // Create info bar
    const info = document.createElement('div');
    info.className = 'theme-bar-info';
    const pctOfTotal = (stats.value / summary.totalCurrent * 100).toFixed(1);
    info.innerHTML = `
      <span class="bar-info-dot" style="background:${cat.color}"></span>
      <span class="bar-info-label">${cat.icon} ${cat.label}</span>
      <span class="bar-info-value">${fmt(stats.value)}</span>
      <span class="bar-info-detail">${stats.count} sets &middot; ${pctOfTotal}% of collection</span>
      <button class="bar-info-close" title="Close">&times;</button>
    `;

    // Insert right after the bar container
    const barContainer = document.getElementById('themeBar');
    barContainer.insertAdjacentElement('afterend', info);

    // Close button
    info.querySelector('.bar-info-close').addEventListener('click', (ev) => {
      ev.stopPropagation();
      removeBarInfo();
    });
  });

  // --- Wishlist Event Listeners ---

  // Wishlist search
  let wlSearchTimeout;
  document.getElementById('wishlistSearchInput').addEventListener('input', (e) => {
    clearTimeout(wlSearchTimeout);
    wlSearchTimeout = setTimeout(() => {
      wishlistSearch = e.target.value.trim();
      renderWishlistGrid();
    }, 200);
  });

  // Wishlist filter buttons
  document.querySelector('.wishlist-filter-group').addEventListener('click', (e) => {
    const btn = e.target.closest('.wishlist-filter-btn');
    if (!btn) return;
    wishlistFilter = btn.dataset.filter;
    document.querySelectorAll('.wishlist-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWishlistGrid();
  });

  // --- Minifigs Event Listeners ---

  // Minifigs search
  let mfSearchTimeout;
  document.getElementById('mfSetFilter').addEventListener('click', (e) => {
    const btn = e.target.closest('.mf-filter-btn');
    if (!btn) return;
    minifigsSetFilter = btn.dataset.fromsets;
    document.querySelectorAll('#mfSetFilter .mf-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderMinifigsGrid();
  });
  document.getElementById('minifigsSortSelect').addEventListener('change', (e) => {
    minifigsSort = e.target.value;
    renderMinifigsGrid();
  });
  const mfSearchInput = document.getElementById('minifigsSearchInput');
  if (mfSearchInput) {
    mfSearchInput.addEventListener('input', (e) => {
      clearTimeout(mfSearchTimeout);
      mfSearchTimeout = setTimeout(() => {
        minifigsSearch = e.target.value.trim();
        renderMinifigsGrid();
      }, 200);
    });
  }

  // Franchise filter
  const mfSideEl = document.getElementById('mfSideFilter');
  if (mfSideEl) {
    mfSideEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.mf-filter-btn');
      if (!btn) return;
      minifigsFranchiseFilter = btn.dataset.franchise || 'all';
      mfSideEl.querySelectorAll('.mf-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMinifigsGrid();
    });
  }

  // Owned/Need filter
  const mfOwnedEl = document.getElementById('mfOwnedFilter');
  if (mfOwnedEl) {
    mfOwnedEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.mf-filter-btn');
      if (!btn) return;
      minifigsOwnedFilter = btn.dataset.owned;
      mfOwnedEl.querySelectorAll('.mf-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMinifigsGrid();
    });
  }

  // --- Mobile: force card view ---
  function checkMobile() {
    if (window.innerWidth <= 600) {
      currentView = 'cards';
      document.getElementById('tableView').style.display = 'none';
      document.getElementById('cardsView').style.display = '';
      document.querySelectorAll('.view-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.view === 'cards');
      });
    }
  }

  checkMobile();
  window.addEventListener('resize', () => {
    checkMobile();
    if (currentPage === 'collection') renderCollection();
  });


  // Price history popup: any table row or card with a set number
  document.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const el = e.target.closest('.ph-clickable');
    if (el) openPriceModal(el.dataset.set);
  });

  // --- Init ---
  renderCollection();

})();
