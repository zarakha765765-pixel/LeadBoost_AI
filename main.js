/**
 * LeadBoost AI — Interactive Frontend Logic
 * Note: All dashboard metrics, form feedback, and auth interactions run
 * client-side as a demonstration. No backend API or email dispatch is attached.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Navbar Scroll Effect & Auto-Close Mobile Menu
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('mainNavbar');
  const navCollapse = document.getElementById('navbarContent');

  function handleNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  document.querySelectorAll('#navbarContent .nav-link, #navbarContent .btn-primary-grad').forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     3. Interactive Dashboard Preview (Illustrative Demo Data Only)
     ------------------------------------------------------------------------ */
  const dashboardData = {
    '7d': {
      kpis: {
        total: '96',
        totalDelta: '+11.6% vs prior week (demo)',
        qualified: '71%',
        qualifiedDelta: '+3.1% vs prior week (demo)',
        conversion: '31.8%',
        conversionDelta: '+2.4% vs prior week (demo)',
        response: '3m 54s',
        responseDelta: 'Automated first reply (demo)',
      },
      chart: [
        { label: 'Mon', captured: 14, converted: 5 },
        { label: 'Tue', captured: 18, converted: 6 },
        { label: 'Wed', captured: 12, converted: 4 },
        { label: 'Thu', captured: 16, converted: 6 },
        { label: 'Fri', captured: 20, converted: 7 },
        { label: 'Sat', captured: 10, converted: 3 },
        { label: 'Sun', captured: 6, converted: 2 },
      ],
      sources: [
        { name: 'Local Search (Sample)', pct: 46 },
        { name: 'Website Forms (Sample)', pct: 28 },
        { name: 'Social Promos (Sample)', pct: 18 },
        { name: 'Referrals (Sample)', pct: 8 },
      ],
    },
    '30d': {
      kpis: {
        total: '412',
        totalDelta: '+19.4% vs prior period (demo)',
        qualified: '68%',
        qualifiedDelta: '+5.2% vs prior period (demo)',
        conversion: '34.2%',
        conversionDelta: '+4.8% vs prior period (demo)',
        response: '4m 12s',
        responseDelta: 'Automated first reply (demo)',
      },
      chart: [
        { label: 'Wk 1', captured: 82, converted: 25 },
        { label: 'Wk 2', captured: 96, converted: 31 },
        { label: 'Wk 3', captured: 112, converted: 39 },
        { label: 'Wk 4', captured: 122, converted: 46 },
      ],
      sources: [
        { name: 'Local Search (Sample)', pct: 44 },
        { name: 'Website Forms (Sample)', pct: 31 },
        { name: 'Social Promos (Sample)', pct: 16 },
        { name: 'Referrals (Sample)', pct: 9 },
      ],
    },
    '90d': {
      kpis: {
        total: '1,184',
        totalDelta: '+24.8% vs prior quarter (demo)',
        qualified: '70%',
        qualifiedDelta: '+6.0% vs prior quarter (demo)',
        conversion: '36.5%',
        conversionDelta: '+5.9% vs prior quarter (demo)',
        response: '3m 48s',
        responseDelta: 'Automated first reply (demo)',
      },
      chart: [
        { label: 'Month 1', captured: 320, converted: 108 },
        { label: 'Month 2', captured: 398, converted: 145 },
        { label: 'Month 3', captured: 466, converted: 179 },
      ],
      sources: [
        { name: 'Local Search (Sample)', pct: 49 },
        { name: 'Website Forms (Sample)', pct: 27 },
        { name: 'Social Promos (Sample)', pct: 15 },
        { name: 'Referrals (Sample)', pct: 9 },
      ],
    },
  };

  const chartEl = document.getElementById('demoBarChart');
  const sourcesEl = document.getElementById('demoSourcesList');
  const timeframeButtons = document.querySelectorAll('.timeframe-btn');

  function renderDashboard(rangeKey) {
    const data = dashboardData[rangeKey];
    if (!data) return;

    document.getElementById('kpiTotalLeads').textContent = data.kpis.total;
    document.getElementById('kpiTotalDelta').textContent = data.kpis.totalDelta;
    document.getElementById('kpiQualified').textContent = data.kpis.qualified;
    document.getElementById('kpiQualifiedDelta').textContent = data.kpis.qualifiedDelta;
    document.getElementById('kpiConversion').textContent = data.kpis.conversion;
    document.getElementById('kpiConversionDelta').textContent = data.kpis.conversionDelta;
    document.getElementById('kpiResponse').textContent = data.kpis.response;
    document.getElementById('kpiResponseDelta').textContent = data.kpis.responseDelta;

    if (chartEl) {
      const maxVal = Math.max(...data.chart.map((d) => d.captured), 1);
      chartEl.innerHTML = data.chart
        .map((item) => {
          const capHeight = Math.max(12, Math.round((item.captured / maxVal) * 165));
          const convHeight = Math.max(8, Math.round((item.converted / maxVal) * 165));
          return `
            <div class="chart-group" title="${item.label}: ${item.captured} captured, ${item.converted} converted (demo)">
              <div class="chart-bars">
                <div class="chart-bar bar-captured" style="height: ${capHeight}px;"></div>
                <div class="chart-bar bar-converted" style="height: ${convHeight}px;"></div>
              </div>
              <span class="chart-label">${item.label}</span>
            </div>
          `;
        })
        .join('');
    }

    if (sourcesEl) {
      sourcesEl.innerHTML = data.sources
        .map(
          (src) => `
          <div>
            <div class="d-flex justify-content-between small mb-1">
              <span class="fw-medium text-navy">${src.name}</span>
              <span class="fw-semibold text-purple">${src.pct}%</span>
            </div>
            <div class="source-progress">
              <div class="source-progress-bar" style="width: ${src.pct}%;"></div>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  timeframeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      timeframeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderDashboard(btn.getAttribute('data-range'));
    });
  });

  renderDashboard('30d');

  /* ------------------------------------------------------------------------
     4. Pricing Billing Toggle (Illustrative Proposed Pricing)
     ------------------------------------------------------------------------ */
  const billingToggle = document.getElementById('billingToggle');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const annualLabel = document.getElementById('annualLabel');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isAnnual = billingToggle.checked;
      priceAmounts.forEach((el) => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
      if (monthlyLabel && annualLabel) {
        monthlyLabel.classList.toggle('text-navy', !isAnnual);
        monthlyLabel.classList.toggle('text-muted', isAnnual);
        annualLabel.classList.toggle('text-navy', isAnnual);
        annualLabel.classList.toggle('text-muted', !isAnnual);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Pre-fill Business Type or Plan Message from Links
     ------------------------------------------------------------------------ */
  const businessTypeSelect = document.getElementById('businessType');
  const messageInput = document.getElementById('message');

  document.querySelectorAll('[data-business-type]').forEach((link) => {
    link.addEventListener('click', () => {
      const type = link.getAttribute('data-business-type');
      if (businessTypeSelect && type) {
        businessTypeSelect.value = type;
      }
    });
  });

  document.querySelectorAll('[data-plan]').forEach((link) => {
    link.addEventListener('click', () => {
      const plan = link.getAttribute('data-plan');
      if (messageInput && plan && !messageInput.value.trim()) {
        messageInput.value = `Hi LeadBoost AI team, I would like to see a demo of the proposed ${plan} plan.`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Contact Lead Capture Form Validation (Demo Mode Only)
     ------------------------------------------------------------------------ */
  const leadForm = document.getElementById('leadCaptureForm');
  const formFeedback = document.getElementById('formFeedback');

  function showAlert(container, type, htmlContent) {
    if (!container) return;
    container.className = `alert alert-${type} mb-4`;
    container.innerHTML = htmlContent;
    container.classList.remove('d-none');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function validatePhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const fullName = document.getElementById('fullName');
      const businessName = document.getElementById('businessName');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const businessType = document.getElementById('businessType');
      const message = document.getElementById('message');

      // Custom validation checks
      const emailValid = validateEmail(email.value);
      email.setCustomValidity(emailValid ? '' : 'Invalid email');

      const phoneValid = validatePhone(phone.value);
      phone.setCustomValidity(phoneValid ? '' : 'Invalid phone');

      const nameValid = fullName.value.trim().length >= 2;
      fullName.setCustomValidity(nameValid ? '' : 'Name too short');

      const bizValid = businessName.value.trim().length >= 2;
      businessName.setCustomValidity(bizValid ? '' : 'Business name too short');

      const typeValid = Boolean(businessType.value);
      businessType.setCustomValidity(typeValid ? '' : 'Select a type');

      const msgValid = message.value.trim().length >= 10;
      message.setCustomValidity(msgValid ? '' : 'Message too short');

      leadForm.classList.add('was-validated');

      if (!leadForm.checkValidity()) {
        showAlert(
          formFeedback,
          'danger',
          '<i class="bi bi-exclamation-triangle-fill me-2"></i><strong>Please review the highlighted fields.</strong> All required fields must be filled out correctly before submitting.'
        );
        return;
      }

      // Explicitly inform user this is a client-side demo — no data is saved or emailed
      const safeName = fullName.value.trim().replace(/[<>]/g, '');
      const safeBiz = businessName.value.trim().replace(/[<>]/g, '');
      showAlert(
        formFeedback,
        'info',
        `<i class="bi bi-check-circle-fill me-2"></i><strong>Validation passed (Demo Mode):</strong> Thank you, ${safeName}. Your demo inquiry for <em>${safeBiz}</em> passed client-side checks. <strong>No data has been saved, transmitted, or emailed</strong> because no backend API is connected yet.`
      );

      leadForm.reset();
      leadForm.classList.remove('was-validated');
    });

    // Clear custom validity as the user edits
    leadForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => field.setCustomValidity(''));
      field.addEventListener('change', () => field.setCustomValidity(''));
    });
  }

  /* ------------------------------------------------------------------------
     7. Login Demo Modal Validation
     ------------------------------------------------------------------------ */
  const loginForm = document.getElementById('loginDemoForm');
  const loginFeedback = document.getElementById('loginFeedback');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loginEmail = document.getElementById('loginEmail');
      const loginPassword = document.getElementById('loginPassword');

      loginEmail.setCustomValidity(validateEmail(loginEmail.value) ? '' : 'Invalid email');
      loginPassword.setCustomValidity(loginPassword.value.length >= 6 ? '' : 'Too short');
      loginForm.classList.add('was-validated');

      if (!loginForm.checkValidity()) {
        showAlert(
          loginFeedback,
          'danger',
          'Please enter a valid email and a password of at least 6 characters.'
        );
        return;
      }

      showAlert(
        loginFeedback,
        'info',
        '<strong>Demo Mode:</strong> Sign-in form validated locally. Connect an authentication backend (e.g. Auth0, Firebase, or custom API) for real login.'
      );
      loginForm.reset();
      loginForm.classList.remove('was-validated');
    });
  }

  /* ------------------------------------------------------------------------
     8. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
