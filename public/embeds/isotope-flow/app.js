/**
 * app.js — IsotopeUX Section 2 Interactive Component Showcase.
 * Demonstrates live Atoms, Molecules, Organisms, multi-brand switching, and tokens.
 */
document.addEventListener('DOMContentLoaded', function () {
  var BRANDS = {
    default: { name: 'Default', hex: '#0B253C', ramp: ['#e6ecf2','#ccd9e5','#99b3cb','#668db1','#336797','#0b253c','#091e30','#071724','#051018','#03090c','#020506'] },
    botanical: { name: 'Botanical', hex: '#2D6A4F', ramp: ['#e9f3ee','#d2e7dd','#a6cfb9','#79b796','#4d9f72','#2d6a4f','#24553f','#1b4030','#122b20','#091510','#050b08'] },
    azure: { name: 'Azure', hex: '#0077CC', ramp: ['#e5f2fb','#cce5f7','#99cbef','#66b1e7','#3397df','#0077cc','#005fa3','#00477a','#003052','#001829','#000c14'] },
    coral: { name: 'Coral Studio', hex: '#D96B52', ramp: ['#fbf0ed','#f7e1dc','#efc3b9','#e7a596','#df8773','#d96b52','#ae5642','#824031','#572b21','#2b1510','#160b08'] },
    connecticut: { name: 'Connecticut', hex: '#1D4ED8', ramp: ['#e8edfb','#d1dbf7','#a4b8ef','#7694e7','#4971df','#1d4ed8','#173ead','#112f82','#0c1f56','#06102b','#030816'] }
  };

  var state = {
    brand: 'default',
    mode: 'light',
    tier: 'atoms',
    toggleOn: true,
    sliderVal: 72,
    selectedPlatforms: ['iOS 18+'],
    searchQuery: '',
    toastVisible: false
  };

  var params = new URLSearchParams(window.location.search);
  if (params.get('brand') && BRANDS[params.get('brand')]) {
    state.brand = params.get('brand');
  }
  if (params.get('mode') === 'dark') {
    state.mode = 'dark';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-iso-brand', state.brand);
    document.documentElement.setAttribute('data-iso-mode', state.mode);
  }
  applyTheme();

  function rerenderCurrent() {
    var step = window.FlowRouter && window.FlowRouter.getCurrentStep();
    if (!step) return;
    if (window.AppShell) {
      if (step.mount) window.AppShell.mount(step.mount);
      if (typeof step.content === 'function') window.AppShell.setContent(step.content());
    }
  }

  function renderBrandChips() {
    return Object.keys(BRANDS).map(function (key) {
      var active = state.brand === key ? 'is-selected' : '';
      return `<button type="button" class="ds-chip ${active}" data-brand="${key}">${BRANDS[key].name}</button>`;
    }).join('');
  }

  var steps = [
    {
      id: 'home',
      label: 'Overview',
      mount: { title: 'IsotopeUX', showBack: false, activeTab: 'home' },
      content: function () {
        var b = BRANDS[state.brand];
        return `
          <div class="iso-hero">
            <div class="iso-hero-eyebrow">SwiftUI Design System • ${b.name}</div>
            <h2 class="iso-hero-title">86 Atomic Components</h2>
            <p class="iso-hero-desc">Composable SwiftUI primitives powered by <code>.brandTheme(.${state.brand})</code> and algorithmic 11-step ColorRamps.</p>
            <button type="button" class="ds-btn ds-btn--hero" data-goto="components">Browse Components →</button>
          </div>

          <div class="iso-bento">
            <div class="iso-metric">
              <div class="iso-metric-val">28</div>
              <div class="iso-metric-lbl">Atoms</div>
            </div>
            <div class="iso-metric">
              <div class="iso-metric-val">34</div>
              <div class="iso-metric-lbl">Molecules</div>
            </div>
            <div class="iso-metric">
              <div class="iso-metric-val">17</div>
              <div class="iso-metric-lbl">Organisms</div>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">Live Brand Theme</h3>
              <span class="iso-code-tag">.brandTheme()</span>
            </div>
            <p class="iso-card-desc">Switch brands below to re-theme every component in this prototype.</p>
            <div class="ds-chips">${renderBrandChips()}</div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">Quick Interaction</h3>
              <span class="iso-code-tag">DSButton + DSToggle</span>
            </div>
            <div class="ds-toggle-row" style="margin-bottom:10px;">
              <div class="ds-toggle-meta">
                <span class="ds-toggle-title">Reduce Motion Aware</span>
                <span class="ds-toggle-sub">VoiceOver state: "${state.toggleOn ? 'On' : 'Off'}"</span>
              </div>
              <button type="button" class="ds-toggle ${state.toggleOn ? 'is-on' : ''}" data-action="toggle-switch" aria-checked="${state.toggleOn}">
                <span class="ds-toggle-thumb"></span>
              </button>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="ds-btn ds-btn--brand" style="flex:1;" data-goto="components">Explore All Tiers</button>
              <button type="button" class="ds-btn ds-btn--secondary" data-goto="tokens">Tokens</button>
            </div>
          </div>
        `;
      }
    },
    {
      id: 'components',
      label: 'Component Showcase',
      mount: { title: 'Components', showBack: false, activeTab: 'components' },
      content: function () {
        var segHtml = `
          <div class="ds-segmented" role="tablist">
            <button type="button" class="ds-seg-btn ${state.tier === 'atoms' ? 'is-active' : ''}" data-tier="atoms">Atoms (28)</button>
            <button type="button" class="ds-seg-btn ${state.tier === 'molecules' ? 'is-active' : ''}" data-tier="molecules">Molecules (34)</button>
            <button type="button" class="ds-seg-btn ${state.tier === 'organisms' ? 'is-active' : ''}" data-tier="organisms">Organisms (17)</button>
          </div>
        `;

        if (state.tier === 'atoms') {
          return `
            ${segHtml}
            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSButton &amp; DSIconButton</h3>
                <span class="iso-code-tag">44pt HIG floor</span>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <button type="button" class="ds-btn ds-btn--brand" data-action="show-toast">Primary</button>
                <button type="button" class="ds-btn ds-btn--secondary" data-action="show-toast">Secondary</button>
                <button type="button" class="ds-btn ds-btn--ghost" data-action="show-toast">Ghost</button>
              </div>
            </div>

            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSSlider &amp; DSProgressBar</h3>
                <span class="iso-code-tag">${state.sliderVal}%</span>
              </div>
              <input type="range" id="iso-slider" min="0" max="100" value="${state.sliderVal}" style="width:100%; accent-color: var(--iso-brand); cursor:pointer;" />
              <div style="height:6px; background:var(--iso-surface-alt); border-radius:999px; overflow:hidden; margin-top:8px;">
                <div style="width:${state.sliderVal}%; height:100%; background:var(--iso-brand); transition:width 0.1s ease;"></div>
              </div>
            </div>

            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSChips</h3>
                <span class="iso-code-tag">Multi-select</span>
              </div>
              <div class="ds-chips">
                ${['iOS 18+', 'macOS 15+', 'visionOS'].map(function (p) {
                  var sel = state.selectedPlatforms.indexOf(p) !== -1 ? 'is-selected' : '';
                  return `<button type="button" class="ds-chip ${sel}" data-platform="${p}">${p}</button>`;
                }).join('')}
              </div>
            </div>

            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSToggle</h3>
                <span class="iso-code-tag">VoiceOver: ${state.toggleOn ? 'On' : 'Off'}</span>
              </div>
              <div class="ds-toggle-row">
                <div class="ds-toggle-meta">
                  <span class="ds-toggle-title">Dynamic Type Scaling</span>
                  <span class="ds-toggle-sub">Unified assistive state label</span>
                </div>
                <button type="button" class="ds-toggle ${state.toggleOn ? 'is-on' : ''}" data-action="toggle-switch" aria-checked="${state.toggleOn}">
                  <span class="ds-toggle-thumb"></span>
                </button>
              </div>
            </div>
          `;
        }

        if (state.tier === 'molecules') {
          var items = ['DSFormField', 'DSSearchBar', 'DSSegmentedControl', 'DSTabBar', 'DSBentoGrid'];
          var filtered = items.filter(function (item) {
            return item.toLowerCase().indexOf(state.searchQuery.toLowerCase()) !== -1;
          });

          return `
            ${segHtml}
            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSSearchBar</h3>
                <span class="iso-code-tag">Live filter</span>
              </div>
              <input type="search" id="iso-search" class="ds-input" placeholder="Filter molecules (e.g. Form, Tab)..." value="${state.searchQuery}" style="margin-bottom:10px;" />
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${filtered.length ? filtered.map(function (name) {
                  return `<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; background:var(--iso-surface-alt); border-radius:8px; font-size:12.5px; font-weight:600;">
                    <span>${name}</span>
                    <span class="ds-badge ds-badge--brand">Molecule</span>
                  </div>`;
                }).join('') : '<div style="font-size:12px; color:var(--iso-muted);">No matching molecules.</div>'}
              </div>
            </div>

            <div class="iso-card">
              <div class="iso-card-head">
                <h3 class="iso-card-title">DSFormField &amp; DSStatusBadge</h3>
                <span class="iso-code-tag">Composition</span>
              </div>
              <label class="ds-field">
                <span class="ds-field-label">Package Identifier</span>
                <input type="text" class="ds-input" value="com.charliehv.IsotopeUX" />
              </label>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <span class="ds-badge ds-badge--success">✓ WCAG AA</span>
                <span class="ds-badge ds-badge--brand">Swift 6.0</span>
              </div>
            </div>
          `;
        }

        return `
          ${segHtml}
          ${state.toastVisible ? `<div class="iso-toast"><span>✓ DSToast triggered via IsotopeUX</span><button type="button" data-action="hide-toast" style="background:none;border:none;color:#fff;font-weight:700;cursor:pointer;">✕</button></div>` : ''}
          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">DSMetricCard &amp; DSBentoGrid</h3>
              <span class="iso-code-tag">Organism</span>
            </div>
            <div class="iso-bento" style="margin-bottom:0;">
              <div class="iso-metric" style="background:var(--iso-surface-alt);">
                <div class="iso-metric-val">6</div>
                <div class="iso-metric-lbl">Templates</div>
              </div>
              <div class="iso-metric" style="background:var(--iso-surface-alt);">
                <div class="iso-metric-val">1</div>
                <div class="iso-metric-lbl">DSPage</div>
              </div>
              <div class="iso-metric" style="background:var(--iso-surface-alt);">
                <div class="iso-metric-val">5</div>
                <div class="iso-metric-lbl">Brands</div>
              </div>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">DSToast &amp; DSPageHeader</h3>
              <span class="iso-code-tag">Feedback</span>
            </div>
            <p class="iso-card-desc">Organisms coordinate layout, elevation, and motion tokens across iOS, macOS, and visionOS.</p>
            <button type="button" class="ds-btn ds-btn--brand ds-btn--full" data-action="show-toast">Trigger DSToast</button>
          </div>
        `;
      }
    },
    {
      id: 'tokens',
      label: 'Tokens & ColorRamp',
      mount: { title: 'Tokens', showBack: false, activeTab: 'tokens' },
      content: function () {
        var b = BRANDS[state.brand];
        var swatches = b.ramp.map(function (c) {
          return `<div class="iso-ramp-swatch" style="background:${c};" title="${c}"></div>`;
        }).join('');

        return `
          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">ColorRamp(hex: "${b.hex}")</h3>
              <span class="iso-code-tag">11 shades</span>
            </div>
            <p class="iso-card-desc">Perceptual tonal scale from <code>shade050</code> to <code>shade950</code>.</p>
            <div class="iso-ramp-strip">${swatches}</div>
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--iso-muted); font-family:monospace;">
              <span>050</span><span>500</span><span>950</span>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">resolveSemantics(for:)</h3>
              <span class="iso-code-tag">${state.mode}</span>
            </div>
            <p class="iso-card-desc">Resolves background, surface, border, and <code>onBrand</code> WCAG contrast automatically.</p>
            <button type="button" class="ds-btn ds-btn--secondary ds-btn--full" data-action="toggle-mode">
              Switch to ${state.mode === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
          </div>
        `;
      }
    }
  ];

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-brand], [data-tier], [data-action], [data-platform]');
    if (!target) return;

    if (target.dataset.brand) {
      state.brand = target.dataset.brand;
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.tier) {
      state.tier = target.dataset.tier;
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-mode') {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-switch') {
      state.toggleOn = !state.toggleOn;
      rerenderCurrent();
    } else if (target.dataset.action === 'show-toast') {
      state.toastVisible = true;
      rerenderCurrent();
    } else if (target.dataset.action === 'hide-toast') {
      state.toastVisible = false;
      rerenderCurrent();
    } else if (target.dataset.platform) {
      var p = target.dataset.platform;
      var idx = state.selectedPlatforms.indexOf(p);
      if (idx === -1) state.selectedPlatforms.push(p);
      else if (state.selectedPlatforms.length > 1) state.selectedPlatforms.splice(idx, 1);
      rerenderCurrent();
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'iso-slider') {
      state.sliderVal = Number(e.target.value);
      rerenderCurrent();
    } else if (e.target && e.target.id === 'iso-search') {
      state.searchQuery = e.target.value;
      var pos = e.target.selectionStart;
      rerenderCurrent();
      var el = document.getElementById('iso-search');
      if (el) {
        el.focus();
        el.setSelectionRange(pos, pos);
      }
    }
  });

  var options = {
    conditions: {
      'dark-mode': {
        label: 'Dark Mode (resolveSemantics)',
        onEnter: function () {
          state.mode = 'dark';
          applyTheme();
        }
      }
    }
  };

  window.FlowRouter.init(steps, options);

  var initialScreen = params.get('screen');
  if (initialScreen && typeof window.FlowRouter.goTo === 'function') {
    window.FlowRouter.goTo(initialScreen);
  }
});
