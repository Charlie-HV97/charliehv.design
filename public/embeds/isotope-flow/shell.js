/**
 * shell.js — IsotopeUX mobile application shell.
 * Implements the #header-slot, #content-slot, #footer-slot contract.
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
        var title = options.title || 'IsotopeUX';
        var showBack = !!options.showBack;
        var mode = document.documentElement.getAttribute('data-iso-mode') || 'light';
        var modeLabel = mode === 'dark' ? '☀️ Light' : '🌙 Dark';

        headerEl.innerHTML = `
          <div class="shell-header">
            ${showBack ? '<button class="shell-back-btn" data-back="true" aria-label="Back">‹</button>' : '<div class="shell-header-spacer"></div>'}
            <h1 class="shell-title">${title}</h1>
            <div class="shell-header-actions">
              <button type="button" class="iso-mode-pill" data-action="toggle-mode" aria-label="Toggle dark mode">${modeLabel}</button>
            </div>
          </div>
        `;
      }

      if (footerEl) {
        if (options.hideFooter) {
          footerEl.style.display = 'none';
        } else {
          footerEl.style.display = 'block';
          this.renderFooter(options.activeTab || 'home');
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
        <nav class="shell-bottom-nav" aria-label="Primary Navigation">
          <button class="shell-nav-item ${activeTab === 'home' ? 'active' : ''}" data-goto="home">
            <span class="shell-nav-icon">◆</span>
            <span class="shell-nav-label">Overview</span>
          </button>
          <button class="shell-nav-item ${activeTab === 'components' ? 'active' : ''}" data-goto="components">
            <span class="shell-nav-icon">❖</span>
            <span class="shell-nav-label">Components</span>
          </button>
          <button class="shell-nav-item ${activeTab === 'tokens' ? 'active' : ''}" data-goto="tokens">
            <span class="shell-nav-icon">◐</span>
            <span class="shell-nav-label">Tokens</span>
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
