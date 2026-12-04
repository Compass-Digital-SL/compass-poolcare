/* Pellucid Pool Care — "The Blue Standard"
   Illustrative concept by Compass Digital. */

/* ------------------------------------------------------------------
   CONFIG — replace these with the real business details before launch.
   ------------------------------------------------------------------ */
const CONFIG = {
  businessName: 'Pellucid Pool Care',
  whatsappNumber: '',   // international digits only, e.g. '94771234567'. Empty = demo: wa.me asks the visitor to choose a chat
  email: 'requests@pellucid-pools.example', // PLACEHOLDER, cannot receive mail
  emailIsPlaceholder: true,
  bookingEndpoint: '',  // optional future backend (POST JSON). If set, success is shown only after a 2xx response
  phoneDisplay: '',     // e.g. '+94 77 123 4567'
  serviceArea: '',      // e.g. 'Colombo & the south coast'
  social: { instagram: '', facebook: '', linkedin: '' }
};

(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const motion = root.classList.contains('js-motion') && !!(window.gsap && window.ScrollTrigger);
  if (!motion) root.classList.remove('js-motion');

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (motion) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  const nav = $('[data-nav]');
  const navH = () => (nav ? nav.offsetHeight : 0);
  function scrollToEl(el) {
    if (!el) return;
    const offset = el.id === 'top' ? 0 : -navH() + 1;
    if (lenis) {
      lenis.scrollTo(el, { offset, duration: 1.3, onComplete: () => lenis.scrollTo(el, { offset, immediate: true }) });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: motion ? 'smooth' : 'auto' });
    }
  }

  /* ---------- Nav: scrolled / hidden ---------- */
  const menu = $('[data-menu]');
  const toggle = $('[data-menu-toggle]');
  let lastY = window.scrollY;
  function onScrollNav() {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    const menuOpen = menu && !menu.hidden;
    if (!menuOpen) nav.classList.toggle('is-hidden', y > 600 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    nav.classList.toggle('menu-active', open);
    nav.classList.remove('is-hidden');
    if (lenis) open ? lenis.stop() : lenis.start();
  }
  if (toggle) toggle.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 960 && menu && !menu.hidden) setMenu(false); });

  /* ---------- Anchor links + booking preselection ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (a.hasAttribute('data-book')) preselect(a.dataset.book, a.dataset.property);
    if (menu && !menu.hidden) setMenu(false);
    scrollToEl(target);
    if (history.replaceState) history.replaceState(null, '', id);
  });

  /* ---------- Active nav link ---------- */
  const navLinks = $$('.nav__links a');
  const navSections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  /* ---------- Waterline gauge ---------- */
  const gauge = $('[data-gauge]');
  const gaugeItems = gauge ? $$('[data-gauge-for]', gauge) : [];
  const gaugeFill = gauge ? $('[data-gauge-fill]', gauge) : null;
  const gaugeSections = gaugeItems.map((li) => document.getElementById(li.dataset.gaugeFor));

  // Is the page behind a point dark? Walks up to the first painted background (images count as dark-ish).
  function isDarkAt(x, y) {
    const stack = document.elementsFromPoint(x, y).filter((el) => !el.closest('[data-gauge]'));
    for (const el of stack) {
      if (el.tagName === 'IMG') return true;
      const bg = getComputedStyle(el).backgroundColor;
      const m = bg.match(/[\d.]+/g);
      if (!m) continue;
      const [r, g, b, a = 1] = m.map(Number);
      if (a < 0.5) continue;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5;
    }
    return false;
  }

  function updateIndicators() {
    const probe = window.innerHeight * 0.4;
    // nav active link
    let activeNav = -1;
    navSections.forEach((sec, i) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) activeNav = i;
    });
    navLinks.forEach((a, i) => a.classList.toggle('is-active', i === activeNav));

    if (!gauge) return;
    let current = 0;
    gaugeSections.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top <= probe) current = i; });
    gaugeItems.forEach((li, i) => li.classList.toggle('is-current', i === current));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (gaugeFill) gaugeFill.style.height = `${Math.min(100, (window.scrollY / Math.max(1, max)) * 100)}%`;
    const foot = document.getElementById('contact');
    gauge.classList.toggle('is-off', !!foot && foot.getBoundingClientRect().top < window.innerHeight * 0.75);
    gauge.classList.toggle('on-dark', isDarkAt(window.innerWidth - 40, window.innerHeight / 2));
  }
  window.addEventListener('scroll', updateIndicators, { passive: true });
  window.addEventListener('resize', updateIndicators);
  updateIndicators();

  /* ---------- Services stage ---------- */
  const svcItems = $$('[data-svc]');
  const svcImgs = $$('[data-svc-img]');
  const svcNum = $('[data-svc-num]');
  function setSvc(i) {
    svcItems.forEach((li) => li.classList.toggle('is-active', +li.dataset.svc === i));
    svcImgs.forEach((img) => img.classList.toggle('is-active', +img.dataset.svcImg === i));
    if (svcNum) svcNum.textContent = String(i + 1).padStart(2, '0');
  }
  svcItems.forEach((li) => {
    li.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover) and (min-width: 961px)').matches) setSvc(+li.dataset.svc); });
    li.addEventListener('focusin', () => setSvc(+li.dataset.svc));
  });
  if ('IntersectionObserver' in window && svcItems.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setSvc(+en.target.dataset.svc); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    svcItems.forEach((li) => io.observe(li));
  }
  if (svcItems.length) setSvc(0);

  /* ---------- Before / after ---------- */
  const BA = [
    { before: 'ba1-before', after: 'ba1-after',
      caption: 'A pool needing routine cleaning, beside a freshly cleaned pool with a similar timber-deck edge.',
      altBefore: 'Before: green, cloudy pool water beside a timber deck edged with gravel',
      altAfter: 'After: clear blue water in a pool corner beside a clean timber deck' },
    { before: 'ba2-before', after: 'ba2-after',
      caption: 'A stained, neglected pool wall and waterline, beside clean tiles and coping.',
      altBefore: 'Before: a grimy pool wall with a dark, stained waterline',
      altAfter: 'After: clean pool tiles and stone coping above clear water' },
    { before: 'ba3-before', after: 'ba3-after',
      caption: 'A neglected pool area, beside a well-kept residential pool.',
      altBefore: 'Before: a neglected pool with murky water, surrounded by trees',
      altAfter: 'After: a well-kept residential pool with clear water beside a house' }
  ];
  const baSlider = $('[data-ba]');
  const baRange = $('[data-ba-range]');
  const baBefore = $('[data-ba-before]');
  const baAfter = $('[data-ba-after]');
  const baCaption = $('[data-ba-caption]');
  const baTabs = $$('[data-ba-tab]');
  const baPanel = $('#ba-panel');
  function setPos(v) { if (baSlider) baSlider.style.setProperty('--pos', `${v}%`); }
  if (baRange) {
    baRange.addEventListener('input', () => setPos(baRange.value));
    setPos(baRange.value);
  }
  const srcset = (n) => `assets/img/${n}-800.webp 800w, assets/img/${n}-1600.webp 1600w`;
  function selectBa(i, focus) {
    const d = BA[i];
    baTabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    if (baPanel) baPanel.setAttribute('aria-labelledby', `ba-tab-${i}`);
    baSlider.classList.add('is-swapping');
    setTimeout(() => {
      baBefore.src = `assets/img/${d.before}-800.webp`; baBefore.srcset = srcset(d.before); baBefore.alt = d.altBefore;
      baAfter.src = `assets/img/${d.after}-800.webp`; baAfter.srcset = srcset(d.after); baAfter.alt = d.altAfter;
      baCaption.textContent = d.caption;
      baRange.value = 50; setPos(50);
      const done = () => baSlider.classList.remove('is-swapping');
      if (baAfter.complete) requestAnimationFrame(done); else { baAfter.addEventListener('load', done, { once: true }); setTimeout(done, 1200); }
    }, 220);
  }
  baTabs.forEach((t, i) => {
    t.addEventListener('click', () => { if (t.getAttribute('aria-selected') !== 'true') selectBa(i); });
    t.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % baTabs.length;
      if (e.key === 'ArrowLeft') n = (i - 1 + baTabs.length) % baTabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = baTabs.length - 1;
      if (n !== null) { e.preventDefault(); selectBa(n, true); }
    });
  });

  /* ---------- Button ripple ---------- */
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 1.4;
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.width = s.style.height = `${size}px`;
    s.style.left = `${e.clientX - r.left - size / 2}px`;
    s.style.top = `${e.clientY - r.top - size / 2}px`;
    btn.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  });

  /* ================= Request form ================= */
  const form = $('[data-form]');
  const panels = $$('[data-panel]', form);
  const progressItems = $$('[data-progress] li');
  const progressBar = $('[data-progress-bar]');
  const btnPrev = $('[data-prev]', form);
  const btnNext = $('[data-next]', form);
  const btnSubmit = $('[data-submit]', form);
  const summaryEl = $('[data-summary]', form);
  const handoff = $('[data-handoff]');
  const progressWrap = $('[data-progress]');
  const progressBarWrap = progressBar ? progressBar.parentElement : null;
  let step = 0;
  let submitting = false;

  const pad2 = (n) => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
  const fDate = $('#f-date');
  const fAlt = $('#f-alt');
  function setMinDates() { [fDate, fAlt].forEach((i) => { if (i) i.min = today(); }); }
  setMinDates();

  const val = (name) => {
    const els = form.elements[name];
    if (!els) return '';
    if (els instanceof RadioNodeList) return els.value || '';
    return (els.value || '').trim();
  };

  function setError(name, msg) {
    const err = $(`[data-err="${name}"]`, form);
    if (err) err.textContent = msg || '';
    const el = form.elements[name];
    const inputs = el instanceof RadioNodeList ? [...el] : el ? [el] : [];
    inputs.forEach((inp) => {
      if (inp.type === 'radio') return;
      if (msg) { inp.setAttribute('aria-invalid', 'true'); if (err) { if (!err.id) err.id = `err-${name}`; inp.setAttribute('aria-describedby', err.id); } }
      else inp.removeAttribute('aria-invalid');
    });
    return !msg;
  }

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const phoneOk = (v) => /^[+()\d\s-]+$/.test(v) && v.replace(/\D/g, '').length >= 7;

  const RULES = {
    0: [['service', (v) => v ? '' : 'Please choose a service.']],
    1: [
      ['propertyType', (v) => v ? '' : 'Please choose a property type.'],
      ['poolSize', (v) => v ? '' : 'Please choose an approximate pool size.'],
      ['poolType', (v) => v ? '' : 'Please choose a pool type.'],
      ['condition', (v) => v ? '' : 'Please tell us the current condition.'],
      ['frequency', (v) => v ? '' : 'Please choose a service frequency.']
    ],
    2: [
      ['address', (v) => v ? '' : 'Please enter the property address.'],
      ['city', (v) => v ? '' : 'Please enter the city or area.'],
      ['pools', (v) => !v || (/^\d+$/.test(v) && +v >= 1 && +v <= 99) ? '' : 'Please enter a number between 1 and 99.']
    ],
    3: [
      ['date', (v) => !v ? 'Please choose a preferred date.' : v < today() ? 'Please choose today or a later date.' : ''],
      ['altDate', (v) => !v ? '' : v < today() ? 'Please choose today or a later date.' : v === val('date') ? 'Please choose a different date from your preferred date, or leave this blank.' : ''],
      ['time', (v) => v ? '' : 'Please choose a preferred time.']
    ],
    4: [
      ['name', (v) => v.length >= 2 ? '' : 'Please enter your full name.'],
      ['phone', (v) => !v ? 'Please enter your phone number.' : phoneOk(v) ? '' : 'Please enter a valid phone number, including the country code.'],
      ['email', (v) => !v ? 'Please enter your email address.' : emailOk(v) ? '' : 'Please enter a valid email address.'],
      ['contactMethod', (v) => v ? '' : 'Please choose how we should contact you.']
    ],
    5: []
  };

  function validateStep(n, focus = true) {
    let first = null;
    (RULES[n] || []).forEach(([name, fn]) => {
      const msg = fn(val(name));
      setError(name, msg);
      if (msg && !first) first = name;
    });
    if (first && focus) {
      const el = form.elements[first];
      const target = el instanceof RadioNodeList ? el[0] : el;
      if (target) target.focus({ preventScroll: true });
      const err = $(`[data-err="${first}"]`, form);
      const box = (err && err.closest('.field')) || panels[n];
      const r = box.getBoundingClientRect();
      if (r.top < navH() || r.bottom > window.innerHeight) scrollToEl(box);
    }
    return !first;
  }

  // clear an error as soon as the field becomes valid
  form.addEventListener('input', (e) => {
    const name = e.target.name;
    if (!name) return;
    const n = Object.keys(RULES).find((k) => RULES[k].some(([f]) => f === name));
    if (n === undefined) return;
    const rule = RULES[n].find(([f]) => f === name);
    const err = $(`[data-err="${name}"]`, form);
    if (err && err.textContent && !rule[1](val(name))) setError(name, '');
  });

  function showStep(n, opts = {}) {
    step = Math.max(0, Math.min(panels.length - 1, n));
    panels.forEach((p, i) => {
      const on = i === step;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
      p.classList.remove('is-entering');
      if (on && opts.animate !== false) { void p.offsetWidth; p.classList.add('is-entering'); }
    });
    progressItems.forEach((li, i) => {
      li.classList.toggle('is-current', i === step);
      li.classList.toggle('is-done', i < step);
      if (i === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    if (progressBar) progressBar.style.width = `${((step + 1) / panels.length) * 100}%`;
    btnPrev.hidden = step === 0;
    btnNext.hidden = step === panels.length - 1;
    btnSubmit.hidden = step !== panels.length - 1;
    if (step === panels.length - 1) renderSummary();
    if (opts.focus) {
      const legend = $('legend', panels[step]);
      if (legend) { legend.tabIndex = -1; legend.focus({ preventScroll: true }); }
    }
    if (opts.scroll) {
      const shell = $('.form-shell');
      const r = shell.getBoundingClientRect();
      if (r.top < navH() || r.top > window.innerHeight * 0.5) scrollToEl(shell);
    }
  }

  btnNext.addEventListener('click', () => {
    if (!validateStep(step)) return;
    showStep(step + 1, { focus: true, scroll: true });
  });
  btnPrev.addEventListener('click', () => showStep(step - 1, { focus: true, scroll: true }));

  // allow Enter in single-line inputs to advance rather than submit early
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('input:not([type=radio])') && step < panels.length - 1) {
      e.preventDefault();
      btnNext.click();
    }
  });

  const SECTIONS = [
    { title: 'Service', step: 0, rows: [['Service', 'service']] },
    { title: 'Pool', step: 1, rows: [['Property type', 'propertyType'], ['Pool size', 'poolSize'], ['Pool type', 'poolType'], ['Dimensions', 'dimensions'], ['Condition', 'condition'], ['Frequency', 'frequency']] },
    { title: 'Property', step: 2, rows: [['Property name', 'propertyName'], ['Address', 'address'], ['City / area', 'city'], ['Number of pools', 'pools'], ['Additional info', 'info']] },
    { title: 'Preferred date', step: 3, rows: [['Preferred date', 'date'], ['Alternative date', 'altDate'], ['Preferred time', 'time']] },
    { title: 'Contact', step: 4, rows: [['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'], ['Contact by', 'contactMethod'], ['Notes', 'notes']] }
  ];
  const fmtDate = (v) => {
    if (!v) return '';
    const [y, m, d] = v.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  };
  const display = (name) => {
    const v = val(name);
    if (name === 'date' || name === 'altDate') return fmtDate(v);
    return v;
  };

  function renderSummary() {
    summaryEl.innerHTML = '';
    SECTIONS.forEach((sec) => {
      const s = document.createElement('section');
      const h = document.createElement('h4');
      h.textContent = sec.title + ' ';
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.goto = sec.step;
      b.textContent = 'Edit';
      b.setAttribute('aria-label', `Edit ${sec.title.toLowerCase()}`);
      h.appendChild(b);
      const dl = document.createElement('dl');
      sec.rows.forEach(([label, name]) => {
        const v = display(name);
        if (!v) return;
        const dt = document.createElement('dt'); dt.textContent = label;
        const dd = document.createElement('dd'); dd.textContent = v;
        dl.append(dt, dd);
      });
      s.append(h, dl);
      summaryEl.appendChild(s);
    });
  }
  summaryEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-goto]');
    if (b) showStep(+b.dataset.goto, { focus: true, scroll: true });
  });

  function buildMessage() {
    const lines = [`Pool service request: ${CONFIG.businessName}`, ''];
    SECTIONS.forEach((sec) => {
      const rows = sec.rows.map(([label, name]) => [label, display(name)]).filter(([, v]) => v);
      if (!rows.length) return;
      lines.push(`*${sec.title}*`);
      rows.forEach(([l, v]) => lines.push(`${l}: ${v}`));
      lines.push('');
    });
    lines.push('I understand this is a request, not a confirmed booking. Please contact me to confirm availability and pricing.');
    return lines.join('\n');
  }

  const waUrl = (text) => {
    const num = (CONFIG.whatsappNumber || '').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  };
  const mailUrl = (text) => `mailto:${CONFIG.email}?subject=${encodeURIComponent(`Pool service request — ${val('name')}`)}&body=${encodeURIComponent(text)}`;

  let lastMessage = '';
  function openWa(url) {
    let w = null;
    try { w = window.open(url, '_blank'); } catch (_) { w = null; }
    if (w) { try { w.opener = null; } catch (_) {} }
    return w;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitting) return;
    for (let i = 0; i < panels.length - 1; i++) {
      if (!validateStep(i, false)) { showStep(i, { focus: false, scroll: true }); validateStep(i, true); return; }
    }
    submitting = true;
    const label = btnSubmit.innerHTML;
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Preparing…';

    lastMessage = buildMessage();
    const wa = waUrl(lastMessage);

    // Optional real backend: success is shown only after a 2xx response.
    if (CONFIG.bookingEndpoint) {
      try {
        const data = Object.fromEntries(new FormData(form).entries());
        const res = await fetch(CONFIG.bookingEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
        showHandoff({ sent: true, wa });
        return;
      } catch (err) {
        // fall through to the WhatsApp handoff, stating that the online send failed
        showHandoff({ sent: false, failed: true, wa, popup: openWa(wa) });
        return;
      } finally {
        btnSubmit.disabled = false; btnSubmit.innerHTML = label; submitting = false;
      }
    }

    const win = openWa(wa);
    showHandoff({ sent: false, wa, popup: win });
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = label;
    submitting = false;
  });

  function showHandoff({ sent, failed, wa, popup }) {
    const title = $('[data-handoff-title]');
    const text = $('[data-handoff-text]');
    if (sent) {
      title.textContent = 'Your request has been received.';
      text.textContent = 'Thank you. The team will review it and contact you to confirm availability and pricing.';
    } else {
      title.textContent = 'Your request is ready to send.';
      const blocked = !popup;
      text.textContent = (failed ? 'We could not send your request online. ' : '') +
        (blocked
          ? 'Your browser blocked WhatsApp from opening. Use the \u201cOpen WhatsApp\u201d button below to send your pre-filled request. '
          : 'We\u2019ve opened WhatsApp with your request pre-filled. ') +
        'Your request is only delivered once you press send in WhatsApp.';
      $('[data-wa-link]').textContent = blocked ? 'Open WhatsApp' : 'Open WhatsApp again';
    }
    $('[data-wa-link]').href = wa;
    $('[data-mail-link]').href = mailUrl(lastMessage);
    const notes = [];
    if (!CONFIG.whatsappNumber) notes.push('Demo setup: no WhatsApp business number is configured yet, so WhatsApp will ask you to choose a chat.');
    if (CONFIG.emailIsPlaceholder) notes.push(`The email address (${CONFIG.email}) is a placeholder and cannot receive mail.`);
    const cfg = $('[data-cfg-note]');
    cfg.textContent = notes.join(' ');
    cfg.hidden = !notes.length;
    form.hidden = true;
    progressWrap.hidden = true;
    if (progressBarWrap) progressBarWrap.hidden = true;
    handoff.hidden = false;
    handoff.focus({ preventScroll: true });
    const r = handoff.getBoundingClientRect();
    if (r.top < navH() || r.top > window.innerHeight * 0.6) scrollToEl($('.form-shell'));
  }

  $('[data-copy]').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const orig = btn.textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(lastMessage); ok = true; }
    catch (_) {
      const ta = document.createElement('textarea');
      ta.value = lastMessage; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (__) { ok = false; }
      ta.remove();
    }
    btn.textContent = ok ? 'Copied' : 'Copy failed — select manually';
    setTimeout(() => { btn.textContent = orig; }, 2200);
  });

  function resetForm() {
    form.reset();
    $$('.err', form).forEach((p) => { p.textContent = ''; });
    $$('[aria-invalid]', form).forEach((i) => i.removeAttribute('aria-invalid'));
    setMinDates();
    form.hidden = false;
    progressWrap.hidden = false;
    if (progressBarWrap) progressBarWrap.hidden = false;
    handoff.hidden = true;
    showStep(0, { focus: true });
  }
  $('[data-restart]').addEventListener('click', resetForm);

  function preselect(service, property) {
    if (!handoff.hidden) resetForm();
    if (service) {
      const r = $(`input[name="service"][data-key="${service}"]`, form);
      if (r) { r.checked = true; setError('service', ''); }
    }
    if (property) {
      const r = $(`input[name="propertyType"][data-key="${property}"]`, form);
      if (r) { r.checked = true; setError('propertyType', ''); }
    }
    showStep(0, { animate: false });
  }

  showStep(0, { animate: false });

  /* ---------- Footer CONFIG placeholders ---------- */
  const cfgMap = {
    whatsapp: CONFIG.whatsappNumber ? { href: `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, '')}`, text: 'WhatsApp' } : null,
    phone: CONFIG.phoneDisplay ? { href: `tel:${CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`, text: CONFIG.phoneDisplay } : null,
    email: CONFIG.email && !CONFIG.emailIsPlaceholder ? { href: `mailto:${CONFIG.email}`, text: CONFIG.email } : null,
    area: CONFIG.serviceArea ? { text: CONFIG.serviceArea } : null
  };
  const cfgPlaceholder = { whatsapp: 'WhatsApp number — to be added', phone: 'Phone — to be added', email: 'Email — to be added', area: 'Service area — to be added' };
  $$('[data-cfg]').forEach((el) => {
    const k = el.dataset.cfg;
    const c = cfgMap[k];
    if (c) {
      el.textContent = c.text;
      if (c.href && el.tagName === 'A') { el.href = c.href; if (k === 'whatsapp') { el.target = '_blank'; el.rel = 'noopener'; } }
    } else {
      el.textContent = cfgPlaceholder[k] || 'To be added';
      el.classList.add('is-placeholder');
      if (el.tagName === 'A') { el.removeAttribute('href'); el.setAttribute('aria-disabled', 'true'); }
    }
  });
  $$('[data-social]').forEach((el) => {
    const url = CONFIG.social[el.dataset.social];
    if (url) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; }
    else {
      el.classList.add('is-placeholder');
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
      el.title = 'Link to be added';
    }
  });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  if (!motion) return;

  /* ================= Motion ================= */

  // Split headings into words, keeping <em> intact
  function splitWords(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement('span');
          w.className = 'split-word';
          const inner = document.createElement('span');
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) splitWords(child);
    });
  }
  $$('[data-split]').forEach((h) => {
    if (!h.getAttribute('aria-label')) h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    splitWords(h);
    $$('.split-word', h).forEach((w) => w.setAttribute('aria-hidden', 'true'));
    gsap.from($$('.split-word > span', h), {
      yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.04,
      scrollTrigger: { trigger: h, start: 'top 88%' }
    });
  });

  // Hero: water rising
  const heroMedia = $('[data-hero-media]');
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  heroTl
    .fromTo(heroMedia, { clipPath: 'inset(0% 0% 100% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power3.inOut',
      onComplete: () => gsap.set(heroMedia, { clipPath: 'none' })
    })
    .fromTo($('img', heroMedia), { scale: 1.12 }, { scale: 1, duration: 2.4 }, 0)
    .to('[data-hero-line]', { y: 0, yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.7)
    .to('[data-hero-fade]', { opacity: 1, duration: 1, stagger: 0.08 }, 1.0);
  gsap.set('[data-hero-line]', { y: 0, yPercent: 110 });

  gsap.to($('img', heroMedia), {
    yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Fade-up batches
  ScrollTrigger.batch('[data-reveal], [data-anno], [data-step]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true })
  });

  // Details lines
  gsap.from('[data-dline]', {
    yPercent: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.14,
    scrollTrigger: { trigger: '#details', start: 'top 70%' }
  });

  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 961px)', mobile: '(max-width: 960px)' }, (ctx) => {
    const { desktop } = ctx.conditions;
    const amt = desktop ? 8 : 4;
    $$('[data-parallax-wrap]').forEach((wrap) => {
      const img = $('[data-parallax]', wrap);
      if (!img) return;
      gsap.fromTo(img, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    const line = $('[data-steps-line]');
    if (line) {
      gsap.fromTo(line, desktop ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 }, {
        scaleX: 1, scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-steps]', start: 'top 80%', end: 'bottom 60%', scrub: true }
      });
    }

    const finalImg = $('[data-final-media] img');
    if (finalImg) {
      gsap.fromTo(finalImg, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: '#final', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  });

  // Final CTA ripples: slow, gentle breathing
  $$('.final__ripples circle').forEach((c, i) => {
    gsap.fromTo(c, { scale: 0.94, opacity: 0.5, transformOrigin: '50% 50%' }, {
      scale: 1.06, opacity: 1, duration: 4 + i, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.6
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
