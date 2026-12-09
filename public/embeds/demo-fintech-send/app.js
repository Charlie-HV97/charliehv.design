/**
 * app.js — VeloPay Fintech Instant Transfer & Edge-Case Flow.
 */
document.addEventListener('DOMContentLoaded', function () {
  var state = window.VeloState = {
    recipient: 'Maya Lin',
    amount: 250,
    scenario: 'happy', // 'happy' | 'insufficient' | 'fraud'
    code: '482910'
  };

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
      id: 'home',
      label: 'Wallet Home',
      mount: { title: 'VeloPay', showBack: false, activeTab: 'home' },
      content: function () {
        var balance = state.scenario === 'insufficient' ? '$180.00' : '$4,820.50';
        return `
          <div class="vp-balance-card">
            <div class="vp-balance-lbl">Available Checking</div>
            <div class="vp-balance-amt">${balance}</div>
            <button type="button" class="vp-btn vp-btn--hero" data-goto="transfer">Send Money Instantly →</button>
          </div>

          <div class="vp-card">
            <h2 class="vp-card-title">Quick Send</h2>
            <div class="vp-contacts">
              ${[
                { name: 'Maya Lin', init: 'ML' },
                { name: 'Devon Park', init: 'DP' },
                { name: 'Samira K.', init: 'SK' }
              ].map(function (c) {
                var sel = state.recipient === c.name ? 'is-selected' : '';
                return `<button type="button" class="vp-contact ${sel}" data-recipient="${c.name}">
                  <span class="vp-avatar">${c.init}</span>
                  <span style="font-size:11.5px;font-weight:600;">${c.name}</span>
                </button>`;
              }).join('')}
            </div>
          </div>

          <div class="vp-card">
            <h3 class="vp-card-title">Recent Activity</h3>
            <div class="vp-row"><span>Figma Pro Plan</span><strong>-$15.00</strong></div>
            <div class="vp-row"><span>Client Retainer</span><strong style="color:var(--vp-success);">+$1,400.00</strong></div>
          </div>
        `;
      }
    },
    {
      id: 'transfer',
      label: 'Enter Amount',
      mount: { title: 'Send to ' + state.recipient, showBack: true, activeTab: 'transfer' },
      content: function () {
        return `
          <div class="vp-card">
            <div style="font-size:12px; color:var(--vp-muted); text-align:center;">Sending to <strong>${state.recipient}</strong></div>
            <div class="vp-amount-display">$${state.amount}.00</div>
            <div class="vp-chips" style="justify-content:center;">
              ${[50, 150, 250, 600].map(function (amt) {
                var sel = state.amount === amt ? 'is-selected' : '';
                return `<button type="button" class="vp-chip ${sel}" data-amount="${amt}">$${amt}</button>`;
              }).join('')}
            </div>
            <button type="button" class="vp-btn" data-goto="review">Review Transfer →</button>
          </div>
          <div style="font-size:11.5px; color:var(--vp-muted); text-align:center;">
            Tip: Tap the top-right <strong>Path</strong> pill to test Low Funds or 2FA Hold.
          </div>
        `;
      }
    },
    {
      id: 'review',
      label: 'Review Transfer',
      mount: { title: 'Review Transfer', showBack: true, hideFooter: true },
      content: function () {
        if (state.scenario === 'fraud') {
          return `
            <div class="vp-alert vp-alert--warn">
              <strong>Security Check:</strong> Unusual transfer pattern detected. Confirm the 6-digit verification code sent to •••• 9104.
            </div>
            <div class="vp-card">
              <h3 class="vp-card-title">2-Step Verification</h3>
              <input type="text" value="${state.code}" readonly style="width:100%; box-sizing:border-box; padding:12px; text-align:center; font-size:20px; letter-spacing:6px; font-weight:700; border-radius:10px; border:1px solid var(--vp-border); background:var(--vp-surface-alt); margin-bottom:12px;" />
              <button type="button" class="vp-btn" data-goto="result">Verify &amp; Send $${state.amount}.00</button>
            </div>
          `;
        }

        return `
          <div class="vp-card">
            <h3 class="vp-card-title">Transfer Summary</h3>
            <div class="vp-row"><span>Recipient</span><strong>${state.recipient}</strong></div>
            <div class="vp-row"><span>Amount</span><strong>$${state.amount}.00</strong></div>
            <div class="vp-row"><span>Instant Fee</span><strong style="color:var(--vp-success);">$0.00</strong></div>
            <div class="vp-row"><span>Arrival</span><strong>Within seconds</strong></div>
          </div>
          <button type="button" class="vp-btn" data-goto="result">Confirm &amp; Send $${state.amount}.00</button>
          <div style="margin-top:8px;">
            <button type="button" class="vp-btn vp-btn--secondary" data-back="true">Edit Amount</button>
          </div>
        `;
      }
    },
    {
      id: 'result',
      label: 'Result',
      mount: { title: 'Status', showBack: false, activeTab: 'home' },
      content: function () {
        if (state.scenario === 'insufficient') {
          return `
            <div class="vp-alert vp-alert--danger">
              <strong>Insufficient Funds:</strong> Your checking balance ($180.00) cannot cover $${state.amount}.00.
            </div>
            <div class="vp-card">
              <h3 class="vp-card-title">Recovery Options</h3>
              <p style="font-size:12.5px; color:var(--vp-muted); margin:0 0 12px 0;">Lower the transfer amount or switch to your backup debit card.</p>
              <button type="button" class="vp-btn" data-goto="transfer">Adjust Amount</button>
              <div style="margin-top:8px;">
                <button type="button" class="vp-btn vp-btn--secondary" data-action="reset-happy">Switch to Happy Path</button>
              </div>
            </div>
          `;
        }

        return `
          <div class="vp-card" style="text-align:center; padding:26px 14px;">
            <div style="width:48px; height:48px; border-radius:50%; background:var(--vp-success-bg); color:var(--vp-success); display:inline-flex; align-items:center; justify-content:center; font-size:22px; font-weight:700; margin-bottom:10px;">✓</div>
            <h2 class="vp-card-title" style="font-size:18px;">$${state.amount}.00 Sent!</h2>
            <p style="font-size:12.5px; color:var(--vp-muted); margin:0 0 16px 0;">${state.recipient} received your instant transfer.</p>
            <button type="button" class="vp-btn" data-goto="home">Done</button>
          </div>
        `;
      }
    }
  ];

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-recipient], [data-amount], [data-action]');
    if (!target) return;

    if (target.dataset.recipient) {
      state.recipient = target.dataset.recipient;
      rerenderCurrent();
    } else if (target.dataset.amount) {
      state.amount = Number(target.dataset.amount);
      rerenderCurrent();
    } else if (target.dataset.action === 'cycle-scenario') {
      state.scenario = state.scenario === 'happy' ? 'insufficient' : (state.scenario === 'insufficient' ? 'fraud' : 'happy');
      rerenderCurrent();
    } else if (target.dataset.action === 'reset-happy') {
      state.scenario = 'happy';
      window.FlowRouter.goTo('home');
    }
  });

  var options = {
    conditions: {
      'insufficient-funds': {
        label: 'Insufficient Funds Error',
        onEnter: function () { state.scenario = 'insufficient'; }
      },
      'fraud-hold': {
        label: '2FA Security Hold',
        onEnter: function () { state.scenario = 'fraud'; }
      }
    }
  };

  window.FlowRouter.init(steps, options);
});
