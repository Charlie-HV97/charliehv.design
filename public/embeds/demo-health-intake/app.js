/**
 * app.js — CareFlow Clinic Healthcare Intake Step Wizard.
 */
document.addEventListener('DOMContentLoaded', function () {
  var state = {
    symptoms: ['Fatigue'],
    urgency: 2,
    consent: true,
    expiredCoverage: false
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
      id: 'welcome',
      label: 'Appointment Check-In',
      mount: { title: 'CareFlow Clinic', showBack: false, stepLabel: 'Step 1/3', ctaLabel: 'Start Check-In →', ctaTarget: 'symptoms' },
      content: function () {
        return `
          <div class="cf-progress-track"><div class="cf-progress-fill" style="width:33%;"></div></div>

          <div class="cf-card">
            <div style="font-size:11px; font-weight:700; color:var(--cf-brand); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:4px;">Today • 2:30 PM</div>
            <h2 class="cf-card-title" style="font-size:18px;">Cardiology Follow-Up</h2>
            <p class="cf-card-desc">Dr. Elena Vance, MD • Suite 4B</p>
            <div style="background:var(--cf-surface-alt); border-radius:10px; padding:10px 12px; font-size:12px; line-height:1.5;">
              <div><strong>Patient:</strong> Jordan Rivera</div>
              <div><strong>Check-in window:</strong> Open now (~2 min)</div>
            </div>
          </div>

          <div class="cf-card">
            <h3 class="cf-card-title">Before You Begin</h3>
            <p class="cf-card-desc" style="margin-bottom:0;">Confirm your symptoms and insurance coverage so your care team is ready when you arrive.</p>
          </div>
        `;
      }
    },
    {
      id: 'symptoms',
      label: 'Symptoms & Urgency',
      mount: { title: 'Symptoms', showBack: true, stepLabel: 'Step 2/3', ctaLabel: 'Continue to Coverage →', ctaTarget: 'insurance' },
      content: function () {
        var options = ['Fatigue', 'Dizziness', 'Shortness of breath', 'Chest tightness', 'None today'];
        return `
          <div class="cf-progress-track"><div class="cf-progress-fill" style="width:66%;"></div></div>

          <div class="cf-card">
            <h2 class="cf-card-title">Any recent symptoms?</h2>
            <p class="cf-card-desc">Select all that apply over the last 7 days.</p>
            <div class="cf-chips">
              ${options.map(function (sym) {
                var sel = state.symptoms.indexOf(sym) !== -1 ? 'is-selected' : '';
                return `<button type="button" class="cf-chip ${sel}" data-symptom="${sym}">${sym}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="cf-card">
            <h3 class="cf-card-title">Discomfort Level (1–5)</h3>
            <p class="cf-card-desc">1 = Mild / Routine • 5 = Severe</p>
            <div class="cf-scale">
              ${[1, 2, 3, 4, 5].map(function (n) {
                var sel = state.urgency === n ? 'is-selected' : '';
                return `<button type="button" class="cf-scale-btn ${sel}" data-urgency="${n}">${n}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      }
    },
    {
      id: 'insurance',
      label: 'Coverage & Consent',
      mount: { title: 'Coverage', showBack: true, stepLabel: 'Step 3/3', ctaLabel: 'Submit Check-In ✓', ctaTarget: 'checked-in' },
      content: function () {
        return `
          <div class="cf-progress-track"><div class="cf-progress-fill" style="width:100%;"></div></div>

          ${state.expiredCoverage ? `
            <div class="cf-alert-warn">
              <strong>Coverage Update Needed:</strong> Your BlueCross PPO policy expired last month. You can still check in and verify at the desk.
            </div>
          ` : ''}

          <div class="cf-card">
            <h2 class="cf-card-title">Insurance on File</h2>
            <div style="background:var(--cf-surface-alt); border-radius:12px; padding:12px; font-size:12.5px; line-height:1.55; margin-bottom:10px;">
              <div><strong>Plan:</strong> BlueCross PPO</div>
              <div><strong>Member ID:</strong> •••• 4821</div>
              <div><strong>Copay:</strong> $25.00</div>
            </div>
            <button type="button" class="cf-btn cf-btn--secondary" style="min-height:38px; font-size:12px;" data-action="toggle-expired">
              ${state.expiredCoverage ? 'Simulate Valid Card' : 'Simulate Expired Card'}
            </button>
          </div>

          <div class="cf-card">
            <h3 class="cf-card-title">HIPAA &amp; Vitals Consent</h3>
            <div class="cf-toggle-row" style="margin-top:0; padding-top:0; border-top:none;">
              <span style="font-size:12.5px; color:var(--cf-muted);">Share Apple Health vitals with Dr. Vance</span>
              <button type="button" class="cf-toggle ${state.consent ? 'is-on' : ''}" data-action="toggle-consent" aria-checked="${state.consent}">
                <span class="cf-toggle-thumb"></span>
              </button>
            </div>
          </div>
        `;
      }
    },
    {
      id: 'checked-in',
      label: 'Check-In Complete',
      mount: { title: 'Checked In', showBack: false, stepLabel: 'Done' },
      content: function () {
        return `
          <div class="cf-card" style="text-align:center; padding:26px 16px;">
            <div style="width:50px; height:50px; border-radius:50%; background:var(--cf-brand-soft); color:var(--cf-brand); display:inline-flex; align-items:center; justify-content:center; font-size:22px; font-weight:700; margin-bottom:10px;">✓</div>
            <h2 class="cf-card-title" style="font-size:18px;">You're Checked In!</h2>
            <p class="cf-card-desc">Please have a seat in Waiting Area B. Estimated wait: <strong>~6 minutes</strong>.</p>
            <div style="background:var(--cf-surface-alt); border-radius:12px; padding:12px; font-size:12px; text-align:left; margin-bottom:14px;">
              <div><strong>Symptoms:</strong> ${state.symptoms.join(', ')}</div>
              <div><strong>Discomfort:</strong> ${state.urgency} / 5</div>
              <div><strong>Vitals Shared:</strong> ${state.consent ? 'Yes' : 'No'}</div>
            </div>
            <button type="button" class="cf-btn" data-goto="welcome">Restart Wizard</button>
          </div>
        `;
      }
    }
  ];

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-symptom], [data-urgency], [data-action]');
    if (!target) return;

    if (target.dataset.symptom) {
      var sym = target.dataset.symptom;
      var idx = state.symptoms.indexOf(sym);
      if (idx === -1) state.symptoms.push(sym);
      else if (state.symptoms.length > 1) state.symptoms.splice(idx, 1);
      rerenderCurrent();
    } else if (target.dataset.urgency) {
      state.urgency = Number(target.dataset.urgency);
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-consent') {
      state.consent = !state.consent;
      rerenderCurrent();
    } else if (target.dataset.action === 'toggle-expired') {
      state.expiredCoverage = !state.expiredCoverage;
      rerenderCurrent();
    }
  });

  var options = {
    conditions: {
      'expired-insurance': {
        label: 'Expired Insurance Alert',
        onEnter: function () { state.expiredCoverage = true; }
      }
    }
  };

  window.FlowRouter.init(steps, options);
});
