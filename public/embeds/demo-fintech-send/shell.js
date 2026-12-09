/**
 * shell.js — VeloPay mobile shell.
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
        var title = options.title || 'VeloPay';
        var showBack = !!options.showBack;
        var scenario = (window.VeloState && window.VeloState.scenario) || 'happy';
        var pillLabel = scenario === 'happy' ? 'Path: Happy' : (scenario === 'insufficient' ? 'Path: Low Funds' : 'Path: 2FA Hold');
        var pillClass = scenario === 'happy' ? '' : 'is-edge';

        headerEl.innerHTML = `
          <div class="shell-header">
            ${showBack ? '<button class="shell-back-btn" data-back="true" aria-label="Back">‹</button>' : '<div class="shell-header-spacer"></div>'}
            <h1 class="shell-title">${title}</h1>
            <button type="button" class="vp-scenario-pill ${pillClass}" data-action="cycle-scenario" title="Switch edge-case scenario">${pillLabel}</button>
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
        <nav class="shell-bottom-nav" aria-label="VeloPay Tabs">
          <button class="shell-nav-item ${activeTab === 'home' ? 'active' : ''}" data-goto="home">
            <span class="shell-nav-icon">◈</span>
            <span class="shell-nav-label">Wallet</span>
          </button>
          <button class="shell-nav-item ${activeTab === 'transfer' ? 'active' : ''}" data-goto="transfer">
            <span class="shell-nav-icon">↗</span>
            <span class="shell-nav-label">Send</span>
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
