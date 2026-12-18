// Mobilā izvēlne
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Gads kājenē
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   CENU KALKULATORS — 46 konstrukciju sistēmas 7 grupās
   Visas summas EUR bez PVN.
   ========================================================= */
const CENAS = {
  bazesMaksa: 150,
  minimala: 250,
  diapazons: 0.10,

  objekts: {
    maja:    { nosaukums: 'Privātmāja', koef: 1.00 },
    paliga:  { nosaukums: 'Palīgēka',   koef: 0.80 },
    piebuve: { nosaukums: 'Piebūve',    koef: 1.10 },
  },

  // 120 m² 1 stāvs, plātne (×1,54), bloki (×1,00), koka sijas (×1,00), kopnes (×1,10) ≈ 660 € (590–720 €)
  daluLikmes: { pamati: 1.00, sienas: 0.95, parsegums: 0.65, jumts: 1.00 },

  sijasEurM: 2.0,
  parsedzesEurM: 2.0,
  razotajaBaze: 220,

  stavi:   { '1': 1.00, '1.5': 1.15, '2': 1.30 },
  pagrabs: { nav: 1.00, dalejs: 1.15, pilns: 1.25 },

  pamati: {
    lente_monolits: { nosaukums: 'Lentveida, monolītais betons',  koef: 1.40 },
    lente_fbs:      { nosaukums: 'Lentveida, FBS bloki',          koef: 1.30 },
    lente_veidni:   { nosaukums: 'Lentveida, nenoņemamie veidņi', koef: 1.50 },
    lente_dobie:    { nosaukums: 'Lentveida, dobie bloki',        koef: 1.30 },
    lente_pilnie:   { nosaukums: 'Lentveida, pilnie bloki',       koef: 1.35 },
    platnes:        { nosaukums: 'Plātnes',                       koef: 1.54 },
    punktveida:     { nosaukums: 'Punktveida',                    koef: 1.26 },
    palu:           { nosaukums: 'Pāļu',                          koef: 1.65 },
    mini_pali:      { nosaukums: 'Betona mini pāļi',              koef: 1.45 },
    skruvpali:      { nosaukums: 'Skrūvpāļu',                     koef: 1.40 },
  },

  sienas: {
    vieglbetons:        { nosaukums: 'Vieglbetona bloki',         koef: 1.00 },
    stavbuve:           { nosaukums: 'Koka stāvbūve',             koef: 0.95 },
    karkasa_paneli:     { nosaukums: 'Koka karkasa paneļi',       koef: 1.15 },
    kiegeli:            { nosaukums: 'Ķieģeļi',                   koef: 1.05 },
    clt:                { nosaukums: 'CLT',                       koef: 1.25 },
    betona_sendvics:    { nosaukums: 'Betona sendvičpaneļi',      koef: 1.30 },
    trisslanu_sendvics: { nosaukums: 'Trīsslāņu sendvičpaneļi',   koef: 1.35 },
    sip:                { nosaukums: 'SIP paneļi',                koef: 1.18 },
    monolitais:         { nosaukums: 'Monolītais betons',         koef: 1.20 },
    terauds:            { nosaukums: 'Tērauda konstrukcijas',     koef: 1.20 },
    stikls:             { nosaukums: 'Stikla sienas',             koef: 1.40 },
  },

  parsegums: {
    koka_sijas:    { nosaukums: 'Koka sijas',           koef: 1.00 },
    posi:          { nosaukums: 'POSI sijas',           koef: 1.10 },
    ibeam:         { nosaukums: 'I-beam sijas',         koef: 1.10 },
    limsijas:      { nosaukums: 'Līmsijas',             koef: 1.15 },
    clt:           { nosaukums: 'CLT paneļi',           koef: 1.30 },
    sip:           { nosaukums: 'SIP paneļi',           koef: 1.15 },
    dobie_paneli:  { nosaukums: 'Dobie betona paneļi',  koef: 1.20 },
    terauda_sijas: { nosaukums: 'Tērauda sijas',        koef: 1.20 },
    monolitais:    { nosaukums: 'Monolītais betons',    koef: 1.35 },
  },

  jumts: {
    koka_spares:        { nosaukums: 'Koka spāres',                               koef: 1.00 },
    koka_kopnes:        { nosaukums: 'Koka kopnes',                               koef: 1.10 },
    savietotais:        { nosaukums: 'Savietotais: spāres un tērauda sijas',      koef: 1.20 },
    plakanais:          { nosaukums: 'Plakanais: koka, tērauda vai POSI sijas',   koef: 1.15 },
    posi_joist:         { nosaukums: 'POSI joist sijas',                          koef: 1.12 },
    clt:                { nosaukums: 'CLT paneļi',                                koef: 1.30 },
    trisslanu_sendvics: { nosaukums: 'Trīsslāņu sendvičpaneļi',                   koef: 1.35 },
    sip:                { nosaukums: 'SIP paneļi',                                koef: 1.18 },
    stikla_jumts:       { nosaukums: 'Stikla jumts',                              koef: 1.45 },
  },

  sijas: {
    limsijas: { nosaukums: 'Līmsijas',      koef: 0.80 },
    terauds:  { nosaukums: 'Tērauda sijas', koef: 1.00 },
  },

  parsedzes: {
    gatava:   { nosaukums: 'Gatavā',   koef: 0.50 },
    monolita: { nosaukums: 'Monolītā', koef: 0.90 },
  },

  razotajs: {
    nav:             { nosaukums: 'Nav',                  koef: 0 },
    karkasa_paneli:  { nosaukums: 'Koka karkasa paneļi',  koef: 1.15 },
    clt:             { nosaukums: 'CLT paneļi',           koef: 1.25 },
    betona_sendvics: { nosaukums: 'Betona sendvičpaneļi', koef: 1.30 },
  },

  formati: {
    pdf:  { nosaukums: 'PDF',   koef: 0 },
    dwg:  { nosaukums: 'DWG',   koef: 0.05 },
    xlsx: { nosaukums: 'Excel', koef: 0.10 },
    ifc:  { nosaukums: 'IFC',   koef: 0.15 },
  },

  papildu: {
    mezgli:          { nosaukums: 'Mezglu aprēķini',  fiksets: 90 },
    terauds:         { nosaukums: 'Tērauda elementi', fiksets: 110 },
    bk:              { nosaukums: 'BK daļa (BIS)',    fiksets: 120 },
    autoruzraudziba: { nosaukums: 'Autoruzraudzība',  fiksets: 180 },
    steidz:          { nosaukums: 'Steidzami',        koef: 0.15 },
  },

  termins: { pamats: 1, m2NedelaI: 100, steidzamiDala: 0.6 },
};

const LABELS = {
  stavi:   { '1': '1 stāvs', '1.5': '1 + mansarda', '2': '2 stāvi' },
  pagrabs: { nav: 'Nav', dalejs: 'Daļējs', pilns: 'Pilns' },
};

const formNew = document.getElementById('calcFormNew');
const contactForm = document.getElementById('contactForm');
const area = document.getElementById('area');
const areaNum = document.getElementById('areaNum');
const areaOut = document.getElementById('areaOut');
const fmt = n => new Intl.NumberFormat('lv-LV').format(Math.round(n / 10) * 10);

let pedejaisAprekins = '';

function aprekinat() {
  const f = formNew.elements;
  const platiba = Math.max(20, Number(areaNum.value) || 20);
  const obj = CENAS.objekts[f.objekts.value];
  const pam = CENAS.pamati[f.pamati.value];
  const sien = CENAS.sienas[f.sienas.value];
  const pars = CENAS.parsegums[f.parsegums.value];
  const jumt = CENAS.jumts[f.jumts.value];
  const sijasTip = CENAS.sijas[f.sijas_veids.value];
  const sijasM = Math.max(0, Number(f.sijas_m.value) || 0);
  const parsTip = CENAS.parsedzes[f.pars_veids.value];
  const parsM = Math.max(0, Number(f.pars_m.value) || 0);
  const raz = CENAS.razotajs[f.razotajs.value];

  const L = CENAS.daluLikmes;
  const m2Likme = L.pamati * pam.koef + L.sienas * sien.koef + L.parsegums * pars.koef + L.jumts * jumt.koef;

  let cena = CENAS.bazesMaksa + platiba * m2Likme * obj.koef;
  cena *= CENAS.stavi[f.stavi.value] * CENAS.pagrabs[f.pagrabs.value];
  cena += sijasM * CENAS.sijasEurM * sijasTip.koef;
  cena += parsM * CENAS.parsedzesEurM * parsTip.koef;
  if (raz.koef > 0) cena += CENAS.razotajaBaze * raz.koef;

  const izveletieFormati = [];
  const izveletie = [];
  let papilduKoef = 0, papilduFiks = 0;

  for (const [key, p] of Object.entries(CENAS.formati)) {
    if (f[key].checked) {
      izveletieFormati.push(p.nosaukums);
      if (p.koef) papilduKoef += p.koef;
    }
  }
  for (const [key, p] of Object.entries(CENAS.papildu)) {
    if (f[key].checked) {
      izveletie.push(p.nosaukums);
      if (p.koef) papilduKoef += p.koef;
      if (p.fiksets) papilduFiks += p.fiksets;
    }
  }
  cena = Math.max(CENAS.minimala, cena * (1 + papilduKoef) + papilduFiks);

  const no = cena * (1 - CENAS.diapazons);
  const lidz = cena * (1 + CENAS.diapazons);

  let ned = (CENAS.termins.pamats + platiba * Number(f.stavi.value) / CENAS.termins.m2NedelaI) * 2;
  if (raz.koef > 0) ned += 1;
  if (f.steidz.checked) ned *= CENAS.termins.steidzamiDala;
  ned = Math.max(2, Math.ceil(ned));
  const nedTxt = `~${ned}–${ned + 1} nedēļas`;

  const rindas = [
    ['Objekts', obj.nosaukums],
    ['Laukums', `${platiba} m²`],
    ['Stāvi', LABELS.stavi[f.stavi.value]],
    ['Pagrabs', LABELS.pagrabs[f.pagrabs.value]],
    ['Pamati', pam.nosaukums],
    ['Sienas', sien.nosaukums],
    ['Pārsegums', pars.nosaukums],
    ['Jumts', jumt.nosaukums],
  ];
  if (sijasM > 0) rindas.push(['Sijas', `${sijasTip.nosaukums} (${sijasM} m)`]);
  if (parsM > 0) rindas.push(['Pārsedzes', `${parsTip.nosaukums} (${parsM} m)`]);
  if (raz.koef > 0) rindas.push(['Ražošana', raz.nosaukums]);
  if (izveletieFormati.length) rindas.push(['Formāti', izveletieFormati.join(', ')]);
  if (izveletie.length) rindas.push(['Papildu', izveletie.join(', ')]);

  document.getElementById('calcPrice').textContent = `${fmt(no)} – ${fmt(lidz)} €`;
  document.getElementById('calcTerm').textContent = nedTxt;
  document.getElementById('calcSummary').innerHTML =
    rindas.map(([k, val]) => `<li><span>${k}</span><span>${val}</span></li>`).join('');

  pedejaisAprekins =
    rindas.map(([k, val]) => `${k}: ${val}`).join('\n') +
    `\nKalkulatora cena: ${fmt(no)} – ${fmt(lidz)} € (bez PVN)\nTermiņš: ${nedTxt}`;

  const typeMap = { maja: 'Privātmāja', paliga: 'Pirts / garāža / nojume', piebuve: 'Piebūve' };
  contactForm.type.value = typeMap[f.objekts.value];
  contactForm.message.value = pedejaisAprekins;
  syncPakalpojumi();
}

// Divvirzienu sinhronizācija: Nodevums <-> Kalkulators
const serviceCards = document.querySelectorAll('.svc');
const calcToast = document.getElementById('calcToast');
const calcToastText = document.getElementById('calcToastText');
let toastTimer;

function syncPakalpojumi() {
  const f = formNew.elements;
  serviceCards.forEach(card => {
    let active = false;
    if (card.dataset.focus === 'pamati') active = true;
    else if (card.dataset.check) active = Boolean(f[card.dataset.check]?.checked);
    card.classList.toggle('active', active);
    card.setAttribute('aria-pressed', active);
  });
}

function showToast(msg) {
  const price = document.getElementById('calcPrice').textContent;
  calcToastText.textContent = `${msg} · ${price}`;
  calcToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => calcToast.classList.remove('show'), 5000);
}
calcToast.querySelector('a').addEventListener('click', () => calcToast.classList.remove('show'));

serviceCards.forEach(card => {
  const activate = () => {
    const f = formNew.elements;
    const title = card.querySelector('b')?.textContent || 'Nodevums';
    if (card.dataset.focus === 'pamati') {
      const fs = document.getElementById('fs-pamati');
      fs.scrollIntoView({ behavior: 'smooth', block: 'center' });
      fs.classList.remove('fs-flash');
      void fs.offsetWidth;
      fs.classList.add('fs-flash');
      return;
    }
    if (card.dataset.check) {
      const cb = f[card.dataset.check];
      if (cb) {
        cb.checked = !cb.checked;
        aprekinat();
        showToast(cb.checked ? `Pievienots: ${title}` : `Noņemts: ${title}`);
      }
    }
  };
  card.addEventListener('click', activate);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
  });
});

// Platības slīdnis, ievades lauks un ātrās pogas
function syncPresets(val) {
  document.querySelectorAll('.area-presets button').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.val) === Number(val));
  });
}
document.querySelectorAll('.area-presets button').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.val;
    area.value = val; areaNum.value = val; areaOut.textContent = val;
    syncPresets(val);
    aprekinat();
  });
});
area.addEventListener('input', () => { areaNum.value = area.value; areaOut.textContent = area.value; syncPresets(area.value); aprekinat(); });
areaNum.addEventListener('input', () => {
  const n = Number(areaNum.value) || 0;
  area.value = Math.min(Number(area.max), n);
  areaOut.textContent = n;
  syncPresets(n);
  aprekinat();
});
formNew.elements.sijas_m.addEventListener('input', aprekinat);
formNew.elements.pars_m.addEventListener('input', aprekinat);
formNew.addEventListener('change', aprekinat);
aprekinat();

// "Saņemt precīzu cenu" -> kontaktforma
document.getElementById('calcSend').addEventListener('click', () => {
  aprekinat();
  document.getElementById('kontakti').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => contactForm.project_name.focus({ preventScroll: true }), 600);
});

// Projektu lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbCap = document.getElementById('lightboxCap');
document.querySelectorAll('.project').forEach(card => {
  const img = card.querySelector('img');
  if (!img) return;
  card.addEventListener('click', () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    const title = card.querySelector('figcaption b')?.textContent || '';
    const sub = card.querySelector('figcaption span')?.textContent || '';
    lbCap.textContent = sub ? `${title} — ${sub}` : title;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  });
});
const closeLb = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
lb.querySelector('.lightbox-close').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

// Faila izvēle (līdz 5 MB)
const fileInput = document.getElementById('fileInput');
const fileLabel = document.getElementById('fileLabel');
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) { fileLabel.textContent = '+ Izvēlēties failu no datora vai telefona'; return; }
  const mb = file.size / (1024 * 1024);
  if (mb > 5) {
    fileLabel.textContent = '⚠ Fails lielāks par 5 MB — izvēlies mazāku vai ieliec saiti aprakstā';
    fileInput.value = '';
    return;
  }
  fileLabel.textContent = `✓ Pievienots: ${file.name} (${mb < 0.1 ? Math.round(file.size / 1024) + ' KB' : mb.toFixed(1) + ' MB'})`;
});

// Interaktīvais sadaļu palielināšanas slīdnis uz sadales joslām (datorā)
const zoomControllers = [];
document.querySelectorAll('.sec-break').forEach(brk => {
  const track = brk.querySelector('.sb-track');
  const handle = brk.querySelector('.sb-handle');
  const fill = brk.querySelector('.sb-fill');
  const pctEl = handle?.querySelector('em');
  const target = brk.nextElementSibling;
  if (!track || !handle || !target) return;

  const MAX_ZOOM = 1.25;
  let ratio = 0, zoomStartY = 0, dragging = false;

  const applyRatio = (r, animate = false) => {
    ratio = Math.max(0, Math.min(1, r));
    const maxPx = Math.max(1, track.clientWidth - handle.offsetWidth);
    const px = ratio * maxPx;
    track.classList.toggle('resetting', animate);
    target.classList.toggle('zoom-resetting', animate);
    handle.style.left = `${px}px`;
    fill.style.width = `${px + handle.offsetWidth / 2}px`;
    const z = 1 + ratio * (MAX_ZOOM - 1);
    target.style.zoom = z === 1 ? '' : z.toFixed(3);
    if (pctEl) pctEl.textContent = `${Math.round(z * 100)}%`;
  };

  const updateFromClientX = clientX => {
    const rect = track.getBoundingClientRect();
    const maxPx = Math.max(1, rect.width - handle.offsetWidth);
    applyRatio((clientX - rect.left - handle.offsetWidth / 2) / maxPx, false);
    zoomStartY = window.scrollY;
  };

  track.addEventListener('pointerdown', e => {
    if (window.innerWidth <= 768) return;
    dragging = true;
    track.classList.add('dragging');
    track.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  track.addEventListener('pointermove', e => { if (dragging) updateFromClientX(e.clientX); });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('dragging');
    zoomStartY = window.scrollY;
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  zoomControllers.push({ getRatio: () => ratio, getStartY: () => zoomStartY, reset: () => applyRatio(0, true) });
});

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  zoomControllers.forEach(c => { if (c.getRatio() > 0 && y > c.getStartY() + 100) c.reset(); });
}, { passive: true });

// Kontaktforma — FormSubmit (bez maksas, ar faila pielikumu tieši uz pieteikumi@bkprojekts.lv)
const formStatus = document.getElementById('formStatus');
const contactSubmit = document.getElementById('contactSubmit');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  if (f._honey?.value) return;

  const isLocal = location.protocol === 'file:';
  const hasFile = fileInput.files && fileInput.files.length > 0;
  const fullMessage =
    `PROJEKTS: ${f.project_name.value}\n` +
    (f.client_notes.value.trim() ? `\nKLIENTA APRAKSTS:\n${f.client_notes.value.trim()}\n` : '') +
    `\nKALKULATORA KOPSAVILKUMS:\n${f.message.value}`;

  contactSubmit.disabled = true;
  contactSubmit.textContent = 'Nosūta...';
  formStatus.classList.remove('err');
  formStatus.textContent = '';

  try {
    if (isLocal) {
      const subject = encodeURIComponent(`Būvkonstrukciju Projekts — ${f.project_name.value}`);
      const phoneLine = f.phone.value.trim() ? `\nTālrunis: ${f.phone.value.trim()}` : '';
      const body = encodeURIComponent(`Vārds: ${f.name.value}\nE-pasts: ${f.email.value}${phoneLine}\n\n${fullMessage}`);
      window.location.href = `mailto:pieteikumi@bkprojekts.lv?subject=${subject}&body=${body}`;
      formStatus.textContent = '✓ Atvērta e-pasta programma.';
      return;
    }

    const fd = new FormData();
    fd.append('_subject', `Būvkonstrukciju Projekts — ${f.project_name.value} (${f.type.value})`);
    fd.append('_captcha', 'false');
    fd.append('_template', 'table');
    fd.append('email', f.email.value.trim());
    fd.append('Projekts', f.project_name.value);
    fd.append('Vārds', f.name.value);
    if (f.phone.value.trim()) fd.append('Tālrunis', f.phone.value.trim());
    fd.append('Objekta veids', f.type.value);
    if (f.client_notes.value.trim()) fd.append('Klienta apraksts', f.client_notes.value.trim());
    fd.append('Kalkulators', f.message.value);
    if (hasFile) fd.append('attachment', fileInput.files[0]);

    const res = await fetch('https://formsubmit.co/ajax/pieteikumi@bkprojekts.lv', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    });
    const data = await res.json();
    if (res.ok && (data.success === 'true' || data.success === true)) {
      let autoSent = false;
      try {
        const autoRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: 'service_hk85ydh',
            template_id: 'template_ahkx2bs',
            user_id: 'EBUxRAChuGR5DcX1y',
            template_params: {
              to_email: f.email.value.trim(),
              client_name: f.name.value.trim() || 'klient',
              project_name: f.project_name.value.trim() || 'Jūsu projekts',
            },
          }),
        });
        autoSent = autoRes.ok;
      } catch {}

      formStatus.textContent = autoSent
        ? '✓ Pieprasījums saņemts! Apstiprinājums nosūtīts uz Tavu e-pastu — atbildēsim 1–2 darba dienu laikā.'
        : '✓ Pieprasījums saņemts! Atbildēsim 1–2 darba dienu laikā.';
      f.project_name.value = '';
      f.name.value = '';
      f.email.value = '';
      f.phone.value = '';
      f.client_notes.value = '';
      fileInput.value = '';
      fileLabel.textContent = '+ Izvēlēties failu no datora vai telefona';
    } else {
      throw new Error(data.message || 'Kļūda');
    }
  } catch {
    formStatus.classList.add('err');
    formStatus.textContent = 'Neizdevās nosūtīt. Raksti tieši uz pieteikumi@bkprojekts.lv.';
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.textContent = 'Nosūtīt pieprasījumu →';
  }
});
