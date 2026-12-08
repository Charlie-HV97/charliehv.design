/**
 * app.js — IsotopeUX Section 7 System-Level Innovations.
 * Showcases Dynamic Type (.dsFont), Reduce Motion, VoiceOver state resolution, and onBrand(for:) WCAG contrast.
 */
document.addEventListener('DOMContentLoaded', function () {
  var SWATCHES = {
    default: { name: 'Default', hex: '#0B253C', onBrand: '#FFFFFF', ratio: '15.2:1', grade: 'AAA' },
    botanical: { name: 'Botanical', hex: '#2D6A4F', onBrand: '#FFFFFF', ratio: '6.6:1', grade: 'AA+' },
    azure: { name: 'Azure', hex: '#0077CC', onBrand: '#FFFFFF', ratio: '4.7:1', grade: 'AA' },
    coral: { name: 'Coral', hex: '#D96B52', onBrand: '#0F172A', ratio: '6.1:1', grade: 'AA+' },
    amber: { name: 'Bright Amber', hex: '#FACC15', onBrand: '#0F172A', ratio: '12.6:1', grade: 'AAA' }
  };

  var state = {
    scale: 'default',
    reduceMotion: false,
    toggleState: 'on', // 'on' | 'off' | 'loading'
    voMessage: '"Reduce Motion, switch button, Off"',
    mode: 'light',
    swatch: 'default'
  };

  var params = new URLSearchParams(window.location.search);
  if (['default', 'large', 'ax3'].indexOf(params.get('scale')) !== -1) {
    state.scale = params.get('scale');
  }
  if (params.get('motion') === 'reduced') {
    state.reduceMotion = true;
  }
  if (params.get('mode') === 'dark') {
    state.mode = 'dark';
  }
  if (params.get('swatch') && SWATCHES[params.get('swatch')]) {
    state.swatch = params.get('swatch');
  }

  function applySettings() {
    document.documentElement.setAttribute('data-iso-scale', state.scale);
    document.documentElement.setAttribute('data-iso-motion', state.reduceMotion ? 'reduced' : 'full');
    document.documentElement.setAttribute('data-iso-mode', state.mode);
  }
  applySettings();

  function rerenderCurrent() {
    var step = window.FlowRouter && window.FlowRouter.getCurrentStep();
    if (!step) return;
    if (window.AppShell) {
      if (step.mount) window.AppShell.mount(step.mount);
      if (typeof step.content === 'function') window.AppShell.setContent(step.content());
    }
  }

  var steps = [
    {
      id: 'a11y',
      label: 'Accessibility Lab',
      mount: { title: 'Accessibility Lab', activeTab: 'a11y' },
      content: function () {
        var toggleClass = state.toggleState === 'on' ? 'is-on' : (state.toggleState === 'loading' ? 'is-loading' : '');
        var toggleLabel = state.toggleState === 'on' ? 'On' : (state.toggleState === 'loading' ? 'Loading' : 'Off');

        return `
          <div class="vo-banner" role="status" aria-live="polite">
            <div class="vo-banner-label">VoiceOver Resolved Output</div>
            <div class="vo-banner-text">${state.voMessage}</div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h2 class="iso-card-title">Dynamic Type (.dsFont)</h2>
              <span class="iso-code-tag">44pt HIG</span>
            </div>
            <div class="ds-segmented" role="tablist" aria-label="Dynamic Type Scale">
              <button type="button" class="ds-seg-btn ${state.scale === 'default' ? 'is-active' : ''}" data-scale="default">Default</button>
              <button type="button" class="ds-seg-btn ${state.scale === 'large' ? 'is-active' : ''}" data-scale="large">Large (+20%)</button>
              <button type="button" class="ds-seg-btn ${state.scale === 'ax3' ? 'is-active' : ''}" data-scale="ax3">AX3 (+42%)</button>
            </div>
            <p class="iso-card-desc">Every text token scales fluidly while buttons preserve a 44pt minimum touch target.</p>
            <div style="display:flex; gap:8px; align-items:center;">
              <button type="button" class="ds-btn" style="flex:1;" data-action="announce-btn">Tap DSButton</button>
              <button type="button" class="ds-icon-btn" data-action="announce-icon" aria-label="Search components">⌕</button>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">DSToggle Resolved Traits</h3>
              <span class="iso-code-tag">State: ${toggleLabel}</span>
            </div>
            <div class="ds-toggle-row">
              <div>
                <div style="font-size:calc(13px * var(--iso-type-scale)); font-weight:600;">Sync Tokens</div>
                <div style="font-size:11px; color:var(--iso-muted);">Unifies child elements for VoiceOver</div>
              </div>
              <button type="button" class="ds-toggle ${toggleClass}" data-action="cycle-toggle" aria-label="Sync Tokens">
                <span class="ds-toggle-thumb"></span>
              </button>
            </div>
            <div style="margin-top:8px;">
              <button type="button" class="ds-btn" style="width:100%; min-height:36px; font-size:11.5px;" data-action="simulate-loading">
                Simulate Loading State
              </button>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">Reduce Motion</h3>
              <span class="iso-code-tag">${state.reduceMotion ? 'motion: .none' : 'motion: .spring'}</span>
            </div>
            <div class="ds-toggle-row">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="motion-dot"></span>
                <span style="font-size:calc(12.5px * var(--iso-type-scale)); font-weight:600;">
                  ${state.reduceMotion ? 'Animations Disabled' : 'Spring Motion Active'}
                </span>
              </div>
              <button type="button" class="ds-toggle ${state.reduceMotion ? 'is-on' : ''}" data-action="toggle-motion" aria-checked="${state.reduceMotion}">
                <span class="ds-toggle-thumb"></span>
              </button>
            </div>
          </div>
        `;
      }
    },
    {
      id: 'contrast',
      label: 'onBrand WCAG',
      mount: { title: 'onBrand(for:) WCAG', activeTab: 'contrast' },
      content: function () {
        var s = SWATCHES[state.swatch];
        var chips = Object.keys(SWATCHES).map(function (key) {
          var sel = state.swatch === key ? 'is-selected' : '';
          return `<button type="button" class="ds-chip ${sel}" data-swatch="${key}">${SWATCHES[key].name}</button>`;
        }).join('');

        return `
          <div class="iso-card">
            <div class="iso-card-head">
              <h2 class="iso-card-title">onBrand(for:) Contrast</h2>
              <span class="ds-badge ds-badge--success">${s.ratio} ${s.grade}</span>
            </div>
            <p class="iso-card-desc">Select any surface—including Bright Amber—to see <code>onBrand(for:)</code> auto-flip foreground text for WCAG compliance.</p>
            <div class="ds-chips">${chips}</div>

            <div class="contrast-preview-box" style="background:${s.hex}; color:${s.onBrand};">
              <div style="font-size:11px; opacity:0.85; font-family:monospace;">bg: ${s.hex} • fg: ${s.onBrand}</div>
              <div style="font-size:16px; font-weight:700;">Readable Foreground Pairing</div>
              <div style="font-size:12px; opacity:0.9;">Resolved automatically at runtime without manual overrides.</div>
            </div>
          </div>

          <div class="iso-card">
            <div class="iso-card-head">
              <h3 class="iso-card-title">resolveSemantics(for:)</h3>
              <span class="iso-code-tag">${state.mode}</span>
            </div>
            <p class="iso-card-desc">Light &amp; dark surface tokens resolve from the same perceptual <code>ColorRamp</code>.</p>
            <button type="button" class="ds-btn" style="width:100%;" data-action="toggle-mode">
              Switch to ${state.mode === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
          </div>
        `;
      }
    }
  ];

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-scale], [data-swatch], [data-action]');
    if (!target) return;

    if (target.dataset.scale) {
      state.scale = target.dataset.scale;
      state.voMessage = '"Dynamic Type set to ' + state.scale.toUpperCase() + '"';
      applySettings();
      rerenderCurrent();
    } else if (target.dataset.swatch) {
      state.swatch = target.dataset.swatch;
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-mode') {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      applySettings();
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-motion') {
      state.reduceMotion = !state.reduceMotion;
      state.voMessage = state.reduceMotion
        ? '"Reduce Motion, switch button, On"'
        : '"Reduce Motion, switch button, Off"';
      applySettings();
      rerenderCurrent();
    } else if (target.dataset.action === 'cycle-toggle') {
      state.toggleState = state.toggleState === 'on' ? 'off' : 'on';
      state.voMessage = '"Sync Tokens, switch button, ' + (state.toggleState === 'on' ? 'On' : 'Off') + '"';
      rerenderCurrent();
    } else if (target.dataset.action === 'simulate-loading') {
      state.toggleState = 'loading';
      state.voMessage = '"Sync Tokens, Loading"';
      rerenderCurrent();
    } else if (target.dataset.action === 'announce-btn') {
      state.voMessage = '"Tap DSButton, button (44pt touch floor)"';
      rerenderCurrent();
    } else if (target.dataset.action === 'announce-icon') {
      state.voMessage = '"Search components, button (compile-time label)"';
      rerenderCurrent();
    }
  });

  var options = {
    conditions: {
      'ax3-scale': {
        label: 'AX3 Dynamic Type (+42%)',
        onEnter: function () {
          state.scale = 'ax3';
          applySettings();
        }
      },
      'reduce-motion': {
        label: 'Reduce Motion Enabled',
        onEnter: function () {
          state.reduceMotion = true;
          applySettings();
        }
      }
    }
  };

  window.FlowRouter.init(steps, options);

  var initialTab = params.get('tab');
  if (initialTab && typeof window.FlowRouter.goTo === 'function') {
    window.FlowRouter.goTo(initialTab);
  }
});
