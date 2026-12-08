/**
 * app.js — IsotopeUX Section 4 Theming Engine ("Two Ways to Brandify").
 * Supports ?brand=default|botanical|azure|coral|connecticut, ?method=turnkey|protocol, ?geometry=sharp|editorial|soft, ?mode=light|dark.
 */
document.addEventListener('DOMContentLoaded', function () {
  var BRANDS = {
    default: { name: 'Default', hex: '#0B253C', ramp: ['#e6ecf2','#ccd9e5','#99b3cb','#668db1','#336797','#0b253c','#091e30','#071724','#051018','#03090c','#020506'] },
    botanical: { name: 'Botanical', hex: '#2D6A4F', ramp: ['#e9f3ee','#d2e7dd','#a6cfb9','#79b796','#4d9f72','#2d6a4f','#24553f','#1b4030','#122b20','#091510','#050b08'] },
    azure: { name: 'Azure', hex: '#0077CC', ramp: ['#e5f2fb','#cce5f7','#99cbef','#66b1e7','#3397df','#0077cc','#005fa3','#00477a','#003052','#001829','#000c14'] },
    coral: { name: 'Coral Studio', hex: '#D96B52', ramp: ['#fbf0ed','#f7e1dc','#efc3b9','#e7a596','#df8773','#d96b52','#ae5642','#824031','#572b21','#2b1510','#160b08'] },
    connecticut: { name: 'Connecticut', hex: '#1D4ED8', ramp: ['#e8edfb','#d1dbf7','#a4b8ef','#7694e7','#4971df','#1d4ed8','#173ead','#112f82','#0c1f56','#06102b','#030816'] }
  };

  var GEOMETRIES = {
    sharp: { label: 'Sharp (2px)', card: '2px', btn: '2px', input: '2px' },
    editorial: { label: 'Editorial (6px/Pill)', card: '6px', btn: '999px', input: '6px' },
    soft: { label: 'Soft (22px/Pill)', card: '22px', btn: '999px', input: '16px' }
  };

  var state = {
    brand: 'default',
    method: 'turnkey',
    geometry: 'editorial',
    mode: 'light',
    notifyOn: true
  };

  var params = new URLSearchParams(window.location.search);
  if (params.get('brand') && BRANDS[params.get('brand')]) {
    state.brand = params.get('brand');
  }
  if (params.get('method') === 'protocol') {
    state.method = 'protocol';
  }
  if (params.get('geometry') && GEOMETRIES[params.get('geometry')]) {
    state.geometry = params.get('geometry');
  }
  if (params.get('mode') === 'dark') {
    state.mode = 'dark';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-iso-brand', state.brand);
    document.documentElement.setAttribute('data-iso-method', state.method);
    document.documentElement.setAttribute('data-iso-geometry', state.geometry);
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

  function renderMethodSwitch() {
    return `
      <div class="ds-segmented" role="tablist" aria-label="Brandify Method">
        <button type="button" class="ds-seg-btn ${state.method === 'turnkey' ? 'is-active' : ''}" data-method="turnkey">01: Turnkey Ramp</button>
        <button type="button" class="ds-seg-btn ${state.method === 'protocol' ? 'is-active' : ''}" data-method="protocol">02: BrandTheme</button>
      </div>
    `;
  }

  function renderBrandChips() {
    return Object.keys(BRANDS).map(function (key) {
      var active = state.brand === key ? 'is-selected' : '';
      return `<button type="button" class="ds-chip ${active}" data-brand="${key}">${BRANDS[key].name}</button>`;
    }).join('');
  }

  function renderGeometryChips() {
    return Object.keys(GEOMETRIES).map(function (key) {
      var active = state.geometry === key ? 'is-selected' : '';
      return `<button type="button" class="ds-chip ${active}" data-geometry="${key}">${GEOMETRIES[key].label}</button>`;
    }).join('');
  }

  var steps = [
    {
      id: 'preview',
      label: 'Live Theme Preview',
      mount: { title: 'Theming Engine', activeTab: 'preview' },
      content: function () {
        var b = BRANDS[state.brand];
        var swatches = b.ramp.map(function (c) {
          return `<div class="iso-ramp-swatch" style="background:${c};"></div>`;
        }).join('');

        var radii = state.method === 'turnkey'
          ? { card: '14px', btn: '10px', input: '8px' }
          : GEOMETRIES[state.geometry];

        return `
          ${renderMethodSwitch()}

          <div class="iso-card">
            <div class="iso-card-head">
              <h2 class="iso-card-title">Brand Palette</h2>
              <span class="iso-code-tag">${b.hex}</span>
            </div>
            <div class="ds-chips" style="margin-bottom:8px;">${renderBrandChips()}</div>
            <div class="iso-ramp-strip">${swatches}</div>
            ${state.method === 'protocol' ? `
              <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--iso-border);">
                <div style="font-size:11px; font-weight:700; margin-bottom:6px; color:var(--iso-muted);">Radii Override (BrandTheme)</div>
                <div class="ds-chips">${renderGeometryChips()}</div>
              </div>
            ` : `
              <div style="font-size:11px; color:var(--iso-muted); margin-top:6px;">
                Method 01: <code>ColorRamp(hex:)</code> auto-computes 11 shades with default geometry.
              </div>
            `}
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">Themed Surface &amp; Radii</h3>
              <span class="iso-code-tag">.brandTheme()</span>
            </div>
            <input type="text" class="ds-input" value="DSTextField adapts radius &amp; border" readonly />
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="ds-btn ds-btn--brand">Continue</button>
              <button type="button" class="ds-btn ds-btn--secondary">Preview</button>
              <button type="button" class="ds-btn ds-btn--ghost">Skip</button>
            </div>

            <div class="iso-radii-row">
              <div class="iso-radius-pill">Card<strong>${radii.card}</strong></div>
              <div class="iso-radius-pill">Button<strong>${radii.btn}</strong></div>
              <div class="iso-radius-pill">Input<strong>${radii.input}</strong></div>
            </div>

            <div class="ds-toggle-row">
              <span style="font-size:12.5px; font-weight:600;">Semantic Contrast Lock</span>
              <button type="button" class="ds-toggle ${state.notifyOn ? 'is-on' : ''}" data-action="toggle-switch" aria-checked="${state.notifyOn}">
                <span class="ds-toggle-thumb"></span>
              </button>
            </div>
          </div>
        `;
      }
    },
    {
      id: 'code',
      label: 'SwiftUI API',
      mount: { title: 'SwiftUI API', activeTab: 'code' },
      content: function () {
        var b = BRANDS[state.brand];
        var g = GEOMETRIES[state.geometry];
        var snippet = state.method === 'turnkey'
          ? `let brand = DSBrand(\n  name: "${b.name}",\n  primary: ColorRamp(hex: "${b.hex}")\n)\n\nContentView()\n  .brandTheme(brand)`
          : `struct ${b.name.replace(/\s+/g, '')}Theme: BrandTheme {\n  let primary = ColorRamp(hex: "${b.hex}")\n  let cardRadius: CGFloat = ${parseInt(g.card, 10)}\n  let buttonRadius: CGFloat = ${parseInt(g.btn, 10)}\n  let inputRadius: CGFloat = ${parseInt(g.input, 10)}\n  let fontFamily = .serif\n}\n\nContentView()\n  .brandTheme(${b.name.replace(/\s+/g, '')}Theme())`;

        return `
          ${renderMethodSwitch()}
          <div class="iso-card">
            <div class="iso-card-head">
              <h2 class="iso-card-title">${state.method === 'turnkey' ? 'Turnkey DSBrand' : 'BrandTheme Protocol'}</h2>
              <span class="iso-code-tag">Swift 6</span>
            </div>
            <pre class="iso-code-block">${snippet}</pre>
          </div>
          <button type="button" class="ds-btn ds-btn--brand" style="width:100%;" data-goto="preview">← Back to Live Theme</button>
        `;
      }
    }
  ];

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-brand], [data-method], [data-geometry], [data-action]');
    if (!target) return;

    if (target.dataset.brand) {
      state.brand = target.dataset.brand;
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.method) {
      state.method = target.dataset.method;
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.geometry) {
      state.geometry = target.dataset.geometry;
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-mode') {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      applyTheme();
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-switch') {
      state.notifyOn = !state.notifyOn;
      rerenderCurrent();
    }
  });

  var options = {
    conditions: {
      'protocol-mode': {
        label: 'BrandTheme Protocol (Custom Geometry)',
        onEnter: function () {
          state.method = 'protocol';
          applyTheme();
        }
      },
      'dark-mode': {
        label: 'Dark Mode',
        onEnter: function () {
          state.mode = 'dark';
          applyTheme();
        }
      }
    }
  };

  window.FlowRouter.init(steps, options);
});
