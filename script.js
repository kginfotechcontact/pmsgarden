/* Paste the deployed Google Apps Script Web App /exec URL below.
   See README.md for setup. Never put the spreadsheet ID in this file. */
const PMS_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbyp_T-C3F_z4tKX4jKW12qMknGj-dacsFawlyHCHoa0W-q3cHP4jUkWgnTXO7Ybuaa2ww/exec',
  offers: [
    { title: 'Gold Offer', detail: 'Enquire for details', metal: 'gold' },
    { title: 'Silver Offer', detail: 'Enquire for details', metal: 'silver' },
    { title: '100 Grams Silver', detail: 'Spot Booking Offer', metal: 'silver' }
  ]
};

const paths = {
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3"/>',
  phone: '<path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>', down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 11.5 2.5 2.5 4.5-5"/>',
  entrance: '<path d="M3 21 8 3m13 18L16 3M12 4v3m0 3v4m0 3v4"/>',
  road: '<path d="m3 20 5-16m13 16L16 4M12 3v4m0 3v4m0 3v4"/>',
  utilities: '<path d="m13 2-8 12h6l-1 8 9-13h-6l1-7Z"/>',
  plot: '<path d="m3 7 6-4 12 5-6 5L3 7Zm0 0v10l12 5 6-5V8m-6 5v9M9 4v7"/>',
  tree: '<path d="m12 2-6 8h3l-5 7h16l-5-7h3l-6-8Zm0 15v5"/>',
  home: '<path d="m3 11 9-8 9 8M5 10v11h14V10m-10 11v-7h6v7"/>',
  water: '<path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  light: '<path d="M7 22h10M12 22V5c0-2 2-3 4-3h3m-4 3h6m-4 3 1 2m3-2-1 2"/>',
  school: '<path d="m2 9 10-6 10 6-10 6L2 9Zm4 3v6c4 3 8 3 12 0v-6m4-3v7"/>',
  hospital: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v8m-4-4h8"/>',
  bank: '<path d="m2 9 10-6 10 6H2Zm2 11h16M6 11v7m6-7v7m6-7v7M2 22h20"/>',
  company: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2m-6 6v-4h4v4"/>',
  navigation: '<path d="m3 10 18-7-7 18-3-8-8-3Z"/>',
  whatsapp: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.5-4.8a8.5 8.5 0 1 1 16-4.2Z"/><path d="M8.4 7.5c.5-.5 1.1-.4 1.4.2l1 2-1 1.1c.8 1.6 1.9 2.7 3.5 3.5l1.1-1 2 1c.6.3.7.9.2 1.4-.7.8-1.5 1-2.5.7-3.3-1-6.1-3.8-6.9-6.7-.2-.9.3-1.7 1.2-2.2Z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>'
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); el.classList.add('icon'); });
const cards = (target, items, kind) => {
  const root = document.querySelector(target);
  items.forEach(([title, detail, symbol], index) => {
    const article = document.createElement('article');
    article.className = `${kind}-card`;
    article.innerHTML = `<span class="card-icon">${icon(symbol)}</span><div><h3>${title}</h3>${detail ? `<p>${detail}</p>` : ''}</div>${kind === 'highlight' ? `<span class="card-number">${String(index + 1).padStart(2, '0')}</span>` : ''}`;
    root.append(article);
  });
};
cards('#about-points', [['Planned Residential Plots','','plot'],['Convenient Location','','pin'],['Family-Friendly Surroundings','','home']], 'about-point');
cards('#highlight-grid', [
  ['DTCP Approved','DTCP approval information for the residential project.','shield'],
  ['72 FT Wide State Highway','Convenient access from a wide state highway.','road'],
  ['40 FT Entrance Road','Spacious entrance access to the project.','entrance'],
  ['27 FT & 23 FT Internal Roads','Planned internal road infrastructure.','road'],
  ['3–5 Cent Plot Options','Multiple residential plot size options.','plot'],
  ['EB Electricity','Electricity infrastructure facility.','utilities'],
  ['Water Facility','Water infrastructure provision.','water'],
  ['Street Lights','Street lighting infrastructure.','light']
], 'highlight');
cards('#trust-grid', [
  ['DTCP Approval Information','','shield'],['Planned Road Infrastructure','','road'],['Convenient Location','','pin'],
  ['Essential Infrastructure','','utilities'],['Multiple Plot Size Options','','plot'],['Personalised Site Visit Assistance','','calendar']
], 'trust');
const amenities = [
  ['Wide entrance road','40 FT entrance access','entrance'],['Internal roads','27 FT & 23 FT roads','road'],
  ['Electricity facilities','EB electricity provision','utilities'],['Water facilities','Water provision','water'],
  ['Street lighting','Street lights','light'],['Residential plot layout','3–5 cent plot options','plot'],['Green surroundings','Pollachi regional landscape','tree']
];
const illustrations = {
  entrance: '<path d="M20 95 90 23h60l70 72M54 95l49-72m83 72-49-72M120 31v10m0 10v14m0 11v12M12 79l29-22m158 0 29 22"/>',
  road: '<path d="M15 95 87 39h48l91-24M43 95l55-46h42l86-20M92 95l24-32 34-13m-25 8 10-5m13-5 11-4m-38 37 8-10M15 73l55-41h36"/>',
  utilities: '<path d="M83 94V23m-22 8h44M68 31v9m30-9v9m-32-5c-17 10-33 11-51 9m84-9c30 14 66 12 124 3M157 94V40m-14 5h29m-24 0v7m19-7v7M64 94h38m41 0h29"/>',
  water: '<path d="M18 70h63V46h64v24h76v20h-96V66H101v24H18Zm63-24h64m-54-9v18m44-18v18M160 29c0 0-12 13-12 20a12 12 0 0 0 24 0c0-7-12-20-12-20Z"/>',
  light: '<path d="M83 95V34q0-12 15-12h26l10 8H99m-27 65h23m8-56-5 10m18-10 5 10m-12-10v12M27 95V60q0-8 9-8h15l7 6H37m145 37V57q0-9 11-9h15l8 7h-25"/>',
  plot: '<path d="m16 71 102-50 105 39-103 38L16 71Zm34-17 105 32m-71-49 106 32m-141 17 105-51m-69 61 102-48M16 71v9l104 29 103-39V60m-103 38v11"/>'
};
function illustration(symbol) {
  return `<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="translate(0 5)">${illustrations[symbol] || ''}</g></svg>`;
}
const amenityGrid = document.querySelector('#amenity-grid');
amenities.forEach(([title, detail, symbol], index) => {
  const item = document.createElement('article');
  item.className = `amenity-card amenity-${index}`;
  const visual = index === 6 ? '<img src="./assets/pollachi.webp" alt="Green fields in the Pollachi region" loading="lazy">' : `<div class="amenity-art" aria-hidden="true">${illustration(symbol)}</div>`;
  item.innerHTML = `${visual}<div class="amenity-caption"><h3>${title}</h3><p>${detail}</p></div>`;
  amenityGrid.append(item);
});
const categories = document.querySelector('#location-categories');
[['Schools','school'],['Colleges','school'],['Hospitals','hospital'],['Banks','bank'],['Companies','company'],['Kerala Road Connectivity','road']].forEach(([label, symbol]) => {
  const item = document.createElement('div');
  item.innerHTML = `${icon(symbol)}<span>${label}</span>`;
  categories.append(item);
});
const offerRoot = document.querySelector('#offer-details');
PMS_CONFIG.offers.forEach(({ title, detail, metal }) => {
  const item = document.createElement('div');
  item.className = `offer-item ${metal === 'gold' ? 'metal-gold' : 'metal-silver'}`;
  const badge = document.createElement('span'); badge.className = 'metal-disc'; badge.textContent = metal === 'gold' ? 'Au' : 'Ag';
  const copy = document.createElement('div');
  const heading = document.createElement('h3'); heading.textContent = title;
  const text = document.createElement('p'); text.textContent = detail;
  copy.append(heading, text); item.append(badge, copy); offerRoot.append(item);
});

const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu() { mobileNav.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); }
toggle.addEventListener('click', () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening; toggle.setAttribute('aria-expanded', String(opening));
  toggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
});
mobileNav.querySelectorAll('a,button').forEach(el => el.addEventListener('click', closeMenu));
window.matchMedia('(min-width: 1100px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

const dialog = document.querySelector('#visit-dialog');
let opener;
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  opener = button; closeMenu(); dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (opener && opener.getClientRects().length) opener.focus(); else toggle.focus(); });
document.querySelector('[data-offer]').addEventListener('click', () => {
  const form = document.querySelector('#contact-form');
  form.elements.message.value = 'I would like to enquire about the booking offers.';
  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  form.elements.name.focus({ preventScroll: true });
});
const dateField = document.querySelector('#visit-form [name=date]');
function indiaDate() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const value = type => parts.find(part => part.type === type).value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}
dateField.min = indiaDate();
function normalPhone(value) { return value.trim().replace(/[\s()-]/g, '').replace(/^\+91/, ''); }

function newRequestId() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
}

// ContentService redirects its output. A script callback reads only the receipt,
// allowing a file:// page to verify the write without reading an opaque POST.
function readReceipt(id) {
  return new Promise(resolve => {
    const callback = 'pmsReceipt' + id;
    const url = new URL(PMS_CONFIG.endpoint);
    url.searchParams.set('receipt', id);
    url.searchParams.set('callback', callback);
    url.searchParams.set('_', String(Date.now()));
    const script = document.createElement('script');
    let timer;
    function finish(status) {
      clearTimeout(timer);
      script.remove();
      delete window[callback];
      resolve(status);
    }
    window[callback] = result => finish(result && result.status);
    script.onerror = () => finish('pending');
    timer = setTimeout(() => finish('pending'), 8000);
    script.src = url.href;
    document.head.append(script);
  });
}

async function waitForReceipt(id) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const status = await readReceipt(id);
    if (status === 'saved' || status === 'rejected') return status;
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  return 'unknown';
}

function bindForm(form, type) {
  const phone = form.elements.phone;
  let pending = null;
  phone.addEventListener('input', () => phone.setCustomValidity(''));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const normalized = normalPhone(phone.value);
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      phone.setCustomValidity('Enter a valid 10-digit Indian mobile number.'); phone.reportValidity(); return;
    }
    const status = form.querySelector('.form-status');
    const button = form.querySelector('[type=submit]');
    if (!PMS_CONFIG.endpoint.trim()) {
      status.className = 'form-status error';
      status.textContent = 'Online enquiries are not configured yet. Please call 9842908429 or contact us on WhatsApp.';
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    data.type = type; data.phone = normalized;
    if (!data.name.trim()) {
      form.elements.name.setCustomValidity('Please enter your name.');
      form.elements.name.reportValidity(); return;
    }
    const payload = JSON.stringify(data);
    button.disabled = true; form.setAttribute('aria-busy', 'true');
    status.className = 'form-status'; status.textContent = 'Sending and verifying your enquiry…';
    try {
      if (!pending || pending.payload !== payload) pending = { id: newRequestId(), payload };
      const body = new URLSearchParams({ requestId: pending.id, payload });
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      try {
        await fetch(PMS_CONFIG.endpoint, { method: 'POST', mode: 'no-cors', body, signal: controller.signal });
      } catch (error) {
        // A network error can occur after the write. Check the receipt anyway.
      } finally {
        clearTimeout(timeout);
      }
      const receipt = await waitForReceipt(pending.id);
      if (receipt === 'rejected') {
        pending = null;
        status.className = 'form-status error';
        status.textContent = 'The details could not be accepted. Please check the form and try again.';
      } else if (receipt === 'saved') {
        pending = null; form.reset(); status.className = 'form-status success';
        status.innerHTML = (type === 'visit'
          ? '<strong>Thank You! Your Free Site Visit Request Has Been Submitted Successfully.</strong><br>Our PMS GARDEN team will contact you shortly. '
          : '<strong>Your enquiry has been submitted successfully.</strong> ') +
          '<a href="https://wa.me/919842908429" target="_blank" rel="noopener">Contact us on WhatsApp</a>.';
      } else {
        status.className = 'form-status error';
        status.textContent = 'We could not verify the submission. Your details remain here. Retry to check the same request, or call 9842908429.';
      }
    } catch (error) {
      status.className = 'form-status error'; status.textContent = 'We could not verify your enquiry. Please try again or call 9842908429.';
    } finally { button.disabled = false; form.removeAttribute('aria-busy'); }
  });
  form.elements.name.addEventListener('input', () => form.elements.name.setCustomValidity(''));
}
bindForm(document.querySelector('#visit-form'), 'visit');
bindForm(document.querySelector('#contact-form'), 'contact');

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
function updateNav() {
  const position = window.scrollY + 140;
  let current = 0;
  sections.forEach((section, index) => { if (section && section.offsetTop <= position) current = index; });
  navLinks.forEach((link, index) => { link.classList.toggle('active', index === current); if (index === current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', updateNav, { passive: true }); updateNav();

// Reveal sections as they enter view. Content remains visible without this API
// or when the visitor prefers reduced motion.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('main > .section, main > .visit-section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}


