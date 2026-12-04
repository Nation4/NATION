/* =====================================================================
   data-modul.js
   Data materi, kuis, dan tantangan harian untuk website belajar koding.
   Muat file ini SEBELUM script utama di modul.html:
   <script src="data-modul.js"></script>
   ===================================================================== */

const DAFTAR_MODUL = [

  /* ------------------------------------------------------------------
     MODUL 1 - Kerangka Dasar & Teks HTML (LENGKAP)
     ------------------------------------------------------------------ */
  {
    id: 1,
    judul: 'Kerangka Dasar & Teks HTML',
    kategori: 'HTML',
    durasi: '5 menit',
    youtubeId: 'UB1O30fR-EE',
    materiHTML: `
<h2>Apa Itu HTML?</h2>
<p>HTML singkatan dari <strong>HyperText Markup Language</strong>. Ini bahasa yang dipakai untuk menyusun <em>isi</em> dan <em>struktur</em> halaman web. Bayangin website itu sebuah rumah: HTML adalah tembok, pintu, dan jendelanya. Nanti CSS yang bertugas ngecat dan ngedekorasi.</p>
<p>Yang bikin HTML ramah buat pemula: kamu nggak perlu install apa-apa. Cukup browser dan ketikan kodemu sendiri.</p>

<h3>Tag, Elemen, dan Atribut</h3>
<p>HTML ditulis pakai <strong>tag</strong>, yaitu kata di dalam tanda kurung sudut. Kebanyakan tag punya pasangan: tag pembuka dan tag penutup (ada garis miring di depannya).</p>
<pre><code>&lt;p&gt;Halo, aku lagi belajar HTML!&lt;/p&gt;</code></pre>
<ul>
  <li><strong>Tag pembuka:</strong> <code>&lt;p&gt;</code></li>
  <li><strong>Isi:</strong> teks "Halo, aku lagi belajar HTML!"</li>
  <li><strong>Tag penutup:</strong> <code>&lt;/p&gt;</code></li>
  <li><strong>Elemen:</strong> gabungan ketiganya</li>
</ul>
<p><strong>Atribut</strong> adalah info tambahan yang ditulis di dalam tag pembuka. Contohnya <code>lang="id"</code> di bawah ini memberi tahu browser kalau halamannya berbahasa Indonesia.</p>
<pre><code>&lt;html lang="id"&gt;</code></pre>

<h3>Kerangka Dasar Halaman HTML</h3>
<p>Setiap halaman web punya kerangka yang hampir selalu sama. Hafalkan pelan-pelan, nanti jari kamu yang ingat sendiri.</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="id"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Halaman Pertamaku&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Halo, dunia!&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul>
  <li><code>&lt;!DOCTYPE html&gt;</code>: memberi tahu browser kalau ini dokumen HTML modern.</li>
  <li><code>&lt;html&gt;</code>: pembungkus seluruh halaman.</li>
  <li><code>&lt;head&gt;</code>: info "di balik layar" yang nggak tampil di halaman, seperti judul tab dan pengaturan huruf.</li>
  <li><code>&lt;meta charset="UTF-8"&gt;</code>: supaya huruf, angka, dan simbol tampil dengan benar.</li>
  <li><code>&lt;title&gt;</code>: tulisan yang muncul di tab browser.</li>
  <li><code>&lt;body&gt;</code>: semua yang kelihatan di halaman ada di sini.</li>
</ul>

<div class="tips">
  <strong>Tips:</strong> Di live editor praktik, kamu cukup menulis isi <code>&lt;body&gt;</code>-nya saja. Kerangka lengkap di atas baru kamu butuhkan saat membuat file <code>.html</code> sendiri di komputer.
</div>

<h3>Judul (Heading)</h3>
<p>HTML punya 6 tingkat judul, dari <code>&lt;h1&gt;</code> (paling besar dan paling penting) sampai <code>&lt;h6&gt;</code> (paling kecil).</p>
<pre><code>&lt;h1&gt;Judul Utama&lt;/h1&gt;
&lt;h2&gt;Sub Judul&lt;/h2&gt;
&lt;h3&gt;Sub-sub Judul&lt;/h3&gt;</code></pre>
<p>Pakai <code>&lt;h1&gt;</code> cukup sekali per halaman, sebagai judul utamanya. Pilih tingkat judul berdasarkan <em>urutan pentingnya</em>, bukan karena ukuran hurufnya. Soal ukuran, nanti kita atur pakai CSS.</p>

<h3>Paragraf, Baris Baru, dan Garis Pemisah</h3>
<pre><code>&lt;p&gt;Ini paragraf pertama.&lt;/p&gt;
&lt;p&gt;Ini paragraf kedua.&lt;br&gt;Baris ini pindah ke bawah.&lt;/p&gt;
&lt;hr&gt;</code></pre>
<ul>
  <li><code>&lt;p&gt;</code>: satu paragraf teks.</li>
  <li><code>&lt;br&gt;</code>: pindah baris tanpa bikin paragraf baru. Tag ini nggak punya penutup.</li>
  <li><code>&lt;hr&gt;</code>: garis pemisah horizontal. Nggak punya penutup juga.</li>
</ul>
<p>Oh iya, kalau kamu menekan Enter berkali-kali di kode, browser tetap menganggapnya satu spasi. Jadi untuk pindah baris, pakai <code>&lt;br&gt;</code> atau bikin paragraf baru.</p>

<h3>Komentar</h3>
<p>Komentar adalah catatan buat dirimu sendiri. Browser mengabaikannya, jadi nggak akan tampil di halaman.</p>
<pre><code>&lt;!-- Ini komentar, nggak akan kelihatan --&gt;</code></pre>

<div class="tips">
  <strong>Kesalahan yang sering terjadi:</strong> lupa menutup tag. Kalau tampilanmu tiba-tiba berantakan, cek dulu apakah semua tag pembuka sudah punya penutup. Selain itu, urutan penutupan harus rapi: tag yang dibuka paling akhir, ditutup paling awal.
</div>

<h3>Waktunya Praktik!</h3>
<p>Di editor, ubah judulnya jadi namamu, lalu tambahkan satu paragraf tentang hobimu. Coba juga ganti <code>&lt;h2&gt;</code> jadi <code>&lt;h3&gt;</code> dan lihat apa yang berubah.</p>
`,
    kodeAwalHTML: `<h1>Halo, aku [namamu]!</h1>
<p>Ini halaman web pertamaku.</p>

<h2>Tentang Aku</h2>
<p>Hobiku adalah ...</p>
<hr>

<!-- Tulis ceritamu di bawah ini -->
<p>Baris pertama.<br>Baris kedua.</p>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  padding: 8px 16px;
}

h1 {
  color: tomato;
}`,
    kuis: [
      {
        pertanyaan: 'HTML adalah singkatan dari ...',
        pilihan: [
          'HyperText Markup Language',
          'High Tech Modern Language',
          'HyperText Making Logic',
          'Home Tool Markup Language'
        ],
        jawabanBenar: 0,
        penjelasan: 'HTML = HyperText Markup Language. Ini bahasa untuk menyusun isi dan struktur halaman web.'
      },
      {
        pertanyaan: 'Bagian mana yang berisi semua hal yang tampil di halaman web?',
        pilihan: ['<head>', '<title>', '<body>', '<meta>'],
        jawabanBenar: 2,
        penjelasan: 'Semua yang kelihatan di halaman (teks, gambar, tombol) ditaruh di dalam <body>. Kalau <head> isinya info "di balik layar".'
      },
      {
        pertanyaan: 'Tag mana yang dipakai untuk judul paling utama sebuah halaman?',
        pilihan: ['<h6>', '<h1>', '<p>', '<title>'],
        jawabanBenar: 1,
        penjelasan: '<h1> adalah judul dengan tingkat paling penting. Biasanya dipakai sekali saja per halaman.'
      },
      {
        pertanyaan: 'Tag mana yang dipakai untuk pindah baris tanpa membuat paragraf baru?',
        pilihan: ['<hr>', '<br>', '<p>', '<break>'],
        jawabanBenar: 1,
        penjelasan: '<br> memindahkan teks ke baris berikutnya. Sedangkan <hr> membuat garis pemisah.'
      },
      {
        pertanyaan: 'Bagaimana cara menulis komentar di HTML?',
        pilihan: [
          '// komentar',
          '/* komentar */',
          '<!-- komentar -->',
          '# komentar'
        ],
        jawabanBenar: 2,
        penjelasan: 'Komentar HTML diawali <!-- dan diakhiri -->. Browser mengabaikannya, jadi nggak tampil di halaman.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 2 - Format Teks, Daftar & Link (LENGKAP)
     ------------------------------------------------------------------ */
  {
    id: 2,
    judul: 'Format Teks, Daftar & Link',
    kategori: 'HTML',
    durasi: '5 menit',
    youtubeId: 'UB1O30fR-EE',
    materiHTML: `
<h2>Bikin Teks Lebih Bermakna</h2>
<p>Di modul sebelumnya kamu sudah bisa menulis judul dan paragraf. Sekarang kita belajar mempertegas bagian penting, membuat daftar, dan yang paling seru: bikin <strong>link</strong> yang bisa diklik. Link inilah yang bikin web disebut "web" (jaring yang saling terhubung).</p>

<h3>Format Teks</h3>
<pre><code>&lt;p&gt;Ini teks &lt;strong&gt;penting banget&lt;/strong&gt;.&lt;/p&gt;
&lt;p&gt;Ini teks &lt;em&gt;ditekankan&lt;/em&gt;.&lt;/p&gt;
&lt;p&gt;Ini teks &lt;mark&gt;distabilo&lt;/mark&gt;.&lt;/p&gt;
&lt;p&gt;H&lt;sub&gt;2&lt;/sub&gt;O dan 5&lt;sup&gt;2&lt;/sup&gt; = 25&lt;/p&gt;</code></pre>
<ul>
  <li><code>&lt;strong&gt;</code>: teks penting (tampil tebal).</li>
  <li><code>&lt;em&gt;</code>: teks yang ditekankan (tampil miring).</li>
  <li><code>&lt;mark&gt;</code>: teks yang di-stabilo.</li>
  <li><code>&lt;sub&gt;</code> dan <code>&lt;sup&gt;</code>: teks kecil di bawah dan di atas baris, berguna untuk rumus kimia atau pangkat.</li>
</ul>
<div class="tips">
  <strong>Tips:</strong> Ada juga <code>&lt;b&gt;</code> dan <code>&lt;i&gt;</code> yang tampilannya mirip. Bedanya, <code>&lt;strong&gt;</code> dan <code>&lt;em&gt;</code> punya <em>makna</em> (penting dan ditekankan), jadi lebih disarankan, apalagi untuk pembaca layar bagi tunanetra.
</div>

<h3>Daftar Berpoin (Unordered List)</h3>
<p>Pakai <code>&lt;ul&gt;</code> untuk daftar yang urutannya nggak penting. Setiap itemnya dibungkus <code>&lt;li&gt;</code>.</p>
<pre><code>&lt;ul&gt;
  &lt;li&gt;Nasi goreng&lt;/li&gt;
  &lt;li&gt;Mie ayam&lt;/li&gt;
  &lt;li&gt;Bakso&lt;/li&gt;
&lt;/ul&gt;</code></pre>

<h3>Daftar Bernomor (Ordered List)</h3>
<p>Pakai <code>&lt;ol&gt;</code> kalau urutannya penting, misalnya langkah-langkah.</p>
<pre><code>&lt;ol&gt;
  &lt;li&gt;Buka browser&lt;/li&gt;
  &lt;li&gt;Ketik kode&lt;/li&gt;
  &lt;li&gt;Lihat hasilnya&lt;/li&gt;
&lt;/ol&gt;</code></pre>

<h3>Daftar di Dalam Daftar</h3>
<p>Daftar boleh bersarang. Taruh <code>&lt;ul&gt;</code> atau <code>&lt;ol&gt;</code> baru <em>di dalam</em> sebuah <code>&lt;li&gt;</code>.</p>
<pre><code>&lt;ul&gt;
  &lt;li&gt;Buah
    &lt;ul&gt;
      &lt;li&gt;Apel&lt;/li&gt;
      &lt;li&gt;Jeruk&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
  &lt;li&gt;Sayur&lt;/li&gt;
&lt;/ul&gt;</code></pre>

<h3>Membuat Link</h3>
<p>Link dibuat dengan tag <code>&lt;a&gt;</code> (singkatan dari <em>anchor</em>). Alamat tujuannya ditulis di atribut <code>href</code>.</p>
<pre><code>&lt;a href="https://www.wikipedia.org"&gt;Kunjungi Wikipedia&lt;/a&gt;</code></pre>
<p>Mau link-nya terbuka di tab baru? Tambahkan <code>target="_blank"</code>. Biar aman, sertakan juga <code>rel="noopener"</code>.</p>
<pre><code>&lt;a href="https://www.wikipedia.org" target="_blank" rel="noopener"&gt;
  Buka di tab baru
&lt;/a&gt;</code></pre>

<h3>Jenis-jenis Alamat Link</h3>
<ul>
  <li><strong>Link luar:</strong> alamat lengkap, misalnya <code>https://contoh.com</code>.</li>
  <li><strong>Link antar halaman sendiri:</strong> cukup nama file, misalnya <code>href="kurikulum.html"</code>.</li>
  <li><strong>Link ke bagian halaman:</strong> pakai tanda pagar, misalnya <code>href="#kontak"</code>, lalu beri tujuan <code>id="kontak"</code> pada elemen yang dituju.</li>
  <li><strong>Link email:</strong> <code>href="mailto:nama@contoh.com"</code>.</li>
</ul>

<div class="tips">
  <strong>Kesalahan yang sering terjadi:</strong> lupa menulis <code>https://</code> di link luar. Tanpa itu, browser menganggapnya nama file di folder kamu sendiri, jadi link-nya malah nggak ketemu.
</div>

<h3>Waktunya Praktik!</h3>
<p>Buat daftar 3 makanan favoritmu, lalu tambahkan satu link ke situs yang kamu suka. Coba juga bikin kata "penting" jadi tebal dan kata "banget" jadi miring.</p>
`,
    kodeAwalHTML: `<h1>Daftar Favoritku</h1>

<p>Makanan yang <strong>wajib</strong> aku coba:</p>
<ul>
  <li>Nasi goreng</li>
  <li>...</li>
  <li>...</li>
</ul>

<p>Langkah bikin teh manis:</p>
<ol>
  <li>Seduh teh</li>
  <li>Tambah gula</li>
  <li>Aduk</li>
</ol>

<p>Situs favoritku:
  <a href="https://www.wikipedia.org" target="_blank" rel="noopener">Wikipedia</a>
</p>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  padding: 8px 16px;
}

a {
  color: #0284c7;
}

mark {
  background: #fde68a;
}`,
    kuis: [
      {
        pertanyaan: 'Tag mana yang dipakai untuk membuat daftar bernomor (1, 2, 3, ...)?',
        pilihan: ['<ul>', '<ol>', '<li>', '<list>'],
        jawabanBenar: 1,
        penjelasan: '<ol> (ordered list) menghasilkan daftar bernomor. <ul> menghasilkan daftar berpoin, dan <li> adalah itemnya.'
      },
      {
        pertanyaan: 'Atribut mana yang menentukan alamat tujuan sebuah link?',
        pilihan: ['src', 'link', 'href', 'url'],
        jawabanBenar: 2,
        penjelasan: 'Alamat tujuan ditulis di atribut href, misalnya <a href="kurikulum.html">.'
      },
      {
        pertanyaan: 'Agar link terbuka di tab baru, atribut apa yang ditambahkan?',
        pilihan: ['target="_blank"', 'open="new"', 'tab="baru"', 'href="_new"'],
        jawabanBenar: 0,
        penjelasan: 'target="_blank" membuka link di tab baru. Sebaiknya ditambah rel="noopener" supaya lebih aman.'
      },
      {
        pertanyaan: 'Tag mana yang dipakai untuk menandai teks yang PENTING (tampil tebal dan bermakna)?',
        pilihan: ['<strong>', '<em>', '<mark>', '<sub>'],
        jawabanBenar: 0,
        penjelasan: '<strong> menandai teks penting. <em> untuk penekanan (miring), <mark> untuk stabilo, dan <sub> untuk teks kecil di bawah baris.'
      },
      {
        pertanyaan: 'Di dalam <ul> atau <ol>, setiap item daftar dibungkus dengan tag ...',
        pilihan: ['<item>', '<li>', '<p>', '<dd>'],
        jawabanBenar: 1,
        penjelasan: 'Setiap item daftar ditulis di dalam <li> (list item).'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 3 - Menampilkan Gambar (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 3,
    judul: 'Menampilkan Gambar',
    kategori: 'HTML',
    durasi: '5 menit',
    youtubeId: 'UB1O30fR-EE',
    materiHTML: `
<h2>Menampilkan Gambar</h2>
<p>Gambar ditampilkan dengan tag <code>&lt;img&gt;</code> yang nggak punya penutup. Dua atribut wajibnya: <code>src</code> (lokasi file gambar) dan <code>alt</code> (teks pengganti kalau gambar gagal tampil, sekaligus dibacakan untuk pengguna tunanetra). Kamu juga bisa mengatur ukuran dengan <code>width</code>.</p>
<pre><code>&lt;img src="foto-kucing.jpg" alt="Kucing oren sedang tidur" width="300"&gt;</code></pre>
<div class="tips">
  <strong>Tips:</strong> Tulis <code>alt</code> yang menjelaskan isi gambar, bukan cuma "gambar" atau "foto".
</div>
`,
    kodeAwalHTML: `<h2>Gambar Pertamaku</h2>
<img
  src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='120'><rect width='240' height='120' fill='%2338BDF8'/><text x='120' y='68' font-size='22' text-anchor='middle' fill='white'>Halo Gambar!</text></svg>"
  alt="Kotak biru bertuliskan Halo Gambar"
  width="240">
<p>Coba ubah angka width di atas jadi 120.</p>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

img {
  border-radius: 12px;
}`,
    kuis: [
      {
        pertanyaan: 'Atribut mana yang berisi teks pengganti jika gambar gagal tampil?',
        pilihan: ['src', 'alt', 'title', 'href'],
        jawabanBenar: 1,
        penjelasan: 'Atribut alt berisi teks pengganti gambar. Ini juga dibacakan oleh pembaca layar untuk pengguna tunanetra.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 4 - Tabel & Formulir Dasar (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 4,
    judul: 'Tabel & Formulir Dasar',
    kategori: 'HTML',
    durasi: '5 menit',
    youtubeId: 'UB1O30fR-EE',
    materiHTML: `
<h2>Tabel & Formulir Dasar</h2>
<p>Tabel dibuat dengan <code>&lt;table&gt;</code>, baris dengan <code>&lt;tr&gt;</code>, sel judul kolom dengan <code>&lt;th&gt;</code>, dan sel isi dengan <code>&lt;td&gt;</code>. Sementara formulir dibuat dengan <code>&lt;form&gt;</code> yang berisi kolom isian seperti <code>&lt;input&gt;</code>, ditemani <code>&lt;label&gt;</code> sebagai nama kolomnya dan <code>&lt;button&gt;</code> untuk mengirim.</p>
<pre><code>&lt;label for="nama"&gt;Nama:&lt;/label&gt;
&lt;input type="text" id="nama"&gt;
&lt;button&gt;Kirim&lt;/button&gt;</code></pre>
<div class="tips">
  <strong>Tips:</strong> Nilai <code>for</code> pada label harus sama dengan <code>id</code> pada input, supaya klik di label otomatis memilih kolomnya.
</div>
`,
    kodeAwalHTML: `<h2>Jadwal Pelajaran</h2>
<table>
  <tr>
    <th>Hari</th>
    <th>Pelajaran</th>
  </tr>
  <tr>
    <td>Senin</td>
    <td>Matematika</td>
  </tr>
  <tr>
    <td>Selasa</td>
    <td>Informatika</td>
  </tr>
</table>

<h2>Kenalan Yuk</h2>
<label for="nama">Nama:</label>
<input type="text" id="nama" placeholder="Tulis namamu">
<button>Kirim</button>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

table {
  border-collapse: collapse;
}

th, td {
  border: 1px solid #94a3b8;
  padding: 8px 14px;
}`,
    kuis: [
      {
        pertanyaan: 'Tag mana yang dipakai untuk satu BARIS di dalam tabel?',
        pilihan: ['<td>', '<th>', '<tr>', '<row>'],
        jawabanBenar: 2,
        penjelasan: '<tr> (table row) adalah satu baris tabel. Di dalamnya ada sel-sel <th> atau <td>.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 5 - Wadah & HTML Semantik (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 5,
    judul: 'Wadah & HTML Semantik',
    kategori: 'HTML',
    durasi: '5 menit',
    youtubeId: 'UB1O30fR-EE',
    materiHTML: `
<h2>Wadah & HTML Semantik</h2>
<p><code>&lt;div&gt;</code> adalah wadah serbaguna untuk mengelompokkan elemen. Tapi supaya kodenya lebih mudah dipahami (oleh manusia, mesin pencari, dan pembaca layar), HTML punya tag <strong>semantik</strong> yang namanya menjelaskan fungsinya: <code>&lt;header&gt;</code> untuk kepala halaman, <code>&lt;nav&gt;</code> untuk menu, <code>&lt;main&gt;</code> untuk isi utama, <code>&lt;section&gt;</code> untuk satu bagian isi, dan <code>&lt;footer&gt;</code> untuk kaki halaman.</p>
<pre><code>&lt;header&gt;...&lt;/header&gt;
&lt;main&gt;
  &lt;section&gt;...&lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre>
<div class="tips">
  <strong>Tips:</strong> Kalau elemen itu punya fungsi jelas, pakai tag semantik. Pakai <code>&lt;div&gt;</code> hanya kalau nggak ada tag yang cocok.
</div>
`,
    kodeAwalHTML: `<header>
  <h1>Blog Kecilku</h1>
  <nav>
    <a href="#">Beranda</a>
    <a href="#">Tentang</a>
  </nav>
</header>

<main>
  <section>
    <h2>Tulisan Pertama</h2>
    <p>Halo semuanya, ini tulisan pertamaku!</p>
  </section>
</main>

<footer>
  <p>Dibuat dengan semangat belajar.</p>
</footer>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header, footer {
  background: #1e293b;
  color: white;
  padding: 12px 20px;
}

nav a {
  color: #38bdf8;
  margin-right: 12px;
}

main {
  padding: 8px 20px;
}`,
    kuis: [
      {
        pertanyaan: 'Tag semantik mana yang cocok untuk kumpulan menu navigasi?',
        pilihan: ['<footer>', '<nav>', '<section>', '<main>'],
        jawabanBenar: 1,
        penjelasan: '<nav> dipakai untuk kumpulan link navigasi atau menu.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 6 - Selektor, Warna & Font CSS (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 6,
    judul: 'Selektor, Warna & Font CSS',
    kategori: 'CSS',
    durasi: '5 menit',
    youtubeId: 'yfoY53QXEnI',
    materiHTML: `
<h2>Selektor, Warna & Font CSS</h2>
<p>CSS (Cascading Style Sheets) adalah bahasa untuk mempercantik tampilan HTML. Aturannya terdiri dari <strong>selektor</strong> (siapa yang mau didandani) dan <strong>deklarasi</strong> (cara mendandaninya). Selektor bisa berupa nama tag (<code>p</code>), class (<code>.kartu</code>), atau id (<code>#judul</code>). Warna bisa ditulis dengan nama (<code>tomato</code>), kode hex (<code>#38bdf8</code>), atau <code>rgb()</code>.</p>
<pre><code>p {
  color: #38bdf8;
  font-size: 18px;
  font-family: Arial, sans-serif;
}</code></pre>
<div class="tips">
  <strong>Tips:</strong> Class dipakai berulang di banyak elemen, sedangkan id hanya untuk satu elemen unik.
</div>
`,
    kodeAwalHTML: `<h1 id="judul">Belajar CSS</h1>
<p>Ini paragraf biasa.</p>
<p class="penting">Ini paragraf penting.</p>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

#judul {
  color: tomato;
}

.penting {
  color: #0284c7;
  font-size: 22px;
  font-weight: bold;
}`,
    kuis: [
      {
        pertanyaan: 'Selektor mana yang dipakai untuk memilih elemen dengan class="kartu"?',
        pilihan: ['#kartu', '.kartu', 'kartu', '*kartu'],
        jawabanBenar: 1,
        penjelasan: 'Class dipilih dengan tanda titik di depannya: .kartu. Sedangkan id memakai tanda pagar: #kartu.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 7 - Rahasia Box Model CSS (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 7,
    judul: 'Rahasia Box Model CSS',
    kategori: 'CSS',
    durasi: '5 menit',
    youtubeId: 'yfoY53QXEnI',
    materiHTML: `
<h2>Rahasia Box Model CSS</h2>
<p>Di mata CSS, setiap elemen adalah sebuah kotak. Kotak itu punya empat lapisan, dari dalam ke luar: <strong>content</strong> (isinya), <strong>padding</strong> (jarak isi ke garis tepi), <strong>border</strong> (garis tepi), dan <strong>margin</strong> (jarak kotak ke elemen lain). Kalau paham ini, mengatur jarak dan ukuran jadi jauh lebih gampang.</p>
<pre><code>.kotak {
  padding: 16px;
  border: 2px solid #38bdf8;
  margin: 20px;
}</code></pre>
<div class="tips">
  <strong>Tips:</strong> Tambahkan <code>box-sizing: border-box;</code> supaya padding dan border sudah dihitung di dalam lebar kotak.
</div>
`,
    kodeAwalHTML: `<div class="kotak">Aku sebuah kotak.</div>
<div class="kotak">Aku kotak kedua.</div>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

.kotak {
  background: #e0f2fe;
  padding: 16px;
  border: 3px solid #0284c7;
  margin: 20px 0;
}`,
    kuis: [
      {
        pertanyaan: 'Bagian box model mana yang berada PALING LUAR?',
        pilihan: ['padding', 'border', 'content', 'margin'],
        jawabanBenar: 3,
        penjelasan: 'Urutan dari dalam ke luar: content, padding, border, margin. Jadi margin adalah lapisan paling luar.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 8 - Efek Hover & Transisi (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 8,
    judul: 'Efek Hover & Transisi',
    kategori: 'CSS',
    durasi: '5 menit',
    youtubeId: 'yfoY53QXEnI',
    materiHTML: `
<h2>Efek Hover & Transisi</h2>
<p><code>:hover</code> adalah aturan CSS yang aktif saat kursor berada di atas sebuah elemen. Kalau perubahan tampilannya langsung loncat, terasa kaku. Tambahkan <code>transition</code> supaya perubahannya mengalir halus dalam waktu tertentu.</p>
<pre><code>.tombol {
  background: #38bdf8;
  transition: background 0.3s;
}
.tombol:hover {
  background: #0284c7;
}</code></pre>
<div class="tips">
  <strong>Tips:</strong> Taruh <code>transition</code> di aturan <em>biasa</em> (bukan di <code>:hover</code>), supaya animasinya jalan saat masuk maupun keluar.
</div>
`,
    kodeAwalHTML: `<button class="tombol">Arahkan kursor ke sini</button>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 16px;
}

.tombol {
  background: #38bdf8;
  color: #0f172a;
  border: 0;
  padding: 12px 22px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s, transform 0.3s;
}

.tombol:hover {
  background: #0284c7;
  color: white;
  transform: translateY(-3px);
}`,
    kuis: [
      {
        pertanyaan: 'Properti CSS mana yang membuat perubahan tampilan berjalan halus, bukan langsung loncat?',
        pilihan: ['hover', 'transition', 'display', 'position'],
        jawabanBenar: 1,
        penjelasan: 'transition mengatur durasi perubahan nilai CSS sehingga terlihat mengalir. :hover hanya menentukan kapan efeknya aktif.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 9 - Tata Letak Flexbox (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 9,
    judul: 'Tata Letak Flexbox',
    kategori: 'CSS',
    durasi: '5 menit',
    youtubeId: 'yfoY53QXEnI',
    materiHTML: `
<h2>Tata Letak Flexbox</h2>
<p>Flexbox adalah cara modern untuk menata elemen dalam satu baris atau kolom. Cukup beri <code>display: flex</code> pada elemen pembungkus (induk), maka anak-anaknya otomatis berjajar. Atur arah dengan <code>flex-direction</code>, sebar posisinya dengan <code>justify-content</code>, rapikan sejajar tegaknya dengan <code>align-items</code>, dan beri jarak dengan <code>gap</code>.</p>
<pre><code>.baris {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}</code></pre>
<div class="tips">
  <strong>Tips:</strong> Aturan flex dipasang di <em>induk</em>-nya, bukan di anak-anaknya.
</div>
`,
    kodeAwalHTML: `<div class="baris">
  <div class="item">Satu</div>
  <div class="item">Dua</div>
  <div class="item">Tiga</div>
</div>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 16px;
}

.baris {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.item {
  background: #38bdf8;
  color: #0f172a;
  padding: 20px;
  border-radius: 10px;
  font-weight: bold;
}`,
    kuis: [
      {
        pertanyaan: 'Properti apa yang diberikan pada elemen induk untuk mengaktifkan Flexbox?',
        pilihan: ['display: flex;', 'position: flex;', 'flex: parent;', 'layout: flex;'],
        jawabanBenar: 0,
        penjelasan: 'display: flex; dipasang di elemen induk, lalu anak-anaknya otomatis menjadi flex item.'
      }
    ]
  },

  /* ------------------------------------------------------------------
     MODUL 10 - Desain Responsif & Proyek Akhir Link-in-Bio (KERANGKA)
     ------------------------------------------------------------------ */
  {
    id: 10,
    judul: 'Desain Responsif & Proyek Akhir Link-in-Bio',
    kategori: 'CSS',
    durasi: '5 menit',
    youtubeId: 'yfoY53QXEnI',
    materiHTML: `
<h2>Desain Responsif & Proyek Akhir</h2>
<p>Desain responsif artinya tampilan webmu tetap nyaman di layar HP maupun laptop. Alat utamanya adalah <strong>media query</strong>, yaitu aturan CSS yang hanya aktif pada lebar layar tertentu. Di proyek akhir, kamu akan membuat halaman <em>Link-in-Bio</em>: satu halaman berisi fotomu, nama, dan deretan tombol link ke akun-akunmu.</p>
<pre><code>@media (min-width: 600px) {
  .kartu {
    max-width: 480px;
  }
}</code></pre>
<div class="tips">
  <strong>Tips:</strong> Rancang tampilan untuk layar HP dulu, baru tambahkan media query untuk layar yang lebih besar. Pendekatan ini disebut <em>mobile-first</em>.
</div>
`,
    kodeAwalHTML: `<div class="kartu">
  <div class="avatar">A</div>
  <h1>Nama Kamu</h1>
  <p>Pelajar yang lagi belajar koding</p>
  <a class="link" href="#">Instagram</a>
  <a class="link" href="#">YouTube</a>
  <a class="link" href="#">Portofolio</a>
</div>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  background: #0f172a;
  margin: 0;
  padding: 24px 16px;
  display: flex;
  justify-content: center;
}

.kartu {
  width: 100%;
  max-width: 340px;
  text-align: center;
  color: white;
}

.avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 12px;
  border-radius: 50%;
  background: #38bdf8;
  color: #0f172a;
  font-size: 34px;
  font-weight: bold;
  display: grid;
  place-items: center;
}

.link {
  display: block;
  margin-top: 10px;
  padding: 12px;
  border-radius: 10px;
  background: #1e293b;
  color: white;
  text-decoration: none;
}

.link:hover {
  background: #38bdf8;
  color: #0f172a;
}

@media (min-width: 600px) {
  .kartu {
    max-width: 420px;
  }
}`,
    kuis: [
      {
        pertanyaan: 'Fitur CSS mana yang dipakai untuk mengubah tampilan berdasarkan lebar layar?',
        pilihan: ['@media', '@import', ':hover', '@font-face'],
        jawabanBenar: 0,
        penjelasan: '@media (media query) membuat aturan CSS hanya aktif pada kondisi tertentu, misalnya lebar layar minimal 600px.'
      }
    ]
  }

];


/* =====================================================================
   TANTANGAN HARIAN - 5 misi koding mini
   ===================================================================== */
const TANTANGAN_HARIAN = [
  {
    judul: 'Kartu Perkenalan Diri',
    level: 'Pemula',
    deskripsi: 'Buat kartu perkenalan singkat yang berisi namamu, kelasmu, dan satu hobi.',
    petunjuk: 'Pakai <h1> untuk nama, lalu <p> untuk kelas dan hobi. Tambahkan warna pada judul lewat CSS.',
    kodeAwalHTML: `<h1>Nama Kamu</h1>
<p>Kelas: ...</p>
<p>Hobi: ...</p>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

h1 {
  /* Ubah warna judulnya di sini */
}`
  },
  {
    judul: 'Daftar Belanja',
    level: 'Pemula',
    deskripsi: 'Buat daftar belanja berisi minimal 4 barang, lalu jadikan satu barang yang paling penting tampil tebal.',
    petunjuk: 'Pakai <ul> dan <li>. Untuk teks tebal, bungkus dengan <strong>.',
    kodeAwalHTML: `<h2>Daftar Belanja</h2>
<ul>
  <li>Buku tulis</li>
  <!-- Tambahkan barang lainnya -->
</ul>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 8px 16px;
}

li {
  margin-bottom: 6px;
}`
  },
  {
    judul: 'Tombol yang Hidup',
    level: 'Pemula',
    deskripsi: 'Buat tombol yang berubah warna dan sedikit naik saat kursor diarahkan ke atasnya.',
    petunjuk: 'Pakai :hover untuk mengubah warna, lalu tambahkan transition di aturan biasa agar perubahannya halus.',
    kodeAwalHTML: `<button class="tombol">Klik aku</button>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 16px;
}

.tombol {
  background: #38bdf8;
  color: #0f172a;
  border: 0;
  padding: 12px 22px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
}

/* Tulis aturan .tombol:hover di bawah ini */`
  },
  {
    judul: 'Tiga Kotak Sejajar',
    level: 'Menengah',
    deskripsi: 'Susun tiga kotak berwarna supaya berjajar rapi dalam satu baris, dengan jarak yang sama di antaranya.',
    petunjuk: 'Beri display: flex dan gap pada .baris (induknya). Jangan lupa pasang pada induk, bukan pada kotaknya.',
    kodeAwalHTML: `<div class="baris">
  <div class="kotak merah">1</div>
  <div class="kotak kuning">2</div>
  <div class="kotak biru">3</div>
</div>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  padding: 16px;
}

.baris {
  /* Tambahkan display: flex dan gap di sini */
}

.kotak {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: bold;
  color: white;
}

.merah { background: #ef4444; }
.kuning { background: #f59e0b; }
.biru { background: #0284c7; }`
  },
  {
    judul: 'Kartu Profil Responsif',
    level: 'Menengah',
    deskripsi: 'Buat kartu profil yang lebarnya penuh di layar HP, tapi dibatasi dan berada di tengah saat layar lebar.',
    petunjuk: 'Pakai max-width dan margin: 0 auto. Lalu tambahkan @media (min-width: 600px) untuk menambah padding pada layar lebar.',
    kodeAwalHTML: `<div class="kartu">
  <h2>Nama Kamu</h2>
  <p>Aku suka belajar koding setiap hari.</p>
</div>`,
    kodeAwalCSS: `body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 16px;
  background: #f1f5f9;
}

.kartu {
  background: white;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
  /* Tambahkan max-width dan margin di sini */
}

/* Tulis media query di bawah ini */`
  }
];
