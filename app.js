// =========================================================
// SINKRONISASI TEMA & PENGATURAN DI SEMUA HALAMAN
// =========================================================
function terapkanTema(mode, simpan = true) {
  const gelap = mode === "gelap";
  document.body.classList.toggle("dark-mode", gelap);

  const ikonTema = document.getElementById("ikon-tema-atas");
  if (ikonTema) {
    ikonTema.innerHTML = gelap
      ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  const btnTerang = document.getElementById("set-terang");
  const btnGelap = document.getElementById("set-gelap");
  if (btnTerang && btnGelap) {
    btnTerang.classList.toggle("aktif", !gelap);
    btnGelap.classList.toggle("aktif", gelap);
  }

  if (simpan) localStorage.setItem("nation_tema", mode);
}

function toggleTemaCepat() {
  const sedangGelap = document.body.classList.contains("dark-mode");
  terapkanTema(sedangGelap ? "terang" : "gelap", true);
}

function terapkanUkuranFont(ukuran, simpan = true) {
  document.documentElement.style.setProperty("--ukuran-teks", ukuran);
  ["14px", "15px", "17px"].forEach(u => {
    const btn = document.getElementById("font-" + u);
    if (btn) btn.classList.toggle("aktif", u === ukuran);
  });
  if (simpan) localStorage.setItem("nation_font", ukuran);
}

// =========================================================
// DATA PROFIL & PROGRES BELAJAR (ANTI NaN)
// =========================================================
function ambilProfil() {
  return {
    nama: localStorage.getItem("nation_nama") || "Pelajar Koding",
    kelas: localStorage.getItem("nation_kelas") || "SMP • Web Pemula",
    target: localStorage.getItem("nation_target") || "Mahir HTML, CSS & JavaScript"
  };
}

function ambilModulSelesai() {
  const kunci = ["nation_modul_selesai", "modulSelesai", "completedModules"];
  for (const k of kunci) {
    try {
      const data = JSON.parse(localStorage.getItem(k));
      if (Array.isArray(data)) return data.map(Number);
    } catch (e) {}
  }
  return [];
}

function ambilStreak() {
  const kunci = ["nation_streak", "streak", "dailyStreak"];
  for (const k of kunci) {
    const mentah = localStorage.getItem(k);
    if (!mentah) continue;
    if (!isNaN(Number(mentah))) return Number(mentah);
    try {
      const obj = JSON.parse(mentah);
      const nilai = Number(obj.count ?? obj.streak ?? obj.days ?? obj.hari);
      if (!isNaN(nilai)) return nilai;
    } catch (e) {}
  }
  return 1;
}

// =========================================================
// IKON TEKNOLOGI UNTUK SETIAP MODUL (HTML / CSS / JS)
// =========================================================
function buatIkonKategori(kategori) {
  const kat = (kategori || "HTML").toUpperCase();
  if (kat === "CSS") {
    return {
      kelas: "ikon-css",
      svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z"/><path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-2"/></svg>`,
      label: "CSS"
    };
  }
  if (kat === "JS" || kat === "JAVASCRIPT") {
    return {
      kelas: "ikon-js",
      svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 15v-5"/><path d="M14 14c0 1 1 1.5 2 1.5s2-.5 2-1.5-1-1.5-2-1.5-2-.5-2-1.5 1-1.5 2-1.5 1.8.4 2 1.2"/></svg>`,
      label: "JS"
    };
  }
  return {
    kelas: "ikon-html",
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    label: "HTML"
  };
}

// =========================================================
// INJEKSI OTOMATIS MODAL PENGATURAN DI SEMUA HALAMAN
// =========================================================
function pasangModalPengaturan() {
  const modalHTML = `
    <div id="modal-pengaturan" class="modal-latar" onclick="if(event.target.id==='modal-pengaturan') tutupPengaturan()">
      <div class="modal-kotak">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid var(--garis); padding-bottom:10px;">
          <h3 style="font-size:1.05rem;">Pengaturan Aplikasi</h3>
          <button type="button" onclick="tutupPengaturan()" style="background:none; border:none; color:var(--teks-redup); font-weight:800; font-size:1.1rem; cursor:pointer;">✕</button>
        </div>

        <div style="margin-bottom:14px;">
          <label style="font-size:0.85rem; font-weight:700;">Tema Tampilan</label>
          <div class="pilih-grup">
            <button type="button" id="set-terang" class="pilih-btn" onclick="terapkanTema('terang')">☀️ Mode Terang</button>
            <button type="button" id="set-gelap" class="pilih-btn" onclick="terapkanTema('gelap')">🌙 Mode Gelap</button>
          </div>
        </div>

        <div style="margin-bottom:16px;">
          <label style="font-size:0.85rem; font-weight:700;">Ukuran Huruf</label>
          <div class="pilih-grup">
            <button type="button" id="font-14px" class="pilih-btn" onclick="terapkanUkuranFont('14px')">Kecil</button>
            <button type="button" id="font-15px" class="pilih-btn" onclick="terapkanUkuranFont('15px')">Normal</button>
            <button type="button" id="font-17px" class="pilih-btn" onclick="terapkanUkuranFont('17px')">Besar</button>
          </div>
        </div>

        <button type="button" onclick="if(confirm('Reset semua progres belajar di HP ini?')){localStorage.clear(); location.reload();}" style="width:100%; padding:10px; border-radius:10px; border:1px solid #FCA5A5; background:#FEF2F2; color:#DC2626; font-weight:700; cursor:pointer;">
          Reset Data Progres
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);
}

function bukaPengaturan() {
  document.getElementById("modal-pengaturan").classList.add("buka");
}

function tutupPengaturan() {
  document.getElementById("modal-pengaturan").classList.remove("buka");
}

document.addEventListener("DOMContentLoaded", () => {
  pasangModalPengaturan();
  terapkanTema(localStorage.getItem("nation_tema") || "terang", false);
  terapkanUkuranFont(localStorage.getItem("nation_font") || "15px", false);

  const profil = ambilProfil();
  const elSapa = document.getElementById("teks-sapaan");
  if (elSapa) elSapa.textContent = "Halo, " + profil.nama;
});
