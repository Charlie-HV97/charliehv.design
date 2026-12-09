/**
 * shell.js — CareFlow Clinic step wizard shell.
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
        var title = options.title || 'CareFlow';
        var showBack = !!options.showBack;
        var stepBadge = options.stepLabel || '';

        headerEl.innerHTML = `
          <div class="shell-header">
            ${showBack ? '<button class="shell-back-btn" data-back="true" aria-label="Back">‹</button>' : '<div class="shell-header-spacer"></div>'}
            <h1 class="shell-title">${title}</h1>
            ${stepBadge ? `<span class="cf-step-pill">${stepBadge}</span>` : '<div class="shell-header-spacer"></div>'}
          </div>
        `;
      }

      if (footerEl) {
        if (options.ctaLabel && options.ctaTarget) {
          footerEl.style.display = 'block';
          footerEl.innerHTML = `<button type="button" class="cf-btn" data-goto="${options.ctaTarget}">${options.ctaLabel}</button>`;
        } else {
          footerEl.style.display = 'none';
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
    }
  };

  window.AppShell = AppShell;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { AppShell.init(); });
  } else {
    AppShell.init();
  }
})();
