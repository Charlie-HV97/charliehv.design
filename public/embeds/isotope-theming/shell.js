/**
 * shell.js — IsotopeUX Theming Engine mobile shell.
 */
(function () {
  'use strict';

  var shellEl = null;
  var headerEl = null;
  var contentEl = null;
  var footerEl = null;

  var AppShell = {
    init: function () {
      shellEl = document.getElementById('app-shell');
      if (!shellEl) return;
      headerEl = document.getElementById('header-slot');
      contentEl = document.getElementById('content-slot');
      footerEl = document.getElementById('footer-slot');
    },

    mount: function (options) {
      options = options || {};
      if (!headerEl || !contentEl) this.init();

      if (headerEl) {
        var title = options.title || 'Theming Engine';
        var mode = document.documentElement.getAttribute('data-iso-mode') || 'light';
        var modeLabel = mode === 'dark' ? '☀️ Light' : '🌙 Dark';

        headerEl.innerHTML = `
          <div class="shell-header">
            <div class="shell-header-spacer"></div>
            <h1 class="shell-title">${title}</h1>
            <button type="button" class="iso-mode-pill" data-action="toggle-mode">${modeLabel}</button>
          </div>
        `;
      }

      if (footerEl) {
        if (options.hideFooter) {
          footerEl.style.display = 'none';
        } else {
          footerEl.style.display = 'block';
          this.renderFooter(options.activeTab || 'preview');
        }
      }
    },

    setContent: function (htmlOrElement) {
      if (!contentEl) this.init();
      if (!contentEl) return;
      if (typeof htmlOrElement === 'string') {
        contentEl.innerHTML = htmlOrElement;
      } else if (htmlOrElement instanceof HTMLElement) {
        contentEl.innerHTML = '';
        contentEl.appendChild(htmlOrElement);
      }
    },

    renderFooter: function (activeTab) {
      if (!footerEl) return;
      footerEl.innerHTML = `
        <nav class="shell-bottom-nav" aria-label="Theming Tabs">
          <button class="shell-nav-item ${activeTab === 'preview' ? 'active' : ''}" data-goto="preview">
            <span class="shell-nav-icon">🎨</span>
            <span class="shell-nav-label">Live Theme</span>
          </button>
          <button class="shell-nav-item ${activeTab === 'code' ? 'active' : ''}" data-goto="code">
            <span class="shell-nav-icon">{ }</span>
            <span class="shell-nav-label">SwiftUI API</span>
          </button>
        </nav>
      `;
    }
  };

  window.AppShell = AppShell;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { AppShell.init(); });
  } else {
    AppShell.init();
  }
})();
