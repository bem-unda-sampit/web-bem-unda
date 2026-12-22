/* ==========================================================================
   BEM UNDA — KABINET KITA
   Script Utama: Membaca variabel DATA dari data.js + Animasi Interaktif
   ========================================================================== */

(function () {
  'use strict';

  const rupiahFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  });

  const NAMA_BULAN = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Utilitas ---------- */

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(angka) {
    return rupiahFormatter.format(angka);
  }

  function formatNilaiKeuangan(nilai) {
    if (nilai === null || nilai === undefined) {
      return '<span class="badge-belum">Belum dilaporkan</span>';
    }
    return formatRupiah(nilai);
  }

  function formatMutasiKas(nilai) {
    if (nilai === null || nilai === undefined) {
      return '-';
    }
    return formatRupiah(nilai);
  }

  function formatTanggalKas(tanggal) {
    if (!tanggal) {
      return '<span class="badge-belum">Belum dilaporkan</span>';
    }
    return escapeHtml(tanggal);
  }

  function setText(id, teks) {
    const el = document.getElementById(id);
    if (el) el.textContent = teks;
  }

  function animateNumber(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    if (REDUCE_MOTION || typeof target !== 'number') {
      el.textContent = String(target);
      return;
    }

    const durasi = 900;
    const mulai = performance.now();

    function frame(sekarang) {
      const progres = Math.min((sekarang - mulai) / durasi, 1);
      const eased = 1 - Math.pow(1 - progres, 3);
      el.textContent = String(Math.round(eased * target));
      if (progres < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(frame);
  }

  function ambilSaldoTerakhir(daftar) {
    if (!Array.isArray(daftar) || daftar.length === 0) return null;
    const terakhir = daftar[daftar.length - 1];
    return typeof terakhir.saldo === 'number' ? terakhir.saldo : null;
  }

  function ekstrakBulanTahun(tanggalTeks) {
    if (!tanggalTeks) return '';
    const bagian = tanggalTeks.trim().split(/\s+/);
    if (bagian.length >= 3) {
      return bagian.slice(1).join(' ');
    }
    return tanggalTeks.trim();
  }

  /* ---------- Fitur Interaktif: Scroll Progress, Tilt, Navbar, Reveal ---------- */

  function initScrollProgress() {
    if (REDUCE_MOTION) return;
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const persen = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = persen + '%';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initHeroCardTilt() {
    if (REDUCE_MOTION) return;
    const card = document.querySelector('.hero-card');
    if (!card) return;

    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 8).toFixed(2);
      const rotateY = (x * 8).toFixed(2);
      card.style.transform = 'perspective(700px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  }

  function initNavbar() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    function tutupMenu() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      const terbuka = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(terbuka));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', tutupMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') tutupMenu();
    });
  }

  function initReveal() {
    const elemen = document.querySelectorAll('.reveal');
    if (!elemen.length) return;

    if (REDUCE_MOTION || !('IntersectionObserver' in window)) {
      elemen.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.querySelectorAll('.misi-list, .program-grid, .activity-preview-list').forEach(function (parent) {
      parent.querySelectorAll('.reveal').forEach(function (child, idx) {
        child.style.transitionDelay = Math.min(idx * 75, 350) + 'ms';
      });
    });

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    elemen.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Halaman 1: Beranda (index.html) ---------- */

  function initHomePage() {
    setText('hero-tagline', DATA.tagline);
    setText('hero-diperbarui', DATA.diperbarui);

    const jumlahSelesai = DATA.kegiatan.filter(function (k) { return k.status === 'selesai'; }).length;
    const jumlahRencana = DATA.kegiatan.filter(function (k) { return k.status === 'rencana'; }).length;

    animateNumber('stat-program', DATA.program.length);
    animateNumber('stat-kegiatan-selesai', jumlahSelesai);
    animateNumber('stat-kegiatan-rencana', jumlahRencana);
    animateNumber('stat-pengajuan', DATA.keuangan.length);

    // Visi & Misi
    setText('visi-text', DATA.visi);
    const misiList = document.getElementById('misi-list');
    if (misiList) {
      misiList.innerHTML = DATA.misi.map(function (teks, idx) {
        const nomor = String(idx + 1).padStart(2, '0');
        return (
          '<li class="misi-item reveal">' +
            '<span class="misi-num">' + nomor + '</span>' +
            '<p class="misi-text">' + escapeHtml(teks) + '</p>' +
          '</li>'
        );
      }).join('');
    }

    // Lima Program Kerja
    const programGrid = document.getElementById('program-grid');
    if (programGrid) {
      programGrid.innerHTML = DATA.program.map(function (prog, idx) {
        const nomor = String(idx + 1).padStart(2, '0');
        return (
          '<article class="program-card reveal">' +
            '<span class="program-index">PROGRAM ' + nomor + '</span>' +
            '<h3 class="program-name">' + escapeHtml(prog.nama) + '</h3>' +
            '<p class="program-sub">' + escapeHtml(prog.subjudul) + '</p>' +
            '<p class="program-desc">' + escapeHtml(prog.deskripsi) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    // Ringkasan Keuangan
    let totalDisetujui = 0;
    let totalRealisasi = 0;
    DATA.keuangan.forEach(function (item) {
      if (typeof item.disetujui === 'number') totalDisetujui += item.disetujui;
      if (typeof item.realisasi === 'number') totalRealisasi += item.realisasi;
    });

    const saldoBendahara = ambilSaldoTerakhir(DATA.kasBendahara);
    const saldoRekening = ambilSaldoTerakhir(DATA.kasRekening);

    setText('home-total-disetujui', formatRupiah(totalDisetujui));
    setText('home-jumlah-pengajuan', 'Dari ' + DATA.keuangan.length + ' pengajuan yang tercatat.');
    setText('home-total-realisasi', formatRupiah(totalRealisasi));
    setText('home-saldo-bendahara', saldoBendahara !== null ? formatRupiah(saldoBendahara) : 'Belum dilaporkan');
    setText('home-saldo-rekening', saldoRekening !== null ? formatRupiah(saldoRekening) : 'Belum dilaporkan');

    // Kegiatan Terbaru (4 terakhir selesai + 2 rencana terdekat)
    const daftarTerbaru = document.getElementById('kegiatan-terbaru-list');
    if (daftarTerbaru) {
      const selesai = DATA.kegiatan.filter(function (k) { return k.status === 'selesai'; }).slice(-4).reverse();
      const rencana = DATA.kegiatan.filter(function (k) { return k.status === 'rencana'; }).slice(0, 2);
      const gabungan = selesai.concat(rencana);

      daftarTerbaru.innerHTML = gabungan.map(function (k) {
        const labelStatus = k.status === 'selesai' ? 'Sudah terlaksana' : 'Rencana';
        const kelasStatus = k.status === 'selesai' ? 'status-badge--selesai' : 'status-badge--rencana';
        const tanggalTampil = (!k.tanggal && k.tanggalTeks === 'Tanggal belum diisi')
          ? 'Belum dilaporkan'
          : k.tanggalTeks;

        return (
          '<article class="activity-card reveal">' +
            '<div class="activity-card-meta">' +
              '<span class="activity-date">' + escapeHtml(tanggalTampil) + '</span>' +
              '<span class="status-badge ' + kelasStatus + '">' + labelStatus + '</span>' +
            '</div>' +
            '<h3 class="activity-name">' + escapeHtml(k.nama) + '</h3>' +
          '</article>'
        );
      }).join('');
    }

    initHeroCardTilt();
  }

  /* ---------- Halaman 2: Laporan Keuangan (keuangan.html) ---------- */

  function renderBukuKas(tbodyId, daftar) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    if (!daftar.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-state">Belum ada data transaksi.</td></tr>';
      return;
    }

    tbody.innerHTML = daftar.map(function (row) {
      const kelasSaldo = typeof row.saldo === 'number' && row.saldo < 0 ? 'num-col val-neg' : 'num-col';
      const saldoHtml = row.saldo === null || row.saldo === undefined
        ? '<span class="badge-belum">Belum dilaporkan</span>'
        : formatRupiah(row.saldo);

      return (
        '<tr>' +
          '<td data-label="Tanggal">' + formatTanggalKas(row.tanggal) + '</td>' +
          '<td data-label="Keterangan">' + escapeHtml(row.keterangan) + '</td>' +
          '<td data-label="Masuk" class="num-col ' + (row.masuk !== null ? 'val-in' : '') + '">' + formatMutasiKas(row.masuk) + '</td>' +
          '<td data-label="Keluar" class="num-col ' + (row.keluar !== null ? 'val-out' : '') + '">' + formatMutasiKas(row.keluar) + '</td>' +
          '<td data-label="Saldo" class="' + kelasSaldo + '">' + saldoHtml + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function initKeuanganPage() {
    setText('keu-diperbarui', DATA.diperbarui);

    let totalDisetujui = 0;
    let totalRealisasi = 0;
    let jumlahTerlapor = 0;

    DATA.keuangan.forEach(function (item) {
      if (typeof item.disetujui === 'number') totalDisetujui += item.disetujui;
      if (typeof item.realisasi === 'number') {
        totalRealisasi += item.realisasi;
        jumlahTerlapor += 1;
      }
    });

    setText('keu-total-disetujui', formatRupiah(totalDisetujui));
    setText('keu-total-realisasi', formatRupiah(totalRealisasi));
    setText(
      'keu-catatan-realisasi',
      'Hanya menjumlahkan ' + jumlahTerlapor + ' dari ' + DATA.keuangan.length + ' pengajuan yang sudah dilaporkan.'
    );
    setText('keu-jumlah-pengajuan', DATA.keuangan.length + ' Pengajuan');

    const selectKategori = document.getElementById('filter-kategori');
    const selectBulan = document.getElementById('filter-bulan');
    const inputCari = document.getElementById('filter-search-keuangan');
    const tbodyKeuangan = document.getElementById('tbody-keuangan');
    const metaEl = document.getElementById('keu-results-meta');

    const kategoriUnik = [];
    const bulanUnik = [];

    DATA.keuangan.forEach(function (item) {
      if (item.kategori && kategoriUnik.indexOf(item.kategori) === -1) {
        kategoriUnik.push(item.kategori);
      }
      const bulan = ekstrakBulanTahun(item.tanggal);
      if (bulan && bulanUnik.indexOf(bulan) === -1) {
        bulanUnik.push(bulan);
      }
    });

    if (selectKategori) {
      kategoriUnik.forEach(function (kat) {
        const opt = document.createElement('option');
        opt.value = kat;
        opt.textContent = kat;
        selectKategori.appendChild(opt);
      });
    }

    if (selectBulan) {
      bulanUnik.forEach(function (bln) {
        const opt = document.createElement('option');
        opt.value = bln;
        opt.textContent = bln;
        selectBulan.appendChild(opt);
      });
    }

    function renderTabelKeuangan() {
      if (!tbodyKeuangan) return;
      const kata = (inputCari ? inputCari.value : '').trim().toLowerCase();
      const katDipilih = selectKategori ? selectKategori.value : '';
      const blnDipilih = selectBulan ? selectBulan.value : '';

      const hasil = DATA.keuangan.filter(function (item) {
        if (katDipilih && item.kategori !== katDipilih) return false;
        if (blnDipilih && ekstrakBulanTahun(item.tanggal) !== blnDipilih) return false;

        if (kata) {
          const sumberTeks = (item.sumber || []).map(function (s) { return s.nama; }).join(' ');
          const teksGabung = [
            item.keterangan,
            item.kategori,
            item.tanggal,
            sumberTeks
          ].join(' ').toLowerCase();
          if (teksGabung.indexOf(kata) === -1) return false;
        }
        return true;
      });

      if (metaEl) {
        metaEl.textContent = 'Menampilkan ' + hasil.length + ' dari ' + DATA.keuangan.length + ' pengajuan anggaran.';
      }

      if (!hasil.length) {
        tbodyKeuangan.innerHTML = '<tr><td colspan="11" class="empty-state">Tidak ada pengajuan yang sesuai dengan filter.</td></tr>';
        return;
      }

      tbodyKeuangan.innerHTML = hasil.map(function (item) {
        const sumberHtml = (item.sumber && item.sumber.length)
          ? '<ul class="sumber-list">' + item.sumber.map(function (s) {
              return '<li class="sumber-item"><strong>' + escapeHtml(s.nama) + ':</strong> ' + formatRupiah(s.jumlah) + '</li>';
            }).join('') + '</ul>'
          : '<span class="badge-belum">Belum dilaporkan</span>';

        function buatTombolDoc(dok, label, kelas) {
          if (!dok || !dok.teks) return '';
          if (dok.url && dok.url.startsWith('http')) {
            return '<a href="' + escapeHtml(dok.url) + '" target="_blank" rel="noopener noreferrer" class="doc-btn ' + kelas + '" title="' + escapeHtml(dok.teks) + '">' + label + ' ↗</a>';
          }
          return '<span class="doc-btn doc-btn--disabled" title="Link belum ditambahkan: ' + escapeHtml(dok.teks) + '">' + label + '</span>';
        }

        const docHtml = buatTombolDoc(item.proposal, 'Proposal', 'doc-btn--proposal') +
                        buatTombolDoc(item.lpj, 'LPJ', 'doc-btn--lpj');

        return (
          '<tr>' +
            '<td data-label="No">' + escapeHtml(item.no) + '</td>' +
            '<td data-label="Tanggal">' + formatTanggalKas(item.tanggal) + '</td>' +
            '<td data-label="Kategori"><span class="badge-cat">' + escapeHtml(item.kategori) + '</span></td>' +
            '<td data-label="Keterangan">' + escapeHtml(item.keterangan) + '</td>' +
            '<td data-label="Diajukan" class="num-col">' + formatNilaiKeuangan(item.diajukan) + '</td>' +
            '<td data-label="Disetujui" class="num-col">' + formatNilaiKeuangan(item.disetujui) + '</td>' +
            '<td data-label="Sumber Dana">' + sumberHtml + '</td>' +
            '<td data-label="Tambahan" class="num-col">' + formatNilaiKeuangan(item.tambahan) + '</td>' +
            '<td data-label="Realisasi" class="num-col">' + formatNilaiKeuangan(item.realisasi) + '</td>' +
            '<td data-label="Sisa" class="num-col">' + formatNilaiKeuangan(item.sisa) + '</td>' +
            '<td data-label="Dokumen"><div class="doc-links">' + (docHtml || '<span class="badge-belum">Belum ada</span>') + '</div></td>' +
          '</tr>'
        );
      }).join('');
    }

    if (inputCari) inputCari.addEventListener('input', renderTabelKeuangan);
    if (selectKategori) selectKategori.addEventListener('change', renderTabelKeuangan);
    if (selectBulan) selectBulan.addEventListener('change', renderTabelKeuangan);
    renderTabelKeuangan();

    const saldoBendahara = ambilSaldoTerakhir(DATA.kasBendahara);
    const saldoRekening = ambilSaldoTerakhir(DATA.kasRekening);

    setText('saldo-kas-bendahara', saldoBendahara !== null ? formatRupiah(saldoBendahara) : 'Belum dilaporkan');
    setText('saldo-kas-rekening', saldoRekening !== null ? formatRupiah(saldoRekening) : 'Belum dilaporkan');

    renderBukuKas('tbody-kas-bendahara', DATA.kasBendahara);
    renderBukuKas('tbody-kas-rekening', DATA.kasRekening);

    // Rekap Iuran BEM per Kelas
    if (Array.isArray(DATA.iuranPerKelas)) {
      const tbodyIuran = document.getElementById('tbody-iuran-kelas');
      const inputCariIuran = document.getElementById('filter-search-iuran');
      const selectProdi = document.getElementById('filter-prodi');
      const metaIuran = document.getElementById('iuran-results-meta');

      const totalSemuaIuran = DATA.iuranPerKelas.reduce(function (acc, item) {
        return acc + (typeof item.total === 'number' ? item.total : 0);
      }, 0);
      setText('total-iuran-kelas', formatRupiah(totalSemuaIuran));

      const prodiUnik = [];
      DATA.iuranPerKelas.forEach(function (item) {
        if (item.prodi && prodiUnik.indexOf(item.prodi) === -1) {
          prodiUnik.push(item.prodi);
        }
      });

      if (selectProdi) {
        prodiUnik.forEach(function (p) {
          const opt = document.createElement('option');
          opt.value = p;
          opt.textContent = p;
          selectProdi.appendChild(opt);
        });
      }

      function renderIuranKelas() {
        if (!tbodyIuran) return;
        const kata = (inputCariIuran ? inputCariIuran.value : '').trim().toLowerCase();
        const prodiDipilih = selectProdi ? selectProdi.value : '';

        const hasil = DATA.iuranPerKelas.filter(function (item) {
          if (prodiDipilih && item.prodi !== prodiDipilih) return false;
          if (kata && item.kelas.toLowerCase().indexOf(kata) === -1 && item.prodi.toLowerCase().indexOf(kata) === -1) {
            return false;
          }
          return true;
        });

        if (metaIuran) {
          metaIuran.textContent = 'Menampilkan ' + hasil.length + ' dari ' + DATA.iuranPerKelas.length + ' kelas.';
        }

        if (!hasil.length) {
          tbodyIuran.innerHTML = '<tr><td colspan="5" class="empty-state">Tidak ada kelas yang sesuai dengan filter.</td></tr>';
          return;
        }

        tbodyIuran.innerHTML = hasil.map(function (item) {
          const nominalHtml = item.total > 0
            ? formatRupiah(item.total)
            : (item.sudahBayar > 0 ? '<span class="badge-cat">Status Lunas (Yudisium/RPL)</span>' : '-');

          return (
            '<tr>' +
              '<td data-label="Kelas / Angkatan"><strong>' + escapeHtml(item.kelas) + '</strong></td>' +
              '<td data-label="Prodi"><span class="badge-cat">' + escapeHtml(item.prodi) + '</span></td>' +
              '<td data-label="Jumlah Mhs" class="num-col">' + item.mahasiswa + ' mhs</td>' +
              '<td data-label="Sudah Bayar / Lunas" class="num-col val-in">' + item.sudahBayar + ' mhs</td>' +
              '<td data-label="Total Nominal Tercatat" class="num-col">' + nominalHtml + '</td>' +
            '</tr>'
          );
        }).join('');
      }

      if (inputCariIuran) inputCariIuran.addEventListener('input', renderIuranKelas);
      if (selectProdi) selectProdi.addEventListener('change', renderIuranKelas);
      renderIuranKelas();
    }
  }

  /* ---------- Halaman 3: Laporan Kegiatan (kegiatan.html) ---------- */

  function tentukanLabelBulanKegiatan(item, bulanSebelumnya) {
    if (item.tanggal && /^\d{4}-\d{2}-\d{2}$/.test(item.tanggal)) {
      const parts = item.tanggal.split('-');
      const tahun = parts[0];
      const indeksBulan = parseInt(parts[1], 10) - 1;
      if (NAMA_BULAN[indeksBulan]) {
        return NAMA_BULAN[indeksBulan] + ' ' + tahun;
      }
    }

    const teks = (item.tanggalTeks || '').toLowerCase();
    const petaBulan = [
      { pola: /\b(jan|januari)\b/, nama: 'Januari' },
      { pola: /\b(feb|februari)\b/, nama: 'Februari' },
      { pola: /\b(mar|maret)\b/, nama: 'Maret' },
      { pola: /\b(apr|april)\b/, nama: 'April' },
      { pola: /\b(mei|may)\b/, nama: 'Mei' },
      { pola: /\b(jun|juni)\b/, nama: 'Juni' },
      { pola: /\b(jul|juli)\b/, nama: 'Juli' },
      { pola: /\b(agu|agustus|aug)\b/, nama: 'Agustus' },
      { pola: /\b(sep|september)\b/, nama: 'September' },
      { pola: /\b(okt|oktober|oct)\b/, nama: 'Oktober' },
      { pola: /\b(nov|november)\b/, nama: 'November' },
      { pola: /\b(des|desember|dec)\b/, nama: 'Desember' }
    ];

    let bulanKetemu = '';
    for (let i = 0; i < petaBulan.length; i++) {
      if (petaBulan[i].pola.test(teks)) {
        bulanKetemu = petaBulan[i].nama;
        break;
      }
    }

    if (bulanKetemu) {
      const matchTahun4 = teks.match(/\b(20\d{2})\b/);
      const matchTahun2 = teks.match(/\b(2[67])\b/);
      let tahun = '';
      if (matchTahun4) {
        tahun = matchTahun4[1];
      } else if (matchTahun2) {
        tahun = '20' + matchTahun2[1];
      } else if (bulanSebelumnya) {
        const tahunPrev = bulanSebelumnya.match(/\b(20\d{2})\b/);
        tahun = tahunPrev ? tahunPrev[1] : '2026';
      } else {
        tahun = '2026';
      }
      return bulanKetemu + ' ' + tahun;
    }

    return bulanSebelumnya || 'Tanggal Belum Dilaporkan';
  }

  function initKegiatanPage() {
    setText('keg-diperbarui', DATA.diperbarui);

    const total = DATA.kegiatan.length;
    const selesai = DATA.kegiatan.filter(function (k) { return k.status === 'selesai'; }).length;
    const rencana = DATA.kegiatan.filter(function (k) { return k.status === 'rencana'; }).length;

    animateNumber('keg-total', total);
    animateNumber('keg-selesai', selesai);
    animateNumber('keg-rencana', rencana);

    let bulanAktif = '';
    const kegiatanDenganBulan = DATA.kegiatan.map(function (item) {
      const labelBulan = tentukanLabelBulanKegiatan(item, bulanAktif);
      bulanAktif = labelBulan;
      return {
        tanggal: item.tanggal,
        tanggalTeks: item.tanggalTeks,
        nama: item.nama,
        status: item.status,
        bulanLabel: labelBulan
      };
    });

    const inputCari = document.getElementById('filter-search-kegiatan');
    const tabs = document.querySelectorAll('.filter-tab');
    const container = document.getElementById('timeline-kegiatan');
    const metaEl = document.getElementById('keg-results-meta');

    let statusAktif = 'semua';

    function renderTimeline() {
      if (!container) return;
      const kata = (inputCari ? inputCari.value : '').trim().toLowerCase();

      const hasil = kegiatanDenganBulan.filter(function (item) {
        if (statusAktif !== 'semua' && item.status !== statusAktif) return false;
        if (kata) {
          const gabung = [item.nama, item.tanggalTeks, item.bulanLabel].join(' ').toLowerCase();
          if (gabung.indexOf(kata) === -1) return false;
        }
        return true;
      });

      if (metaEl) {
        metaEl.textContent = 'Menampilkan ' + hasil.length + ' dari ' + total + ' kegiatan.';
      }

      if (!hasil.length) {
        container.innerHTML = '<div class="empty-state empty-state--dark">Tidak ada kegiatan yang cocok dengan pencarian atau filter.</div>';
        return;
      }

      const grup = [];
      hasil.forEach(function (item) {
        const terakhir = grup[grup.length - 1];
        if (terakhir && terakhir.bulan === item.bulanLabel) {
          terakhir.items.push(item);
        } else {
          grup.push({ bulan: item.bulanLabel, items: [item] });
        }
      });

      container.innerHTML = grup.map(function (g) {
        const daftarHtml = g.items.map(function (k) {
          const labelStatus = k.status === 'selesai' ? 'Sudah terlaksana' : 'Rencana';
          const kelasStatus = k.status === 'selesai' ? 'status-badge--selesai' : 'status-badge--rencana';
          const kelasItem = k.status === 'rencana' ? 'timeline-item timeline-item--rencana' : 'timeline-item';
          const tanggalTampil = (!k.tanggal && k.tanggalTeks === 'Tanggal belum diisi')
            ? 'Belum dilaporkan'
            : k.tanggalTeks;

          return (
            '<li class="' + kelasItem + '">' +
              '<div class="activity-card-meta">' +
                '<span class="activity-date">' + escapeHtml(tanggalTampil) + '</span>' +
                '<span class="status-badge ' + kelasStatus + '">' + labelStatus + '</span>' +
              '</div>' +
              '<h3 class="activity-name" style="margin-top: 8px;">' + escapeHtml(k.nama) + '</h3>' +
            '</li>'
          );
        }).join('');

        return (
          '<section class="timeline-month">' +
            '<div class="timeline-month-header">' +
              '<h2 class="timeline-month-title">' + escapeHtml(g.bulan) + '</h2>' +
              '<span class="timeline-month-count">' + g.items.length + ' kegiatan</span>' +
            '</div>' +
            '<ul class="timeline-list">' + daftarHtml + '</ul>' +
          '</section>'
        );
      }).join('');
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-pressed', 'true');
        statusAktif = tab.getAttribute('data-status') || 'semua';
        renderTimeline();
      });
    });

    if (inputCari) inputCari.addEventListener('input', renderTimeline);
    renderTimeline();
  }

  /* ---------- Inisialisasi ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initScrollProgress();

    if (typeof DATA === 'undefined') {
      console.error('Variabel DATA tidak ditemukan. Pastikan file data.js dimuat sebelum script.js.');
      return;
    }

    setText('footer-diperbarui', DATA.diperbarui);

    const halaman = document.body.getAttribute('data-page');
    if (halaman === 'home') initHomePage();
    if (halaman === 'keuangan') initKeuanganPage();
    if (halaman === 'kegiatan') initKegiatanPage();

    initReveal();
  });
})();