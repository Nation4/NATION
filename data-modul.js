const TANTANGAN_HARIAN = [
  {
    judul: "Cari Bug #1: Tag HTML Tidak Ditutup",
    level: "Cari Bug • Pemula",
    deskripsi: "Ada 2 bug pada kode HTML di editor: seluruh paragraf ikut berubah menjadi judul raksasa, dan gambar profil gagal muncul. Temukan dan perbaiki kedua bug tersebut!",
    petunjuk: "1) Tutup tag judul utama dengan <code>&lt;/h1&gt;</code>.<br>2) Perbaiki salah ketik atribut <code>scr</code> pada tag <code>&lt;img&gt;</code> menjadi <code>src</code>.",
    kodeAwalHTML: `<h1>Profil Pelajar Koding<h1>
<p>Halo! Seharusnya tulisan ini berukuran paragraf biasa, bukan raksasa seperti judul di atas.</p>
<img scr="https://api.dicebear.com/7.x/bottts/svg?seed=BugHunter" alt="Avatar" width="100">`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }`,
    kodeAwalJS: ``,
    solusiHTML: `<h1>Profil Pelajar Koding</h1>
<p>Halo! Seharusnya tulisan ini berukuran paragraf biasa, bukan raksasa seperti judul di atas.</p>
<img src="https://api.dicebear.com/7.x/bottts/svg?seed=BugHunter" alt="Avatar" width="100">`,
    solusiCSS: `body { font-family: sans-serif; padding: 16px; }`,
    solusiJS: ``
  },
  {
    judul: "Cari Bug #2: Flexbox Salah Tempat",
    level: "Cari Bug • Menengah",
    deskripsi: "Tiga kartu fitur di layar menumpuk ke bawah padahal kita ingin ketiganya berjajar ke samping. Perbaiki bug penempatan CSS-nya!",
    petunjuk: "Properti <code>display: flex;</code> dan <code>gap: 10px;</code> harus ditaruh pada wadah pembungkus <code>.wadah-kartu</code>, bukan pada <code>.item</code>.",
    kodeAwalHTML: `<div class="wadah-kartu">
  <div class="item">HTML</div>
  <div class="item">CSS</div>
  <div class="item">JS</div>
</div>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
.wadah-kartu {
  background: #e2e8f0;
  padding: 16px;
  border-radius: 10px;
}
.item {
  display: flex;
  background: #0284c7;
  color: white;
  padding: 14px 20px;
  border-radius: 8px;
  font-weight: bold;
}`,
    kodeAwalJS: ``,
    solusiHTML: `<div class="wadah-kartu">
  <div class="item">HTML</div>
  <div class="item">CSS</div>
  <div class="item">JS</div>
</div>`,
    solusiCSS: `body { font-family: sans-serif; padding: 16px; }
.wadah-kartu {
  display: flex;
  gap: 10px;
  background: #e2e8f0;
  padding: 16px;
  border-radius: 10px;
}
.item {
  background: #0284c7;
  color: white;
  padding: 14px 20px;
  border-radius: 8px;
  font-weight: bold;
}`,
    solusiJS: ``
  },
  {
    judul: "Cari Bug #3: Tombol JavaScript Tidak Merespons",
    level: "Cari Bug • Menengah",
    deskripsi: "Saat tombol 'Ubah Teks' ditekan, teks tidak berubah dan muncul pesan error di Console. Perbaiki bug di HTML dan JavaScript!",
    petunjuk: "1) Perhatikan nama <code>id</code> di HTML (<code>teks-target</code>) berbeda huruf besar-kecilnya dengan di JS (<code>teksTarget</code>).<br>2) Tambahkan tanda kurung <code>()</code> pada <code>onclick=\"ubahTeks()\"</code>.",
    kodeAwalHTML: `<h3 id="teks-target">Teks Belum Berubah</h3>
<button onclick="ubahTeks">Ubah Teks</button>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
button { background: #04AA6D; color: white; border: none; padding: 10px 16px; border-radius: 8px; font-weight: bold; cursor: pointer; }`,
    kodeAwalJS: `function ubahTeks() {
  const el = document.getElementById("teksTarget");
  el.textContent = "Berhasil! Bug sudah diperbaiki.";
  el.style.color = "#04AA6D";
}`,
    solusiHTML: `<h3 id="teks-target">Teks Belum Berubah</h3>
<button onclick="ubahTeks()">Ubah Teks</button>`,
    solusiCSS: `body { font-family: sans-serif; padding: 16px; }
button { background: #04AA6D; color: white; border: none; padding: 10px 16px; border-radius: 8px; font-weight: bold; cursor: pointer; }`,
    solusiJS: `function ubahTeks() {
  const el = document.getElementById("teks-target");
  el.textContent = "Berhasil! Bug sudah diperbaiki.";
  el.style.color = "#04AA6D";
}`
  },
  {
    judul: "Cari Bug #4: Titik Koma CSS Hilang",
    level: "Cari Bug • Pemula",
    deskripsi: "Warna teks dan sudut melengkung pada kartu peringatan di bawah ini tidak muncul karena ada kesalahan tanda baca di CSS.",
    petunjuk: "Tambahkan tanda titik koma <code>;</code> di akhir baris <code>background-color: #fef08a</code> dan perbaiki tulisan <code>border-radus</code> menjadi <code>border-radius</code>.",
    kodeAwalHTML: `<div class="peringatan">
  <strong>Perhatian:</strong> Selalu periksa tanda titik koma di akhir baris CSS!
</div>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
.peringatan {
  background-color: #fef08a
  color: #854d0e;
  padding: 16px;
  border-radus: 12px;
}`,
    kodeAwalJS: ``,
    solusiHTML: `<div class="peringatan">
  <strong>Perhatian:</strong> Selalu periksa tanda titik koma di akhir baris CSS!
</div>`,
    solusiCSS: `body { font-family: sans-serif; padding: 16px; }
.peringatan {
  background-color: #fef08a;
  color: #854d0e;
  padding: 16px;
  border-radius: 12px;
}`,
    solusiJS: ``
  },
  {
    judul: "Tantangan: Tombol Kapsul & Efek Hover",
    level: "Tantangan • CSS",
    deskripsi: "Ubah tombol kotak standar di editor menjadi tombol berbentuk kapsul bulat yang sedikit terangkat ke atas saat disentuh kursor.",
    petunjuk: "Tambahkan <code>border-radius: 999px;</code> dan <code>transition: 0.2s;</code> pada <code>.btn</code>, lalu buat aturan <code>.btn:hover</code> dengan <code>transform: translateY(-3px);</code>.",
    kodeAwalHTML: `<button class="btn">Jelajahi Materi</button>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 24px; text-align: center; }
.btn {
  background: #0284c7;
  color: white;
  border: none;
  padding: 12px 24px;
  font-weight: bold;
  cursor: pointer;
}`,
    kodeAwalJS: ``,
    solusiHTML: `<button class="btn">Jelajahi Materi</button>`,
    solusiCSS: `body { font-family: sans-serif; padding: 24px; text-align: center; }
.btn {
  background: #0284c7;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}
.btn:hover {
  background: #04AA6D;
  transform: translateY(-3px);
}`,
    solusiJS: ``
  },
  {
    judul: "Tantangan: Kalkulator Penjumlahan Mini",
    level: "Tantangan • JS",
    deskripsi: "Lengkapi fungsi JavaScript agar saat tombol 'Hitung Total' ditekan, hasil penjumlahan angka 1 dan angka 2 muncul di layar.",
    petunjuk: "Gunakan <code>Number(a.value) + Number(b.value)</code> agar input dijumlahkan sebagai angka (bukan digabung sebagai teks).",
    kodeAwalHTML: `<input type="number" id="angka1" value="12"> +
<input type="number" id="angka2" value="8">
<button onclick="jumlahkan()">Hitung</button>
<h3 id="hasil-hitung">Hasil: 0</h3>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
input { width: 65px; padding: 8px; }
button { background: #04AA6D; color: white; border: none; padding: 9px 14px; border-radius: 6px; font-weight: bold; }`,
    kodeAwalJS: `function jumlahkan() {
  const a = document.getElementById("angka1").value;
  const b = document.getElementById("angka2").value;
  // Tulis kode penjumlahan dan tampilkan ke #hasil-hitung
}`,
    solusiHTML: `<input type="number" id="angka1" value="12"> +
<input type="number" id="angka2" value="8">
<button onclick="jumlahkan()">Hitung</button>
<h3 id="hasil-hitung">Hasil: 0</h3>`,
    solusiCSS: `body { font-family: sans-serif; padding: 16px; }
input { width: 65px; padding: 8px; }
button { background: #04AA6D; color: white; border: none; padding: 9px 14px; border-radius: 6px; font-weight: bold; }`,
    solusiJS: `function jumlahkan() {
  const a = Number(document.getElementById("angka1").value);
  const b = Number(document.getElementById("angka2").value);
  const total = a + b;
  document.getElementById("hasil-hitung").textContent = "Hasil: " + total;
}`
  }
];
