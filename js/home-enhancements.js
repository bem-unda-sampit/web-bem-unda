(function () {
  'use strict';

  // Marquee Divisi mulus
  const marquee = document.getElementById('divisi-marquee');
  if (marquee) marquee.insertAdjacentHTML('beforeend', marquee.innerHTML);

  // Statistik otomatis dari DATA
  if (typeof DATA !== 'undefined') {
    const totalMhs = (DATA.iuranPerKelas || []).reduce((s, k) => s + (Number(k.mahasiswa) || 0), 0);
    const elMhs = document.getElementById('metric-mahasiswa');
    const elKelas = document.getElementById('metric-kelas');
    const elAgenda = document.getElementById('metric-agenda');
    if (elMhs) elMhs.textContent = totalMhs.toLocaleString('id-ID');
    if (elKelas) elKelas.textContent = String((DATA.iuranPerKelas || []).length);
    if (elAgenda) elAgenda.textContent = String((DATA.kegiatan || []).length);
  }

  // Flip-page Sambutan Kabinet
  const cards = Array.from(document.querySelectorAll('.speech-card'));
  const counter = document.getElementById('speech-counter');
  let idx = 0;
  const showSpeech = (n) => {
    if (!cards.length) return;
    idx = (n + cards.length) % cards.length;
    cards.forEach((c, i) => { c.hidden = i !== idx; });
    if (counter) counter.textContent = `${idx + 1} / ${cards.length}`;
  };
  document.getElementById('speech-prev')?.addEventListener('click', () => showSpeech(idx - 1));
  document.getElementById('speech-next')?.addEventListener('click', () => showSpeech(idx + 1));

  // Tab Identitas & salin HEX
  document.querySelectorAll('.identity-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.identity-tab').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        const panel = document.getElementById(b.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
    });
  });
  document.querySelectorAll('[data-copy-hex]').forEach((el) => {
    el.addEventListener('click', () => navigator.clipboard?.writeText(el.dataset.copyHex));
  });

  // Kalender interaktif dari DATA.kegiatan
  const calGrid = document.getElementById('calendar-grid');
  if (calGrid && typeof DATA !== 'undefined' && Array.isArray(DATA.kegiatan)) {
    const byDate = {};
    DATA.kegiatan.forEach((ev) => {
      if (ev.tanggal) (byDate[ev.tanggal] = byDate[ev.tanggal] || []).push(ev);
    });
    const dates = Object.keys(byDate).sort();
    let selected = dates[dates.length - 1] || '2026-12-06';
    const [y0, m0] = selected.split('-').map(Number);
    let viewY = y0, viewM = m0 - 1;

    const renderDetail = (iso) => {
      const lbl = document.getElementById('calendar-detail-date');
      const list = document.getElementById('calendar-detail-list');
      if (lbl) lbl.textContent = iso;
      if (!list) return;
      const items = byDate[iso] || [];
      list.innerHTML = items.length
        ? items.map((ev) => `<div class="calendar-event-item"><strong>${ev.status}</strong><p>${ev.nama}</p></div>`).join('')
        : '<p class="calendar-empty">Tidak ada agenda pada tanggal ini.</p>';
    };

    const renderCal = () => {
      const title = document.getElementById('calendar-month-label');
      if (title) title.textContent = `${viewY}-${String(viewM + 1).padStart(2, '0')}`;
      calGrid.innerHTML = '';
      const first = new Date(viewY, viewM, 1).getDay();
      const total = new Date(viewY, viewM + 1, 0).getDate();
      for (let i = 0; i < first; i++) calGrid.innerHTML += '<div class="calendar-day is-outside"></div>';
      for (let d = 1; d <= total; d++) {
        const iso = `${viewY}-${String(viewM + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar-day' + (byDate[iso] ? ' has-event' : '') + (iso === selected ? ' is-selected' : '');
        btn.textContent = String(d);
        btn.addEventListener('click', () => { selected = iso; renderCal(); renderDetail(iso); });
        calGrid.appendChild(btn);
      }
    };

    document.getElementById('calendar-prev')?.addEventListener('click', () => { viewM--; if (viewM < 0) { viewM = 11; viewY--; } renderCal(); });
    document.getElementById('calendar-next')?.addEventListener('click', () => { viewM++; if (viewM > 11) { viewM = 0; viewY++; } renderCal(); });
    renderCal();
    renderDetail(selected);
  }

  // Lightbox galeri
  const modal = document.getElementById('lightbox');
  const modalImg = document.getElementById('lightbox-img');
  const modalCap = document.getElementById('lightbox-caption');
  document.querySelectorAll('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (!img || !modal || !modalImg) return;
      modalImg.src = img.src;
      if (modalCap) modalCap.textContent = img.alt;
      modal.classList.add('is-open');
    });
  });
  document.getElementById('lightbox-close')?.addEventListener('click', () => modal?.classList.remove('is-open'));
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });
})();