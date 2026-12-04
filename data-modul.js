const DAFTAR_MODUL = [
  {
    id: 1,
    judul: "Kerangka Dasar & Teks HTML",
    kategori: "HTML",
    durasi: "5 menit",
    youtubeId: "NBZ9Ro6UKV8", // WPU - HTML Dasar: Pendahuluan HTML
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Bayangkan kamu sedang membangun sebuah rumah. <strong>HTML (HyperText Markup Language)</strong> adalah batu bata, tiang, dan dinding yang membentuk kerangka dasar rumah tersebut. Tanpa HTML, halaman website tidak akan punya isi apa pun yang bisa dilihat.</p>
      <p>Browser seperti Chrome bekerja dengan membaca <strong>tag HTML</strong>—yaitu label pembungkus bertanda kurung sudut (<code>&lt;...&gt;</code>) yang memberi tahu browser mana bagian yang harus ditampilkan sebagai judul besar, dan mana yang berupa paragraf biasa.</p>

      <h4>2. Tag & Atribut Penting</h4>
      <ul>
        <li><code>&lt;!DOCTYPE html&gt;</code> : Penanda di baris paling atas bahwa dokumen ini memakai standar HTML5 modern.</li>
        <li><code>&lt;html&gt;</code> : Pembungkus utama seluruh kode halaman website.</li>
        <li><code>&lt;head&gt;</code> : Bagian "otak" halaman yang menyimpan informasi pengaturan dan judul tab browser (<code>&lt;title&gt;</code>), tidak tampil di layar utama.</li>
        <li><code>&lt;body&gt;</code> : Bagian "badan" halaman tempat semua teks, gambar, dan tombol yang dilihat pengunjung diletakkan.</li>
        <li><code>&lt;h1&gt;</code> sampai <code>&lt;h6&gt;</code> : Judul atau tajuk utama. <code>&lt;h1&gt;</code> ukurannya paling besar, sedangkan <code>&lt;h6&gt;</code> paling kecil.</li>
        <li><code>&lt;p&gt;</code> : Membuat paragraf teks biasa dengan jarak baris otomatis yang rapi.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Profil pertamaku&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Halo, Dunia Koding!&lt;/h1&gt;
    &lt;h2&gt;Tentang Saya&lt;/h2&gt;
    &lt;p&gt;Ini adalah halaman web pertama yang saya buat sendiri.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Hampir semua tag HTML berpasangan: ada tag pembuka seperti <code>&lt;p&gt;</code> dan wajib ditutup dengan garis miring <code>&lt;/p&gt;</code>. Jika lupa menutup tag judul <code>&lt;h1&gt;</code>, seluruh teks di bawahnya akan ikut berubah menjadi raksasa!</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<h1>Halo, Nama Saya Raka!</h1>
<h2>Siswa SMP Kelas 7</h2>
<p>Selamat datang di website pertamaku. Hari ini aku mulai belajar cara kerja kerangka HTML.</p>
<p>Coba ubah teks di dalam tag ini dan lihat hasilnya!</p>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #1e293b;
}`,
    kuis: [
      {
        pertanyaan: "Di bagian manakah kita menuliskan teks atau gambar agar tampil di layar utama website?",
        pilihan: ["Di dalam tag <head>", "Di dalam tag <body>", "Di dalam tag <title>", "Di luar tag <html>"],
        jawabanBenar: 1,
        penjelasan: "Semua konten visual yang dilihat pengunjung wajib diletakkan di dalam tag <body>, sedangkan <head> hanya berisi pengaturan halaman."
      },
      {
        pertanyaan: "Tag manakah yang menghasilkan ukuran judul paling besar dan paling penting di halaman?",
        pilihan: ["<h6>", "<h3>", "<h1>", "<p>"],
        jawabanBenar: 2,
        penjelasan: "<h1> adalah heading tingkat pertama dengan ukuran paling besar, biasanya dipakai untuk judul utama halaman."
      },
      {
        pertanyaan: "Apa yang terjadi jika kita lupa menutup tag <h1> di bagian atas halaman?",
        pilihan: ["Website otomatis tertutup", "Teks di bawahnya ikut tampil besar seperti judul", "Muncul layar merah error", "Paragraf hilang semua"],
        jawabanBenar: 1,
        penjelasan: "Browser akan menganggap seluruh teks setelahnya masih bagian dari <h1> sampai menemukan tag penutup </h1>."
      }
    ]
  },
  {
    id: 2,
    judul: "Format Teks, Daftar & Link",
    kategori: "HTML",
    durasi: "5 menit",
    youtubeId: "NBZ9Ro6UKV8", // Ganti dengan ID WPU episode List & Hyperlink jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Artikel yang panjang akan membosankan kalau bentuknya hanya paragraf polos. HTML menyediakan tag khusus untuk menebalkan kata penting, membuat daftar poin yang rapi, serta memasang <strong>hyperlink</strong> (tautan) agar pengunjung bisa berpindah ke halaman lain hanya dengan sekali klik.</p>
      <p>Anggap saja tag <code>&lt;a&gt;</code> (<em>anchor</em>) seperti pintu penghubung antar-ruangan di internet. Tanpa tautan, setiap halaman website akan terisolasi sendirian.</p>

      <h4>2. Tag & Atribut Penting</h4>
      <ul>
        <li><code>&lt;strong&gt;</code> &amp; <code>&lt;em&gt;</code> : Menebalkan teks penting (<strong>bold</strong>) dan memiringkan teks (<em>italic</em>).</li>
        <li><code>&lt;ul&gt;</code> (<em>Unordered List</em>) : Daftar berpoin titik (bullet) untuk urutan bebas, seperti daftar hobi.</li>
        <li><code>&lt;ol&gt;</code> (<em>Ordered List</em>) : Daftar bernomor (1, 2, 3) untuk langkah berurutan, seperti resep masakan.</li>
        <li><code>&lt;li&gt;</code> (<em>List Item</em>) : Pembungkus tiap baris item di dalam <code>&lt;ul&gt;</code> maupun <code>&lt;ol&gt;</code>.</li>
        <li><code>&lt;a href="..."&gt;</code> : Membuat tautan. Atribut <code>href</code> diisi alamat tujuan, dan tambahkan <code>target="_blank"</code> jika ingin link terbuka di tab baru.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>&lt;h3&gt;Langkah Belajar Koding:&lt;/h3&gt;
&lt;ol&gt;
  &lt;li&gt;Pelajari &lt;strong&gt;HTML&lt;/strong&gt; untuk kerangka&lt;/li&gt;
  &lt;li&gt;Pelajari &lt;em&gt;CSS&lt;/em&gt; untuk desain&lt;/li&gt;
&lt;/ol&gt;

&lt;a href="https://www.w3schools.com" target="_blank"&gt;
  Buka Referensi W3Schools
&lt;/a&gt;</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Saat menulis alamat website eksternal di dalam <code>href</code>, jangan lupa menyertakan <code>https://</code> di depannya. Jika tidak ditulis, browser akan mengira alamat tersebut adalah nama file lokal di foldermu.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<h2>3 Game & Aplikasi Favoritku</h2>
<ul>
  <li><strong>Minecraft</strong> - seru buat bangun kreativitas</li>
  <li><em>Acode</em> - aplikasi ngedit kode di HP</li>
  <li>Browser Chrome</li>
</ul>

<p>Cari referensi belajar tambahan di <a href="https://www.w3schools.com" target="_blank">W3Schools</a>.</p>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  padding: 16px;
  line-height: 1.6;
}
a {
  color: #0284c7;
  font-weight: bold;
}`,
    kuis: [
      {
        pertanyaan: "Tag apa yang paling tepat digunakan untuk membuat daftar langkah memasak yang harus berurutan dari 1 sampai 5?",
        pilihan: ["<ul>", "<ol>", "<p>", "<list>"],
        jawabanBenar: 1,
        penjelasan: "<ol> (Ordered List) secara otomatis memberikan penomoran berurutan pada setiap item <li> di dalamnya."
      },
      {
        pertanyaan: "Fungsi atribut target=\"_blank\" pada tag <a> adalah...",
        pilihan: ["Menghapus link setelah diklik", "Membuka halaman tujuan di tab browser baru", "Membuat teks link berkedip", "Mengubah warna link menjadi putih"],
        jawabanBenar: 1,
        penjelasan: "target=\"_blank\" memerintahkan browser membuka tautan di tab baru sehingga pengunjung tidak meninggalkan websitemu."
      },
      {
        pertanyaan: "Atribut wajib pada tag <a> untuk menentukan alamat tujuan link adalah...",
        pilihan: ["src", "link", "href", "alt"],
        jawabanBenar: 2,
        penjelasan: "href (Hypertext Reference) adalah atribut yang menyimpan alamat URL atau nama file tujuan tautan."
      }
    ]
  },
  {
    id: 3,
    judul: "Menampilkan Gambar",
    kategori: "HTML",
    durasi: "5 menit",
    youtubeId: "NBZ9Ro6UKV8", // Ganti dengan ID WPU episode Image jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Gambar membuat halaman website langsung hidup dan mudah dipahami. Di HTML, gambar dimasukkan menggunakan tag <code>&lt;img&gt;</code> yang bersifat <strong>self-closing</strong> (tag tunggal yang tidak butuh pasangan penutup seperti <code>&lt;/img&gt;</code>).</p>
      <p>Kamu bisa memanggil gambar dari dua sumber: <strong>gambar lokal</strong> (file foto yang disimpan satu folder dengan file HTML-mu) atau <strong>link internet</strong> (alamat URL gambar yang sudah online).</p>

      <h4>2. Tag & Atribut Penting</h4>
      <ul>
        <li><code>&lt;img&gt;</code> : Tag utama untuk menampilkan gambar di halaman.</li>
        <li><code>src="..."</code> (<em>Source</em>) : Alamat lokasi file gambar berada, misalnya <code>"foto.jpg"</code> atau URL lengkap berawalan <code>https://</code>.</li>
        <li><code>alt="..."</code> (<em>Alternative Text</em>) : Teks pengganti yang muncul jika internet lambat atau file gambar gagal dimuat. Sangat penting juga untuk pembaca layar tunanetra.</li>
        <li><code>width="..."</code> : Mengatur lebar gambar dalam satuan piksel (misal <code>width="200"</code>). Tinggi gambar otomatis menyesuaikan agar tidak gepeng.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>&lt;h3&gt;Avatar Profil&lt;/h3&gt;
&lt;img 
  src="https://api.dicebear.com/7.x/bottts/svg?seed=Koding" 
  alt="Ilustrasi robot koding" 
  width="140"
&gt;</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Penyebab gambar gagal tampil (muncul ikon gambar pecah) paling sering adalah <strong>salah huruf besar-kecil</strong> pada nama file (misalnya file aslinya <code>Logo.PNG</code> tapi ditulis <code>logo.png</code>). Pastikan nama dan ekstensinya sama persis!</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<h2>Kartu Avatar Saya</h2>
<img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Pelajar" alt="Avatar karakter pelajar" width="150">
<p>Coba ganti kata <strong>Pelajar</strong> di bagian akhir link src dengan namamu sendiri!</p>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  text-align: center;
  padding: 20px;
}
img {
  border-radius: 50%;
  background: #e2e8f0;
  padding: 8px;
}`,
    kuis: [
      {
        pertanyaan: "Manakah penulisan tag gambar HTML yang benar?",
        pilihan: ["<img>foto.jpg</img>", "<image src=\"foto.jpg\">", "<img src=\"foto.jpg\" alt=\"Foto profil\">", "<a img=\"foto.jpg\">"],
        jawabanBenar: 2,
        penjelasan: "Tag gambar menggunakan <img> (tanpa tag penutup) dengan atribut src untuk lokasi gambar dan alt untuk teks alternatif."
      },
      {
        pertanyaan: "Apa kegunaan utama atribut alt pada tag <img>?",
        pilihan: ["Mengatur kecerahan gambar", "Menampilkan teks keterangan saat gambar gagal dimuat", "Membuat gambar bisa diklik", "Memperbesar ukuran file gambar"],
        jawabanBenar: 1,
        penjelasan: "Atribut alt menampilkan deskripsi teks bila gambar gagal dimuat sekaligus membantu mesin pencari dan pembaca layar."
      },
      {
        pertanyaan: "Jika kita hanya mengatur atribut width=\"200\" tanpa menulis height, apa yang terjadi pada gambar?",
        pilihan: ["Gambar menjadi hilang", "Tinggi gambar otomatis menyesuaikan secara proporsional", "Gambar melebar gepeng", "Muncul error di browser"],
        jawabanBenar: 1,
        penjelasan: "Browser secara otomatis menghitung tinggi gambar yang proporsional agar gambar tidak terlihat gepeng atau tertarik."
      }
    ]
  },
  {
    id: 4,
    judul: "Tabel & Formulir Dasar",
    kategori: "HTML",
    durasi: "5 menit",
    youtubeId: "NBZ9Ro6UKV8", // Ganti dengan ID WPU episode Table & Form jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Saat perlu menampilkan data rapi berbaris dan berkolom—seperti jadwal pelajaran atau daftar nilai—kita memakai <strong>Tabel HTML</strong>. Sedangkan jika ingin pengunjung bisa mengetik nama, memilih opsi, dan mengirim pesan, kita memakai <strong>Formulir (Form)</strong>.</p>
      <p>Anggap saja tabel seperti kotak lembar kerja Excel, sedangkan formulir adalah kertas isian pendaftaran yang punya kotak ketik dan tombol kirim.</p>

      <h4>2. Tag & Atribut Penting</h4>
      <ul>
        <li><code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, <code>&lt;td&gt;</code> : <code>&lt;table&gt;</code> membungkus tabel, <code>&lt;tr&gt;</code> membuat baris baru (<em>table row</em>), <code>&lt;th&gt;</code> untuk judul kolom tebal, dan <code>&lt;td&gt;</code> untuk isi sel data.</li>
        <li><code>&lt;form&gt;</code> : Wadah pembungkus seluruh elemen formulir.</li>
        <li><code>&lt;label&gt;</code> : Teks keterangan di atas atau di samping kotak input.</li>
        <li><code>&lt;input type="..."&gt;</code> : Kotak isian. Tipe paling umum: <code>type="text"</code> (teks biasa), <code>type="email"</code>, dan <code>type="password"</code>. Tambahkan <code>placeholder="..."</code> untuk teks bayangan petunjuk.</li>
        <li><code>&lt;button type="submit"&gt;</code> : Tombol aksi untuk mengirim isi formulir.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th&gt;Hari&lt;/th&gt;
    &lt;th&gt;Materi Belajar&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Senin&lt;/td&gt;
    &lt;td&gt;HTML Dasar&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;

&lt;form&gt;
  &lt;label&gt;Nama Kamu:&lt;/label&gt;&lt;br&gt;
  &lt;input type="text" placeholder="Ketik namamu..."&gt;
  &lt;button type="button"&gt;Kirim&lt;/button&gt;
&lt;/form&gt;</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Pastikan jumlah tag <code>&lt;td&gt;</code> di setiap baris <code>&lt;tr&gt;</code> sama dengan jumlah judul kolom <code>&lt;th&gt;</code> di baris paling atas agar susunan kolom tabel tidak miring atau bolong.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<h3>Jadwal Belajar Mingguan</h3>
<table>
  <tr>
    <th>Hari</th>
    <th>Target</th>
  </tr>
  <tr>
    <td>Sabtu</td>
    <td>Bikin Tabel HTML</td>
  </tr>
  <tr>
    <td>Minggu</td>
    <td>Belajar Warna CSS</td>
  </tr>
</table>

<h3>Form Gabung Klub Koding</h3>
<form>
  <input type="text" placeholder="Tulis nama panggilanmu...">
  <button type="button" onclick="alert('Halo! Pendaftaran berhasil dicoba.')">Daftar</button>
</form>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
th, td { border: 1px solid #94a3b8; padding: 8px; text-align: left; }
th { background: #e2e8f0; }
input, button { padding: 8px; margin-top: 6px; }`,
    kuis: [
      {
        pertanyaan: "Tag HTML manakah yang digunakan untuk membuat satu baris baru di dalam tabel?",
        pilihan: ["<td>", "<th>", "<tr>", "<row>"],
        jawabanBenar: 2,
        penjelasan: "<tr> adalah singkatan dari Table Row yang berfungsi membuat baris horizontal baru di dalam tabel."
      },
      {
        pertanyaan: "Apa perbedaan utama antara tag <th> dan <td>?",
        pilihan: ["<th> untuk gambar, <td> untuk teks", "<th> untuk judul kolom (otomatis tebal), <td> untuk isi sel biasa", "<th> untuk baris, <td> untuk kolom", "Tidak ada perbedaan sama sekali"],
        jawabanBenar: 1,
        penjelasan: "<th> (Table Header) dipakai pada baris judul kolom sehingga teksnya otomatis tebal dan rata tengah."
      },
      {
        pertanyaan: "Atribut pada <input> yang menampilkan teks petunjuk samar di dalam kotak sebelum pengguna mengetik adalah...",
        pilihan: ["alt", "title", "placeholder", "value"],
        jawabanBenar: 2,
        penjelasan: "placeholder menampilkan teks panduan sementara di dalam kotak input dan otomatis hilang saat pengguna mulai mengetik."
      }
    ]
  },
  {
    id: 5,
    judul: "Wadah & HTML Semantik",
    kategori: "HTML",
    durasi: "5 menit",
    youtubeId: "NBZ9Ro6UKV8", // Ganti dengan ID WPU episode Semantic HTML jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Saat membuat website sungguhan, puluhan elemen tidak dibiarkan berceceran begitu saja, melainkan dikelompokkan ke dalam wadah. Dulu semua wadah memakai tag netral bernama <code>&lt;div&gt;</code>, namun terlalu banyak <code>&lt;div&gt;</code> membuat kode membingungkan.</p>
      <p>Hadirnya <strong>HTML Semantik</strong> seperti memberi papan nama ruangan di rumah: ada ruang tamu (<code>&lt;header&gt;</code>), ruang utama (<code>&lt;main&gt;</code>), dan bagian bawah (<code>&lt;footer&gt;</code>). Kode jadi jauh lebih mudah dibaca manusia maupun mesin pencari Google!</p>

      <h4>2. Tag & Atribut Penting</h4>
      <ul>
        <li><code>&lt;header&gt;</code> : Bagian kepala halaman atau artikel (biasanya berisi logo dan judul utama).</li>
        <li><code>&lt;nav&gt;</code> : Wadah khusus untuk menu navigasi tautan antarhalaman.</li>
        <li><code>&lt;main&gt;</code> : Bagian inti utama yang memuat isi terpenting dari sebuah halaman.</li>
        <li><code>&lt;section&gt;</code> &amp; <code>&lt;article&gt;</code> : Membagi konten menjadi beberapa bab bagian atau satu tulisan artikel utuh.</li>
        <li><code>&lt;footer&gt;</code> : Bagian kaki di paling bawah halaman untuk hak cipta dan info kontak.</li>
        <li><code>&lt;div&gt;</code> &amp; <code>&lt;span&gt;</code> : Wadah netral (kotak blok &amp; pembungkus teks sebaris) jika memang tidak ada tag semantik yang cocok.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>&lt;header&gt;
  &lt;h1&gt;Blog Koding Pelajar&lt;/h1&gt;
  &lt;nav&gt;
    &lt;a href="#home"&gt;Beranda&lt;/a&gt; | &lt;a href="#artikel"&gt;Artikel&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;

&lt;main&gt;
  &lt;article&gt;
    &lt;h2&gt;Kenapa HTML Semantik Itu Penting?&lt;/h2&gt;
    &lt;p&gt;Struktur kode jadi rapi dan ramah mesin pencari.&lt;/p&gt;
  &lt;/article&gt;
&lt;/main&gt;

&lt;footer&gt;
  &lt;p&gt;Dibuat oleh Siswa Kelas 7&lt;/p&gt;
&lt;/footer&gt;</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Gunakan tag <code>&lt;main&gt;</code> hanya <strong>satu kali</strong> dalam satu halaman website untuk membungkus isi utamanya, dan jangan meletakkannya di dalam <code>&lt;header&gt;</code> atau <code>&lt;footer&gt;</code>.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<header>
  <h1>Catatan Belajar Web</h1>
  <nav>
    <a href="#">Beranda</a> • <a href="#">Profil</a>
  </nav>
</header>

<main>
  <section>
    <h2>Artikel Hari Ini</h2>
    <p>Aku baru saja menamatkan tahap dasar HTML dengan struktur semantik yang rapi!</p>
  </section>
</main>

<footer>
  <small>© 2026 Proyek Web Pertamaku</small>
</footer>`,
    kodeAwalCSS: `body { font-family: sans-serif; margin: 0; padding: 16px; }
header { background: #1e293b; color: white; padding: 12px; border-radius: 8px; }
header a { color: #38bdf8; text-decoration: none; }
main { margin: 16px 0; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
footer { text-align: center; color: #64748b; }`,
    kuis: [
      {
        pertanyaan: "Tag semantik manakah yang paling tepat untuk membungkus deretan menu navigasi utama website?",
        pilihan: ["<footer>", "<nav>", "<aside>", "<span>"],
        jawabanBenar: 1,
        penjelasan: "<nav> (Navigation) dirancang khusus untuk menampung kumpulan tautan navigasi utama halaman."
      },
      {
        pertanyaan: "Apa keuntungan utama menggunakan tag semantik seperti <header> dan <article> dibanding memakai <div> untuk semuanya?",
        pilihan: ["Halaman otomatis memiliki warna gelap", "Kode lebih mudah dibaca manusia dan lebih dipahami mesin pencari", "Website tidak perlu CSS lagi", "Ukuran file gambar otomatis mengecil"],
        jawabanBenar: 1,
        penjelasan: "Tag semantik memberi makna jelas pada setiap bagian struktur halaman bagi developer maupun mesin pencari."
      },
      {
        pertanyaan: "Bagian informasi hak cipta dan tautan kontak di bagian paling bawah website sebaiknya diletakkan di dalam tag...",
        pilihan: ["<head>", "<main>", "<footer>", "<top>"],
        jawabanBenar: 2,
        penjelasan: "<footer> adalah penanda standar untuk bagian kaki/bawah suatu halaman atau bagian artikel."
      }
    ]
  },
  {
    id: 6,
    judul: "Selektor, Warna & Font CSS",
    kategori: "CSS",
    durasi: "5 menit",
    youtubeId: "CleFk3BZB3g", // WPU - CSS Dasar: Pendahuluan CSS
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Jika HTML adalah kerangka rumah dari batu bata, maka <strong>CSS (Cascading Style Sheets)</strong> adalah cat tembok, pilihan keramik, dan dekorasi yang membuat rumah tersebut terlihat indah dan nyaman dipandang.</p>
      <p>Cara kerja CSS sangat sederhana: pertama kita pilih elemen HTML mana yang mau dihias memakai <strong>Selektor</strong>, lalu kita tentukan aturan gayanya (misalnya mengubah warna teks atau jenis huruf) di dalam tanda kurung kurawal <code>{ ... }</code>.</p>

      <h4>2. Properti CSS Penting</h4>
      <ul>
        <li><strong>Selektor Tag, Class &amp; ID :</strong> Menulis <code>p { ... }</code> memilih semua paragraf; menulis <code>.kartu { ... }</code> (pakai titik) memilih elemen dengan atribut <code>class="kartu"</code>; menulis <code>#judul { ... }</code> (pakai pagar) memilih elemen unik <code>id="judul"</code>.</li>
        <li><code>color</code> &amp; <code>background-color</code> : Mengatur warna tulisan dan warna latar belakang elemen (bisa memakai nama warna seperti <code>skyblue</code> atau kode hex seperti <code>#0f172a</code>).</li>
        <li><code>font-family</code> &amp; <code>font-size</code> : Mengganti jenis huruf (misalnya <code>sans-serif</code> agar rapi) dan ukuran tulisan (misalnya <code>18px</code>).</li>
        <li><code>text-align</code> : Mengatur perataan teks (<code>left</code>, <code>center</code>, atau <code>right</code>).</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>/* Memilih berdasarkan nama tag */
body {
  background-color: #0f172a;
  color: #f8fafc;
  font-family: sans-serif;
}

/* Memilih berdasarkan class */
.sorotan {
  color: #38bdf8;
  font-size: 20px;
  text-align: center;
}</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Setiap baris aturan di dalam CSS <strong>wajib diakhiri titik koma (<code>;</code>)</strong>. Lupa satu titik koma saja bisa membuat baris aturan CSS tepat di bawahnya tidak terbaca oleh browser.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<h1 id="judul-utama">Belajar Mewarnai Web</h1>
<p>Ini adalah paragraf biasa dengan gaya standar.</p>
<p class="teks-keren">Paragraf ini memakai class khusus supaya warnanya cerah!</p>`,
    kodeAwalCSS: `body {
  background-color: #1e293b;
  color: #e2e8f0;
  font-family: sans-serif;
  padding: 16px;
}

#judul-utama {
  color: #38bdf8;
  text-align: center;
}

.teks-keren {
  background-color: #0284c7;
  color: white;
  padding: 10px;
  font-size: 16px;
}`,
    kuis: [
      {
        pertanyaan: "Simbol apa yang digunakan di depan nama selektor CSS untuk memilih elemen yang memiliki atribut class=\"tombol\"?",
        pilihan: ["Tanda pagar (#tombol)", "Tanda titik (.tombol)", "Tanda bintang (*tombol)", "Tanpa simbol (tombol)"],
        jawabanBenar: 1,
        penjelasan: "Dalam CSS, tanda titik (.) digunakan untuk memilih atribut class, sedangkan tanda pagar (#) digunakan untuk id."
      },
      {
        pertanyaan: "Properti CSS manakah yang berfungsi mengubah warna latar belakang sebuah kotak atau halaman?",
        pilihan: ["color", "font-color", "background-color", "border-color"],
        jawabanBenar: 2,
        penjelasan: "background-color mengatur warna latar belakang elemen, sedangkan color mengatur warna teksnya."
      },
      {
        pertanyaan: "Tanda baca apa yang wajib diletakkan di akhir setiap baris deklarasi properti CSS?",
        pilihan: ["Titik dua (:)", "Titik koma (;)", "Koma (,)", "Garis miring (/)"],
        jawabanBenar: 1,
        penjelasan: "Titik koma (;) menandai berakhirnya satu aturan properti CSS sebelum berlanjut ke properti berikutnya."
      }
    ]
  },
  {
    id: 7,
    judul: "Rahasia Box Model CSS",
    kategori: "CSS",
    durasi: "5 menit",
    youtubeId: "CleFk3BZB3g", // Ganti dengan ID WPU episode Box Model jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Di mata CSS, setiap elemen di halaman website sebenarnya adalah sebuah <strong>kotak persegi panjang</strong>. Konsep <strong>Box Model</strong> mengatur ukuran kotak serta jarak ruang di dalam maupun di luar kotak agar tampilan website tidak saling menempel dan sesak.</p>
      <p>Bayangkan kamu mengirim paket hadiah: isinya adalah <strong>konten</strong>, busa pelindung di dalam kardus adalah <strong>padding</strong>, dinding kardusnya adalah <strong>border</strong>, dan jarak aman antara kardusmu dengan kardus orang lain adalah <strong>margin</strong>.</p>

      <h4>2. Properti CSS Penting</h4>
      <ul>
        <li><code>padding</code> : Jarak ruang <strong>di dalam</strong> kotak antara teks dengan garis tepi.</li>
        <li><code>border</code> &amp; <code>border-radius</code> : Garis bingkai kotak (misal <code>2px solid #38bdf8</code>) dan kelengkungan sudut kotak (misal <code>12px</code> untuk sudut tumpul, atau <code>999px</code> untuk bentuk kapsul).</li>
        <li><code>margin</code> : Jarak ruang <strong>di luar</strong> kotak untuk mendorong elemen lain agar tidak berdempetan.</li>
        <li><code>box-sizing: border-box;</code> : Aturan penyelamat agar penambahan <code>padding</code> dan <code>border</code> tidak membuat lebar kotak membengkak melebihi ukuran yang ditetapkan.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>.kartu-profil {
  box-sizing: border-box;
  width: 260px;
  padding: 20px;
  border: 2px solid #38bdf8;
  border-radius: 14px;
  margin: 16px auto;
  background-color: #f8fafc;
}</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Untuk menengahkan sebuah kotak blok (seperti kartu atau wadah utama) ke tengah layar secara horizontal, beri nilai <code>width</code> tertentu lalu tulis <code>margin: 0 auto;</code>.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<div class="kartu">
  <h3>Kartu Pelajar Koding</h3>
  <p>Perhatikan jarak nyaman antara teks dan garis tepi berkat properti padding.</p>
</div>

<div class="kartu">
  <h3>Kartu Kedua</h3>
  <p>Jarak antar kedua kartu ini diatur oleh margin.</p>
</div>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  background: #f1f5f9;
  padding: 16px;
}

.kartu {
  box-sizing: border-box;
  background: white;
  padding: 16px;
  border: 2px solid #0284c7;
  border-radius: 12px;
  margin-bottom: 16px;
}`,
    kuis: [
      {
        pertanyaan: "Properti CSS manakah yang mengatur jarak ruang DI DALAM kotak antara teks dengan garis tepi (border)?",
        pilihan: ["margin", "padding", "spacing", "gap"],
        jawabanBenar: 1,
        penjelasan: "padding memberikan ruang napas di bagian dalam antara isi konten dan garis tepi kotak."
      },
      {
        pertanyaan: "Jika ingin membuat sudut kartu atau tombol terlihat melengkung halus, properti apa yang digunakan?",
        pilihan: ["border-style", "border-width", "border-radius", "corner-round"],
        jawabanBenar: 2,
        penjelasan: "border-radius mengatur seberapa melengkung keempat sudut sebuah elemen kotak."
      },
      {
        pertanyaan: "Apa fungsi penting dari properti box-sizing: border-box?",
        pilihan: ["Menghapus garis border otomatis", "Menjaga total lebar kotak tetap sesuai width meski ditambah padding dan border", "Membuat kotak otomatis berada di tengah layar", "Mengubah kotak menjadi lingkaran"],
        jawabanBenar: 1,
        penjelasan: "Dengan border-box, padding dan border dihitung di dalam total ukuran width sehingga tata letak tidak meluber."
      }
    ]
  },
  {
    id: 8,
    judul: "Efek Hover, Bayangan & Transisi",
    kategori: "CSS",
    durasi: "5 menit",
    youtubeId: "CleFk3BZB3g", // Ganti dengan ID WPU episode CSS3 Transition & Box Shadow jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Website modern terasa "hidup" dan responsif karena memberikan reaksi visual saat kursor mouse diarahkan ke tombol atau kartu. Di CSS, kondisi saat kursor menyentuh elemen disebut <strong>pseudo-class <code>:hover</code></strong>.</p>
      <p>Supaya perubahan warna atau gerakan tombol tidak terjadi secara kaku dan mendadak, kita menambahkan <strong><code>transition</code></strong> yang berfungsi seperti peredam kejut sehingga animasinya berjalan mulus dalam hitungan sepersekian detik.</p>

      <h4>2. Properti CSS Penting</h4>
      <ul>
        <li><code>selector:hover { ... }</code> : Gaya khusus yang aktif hanya ketika kursor diarahkan ke atas elemen tersebut.</li>
        <li><code>cursor: pointer;</code> : Mengubah ikon panah mouse menjadi ikon jari telunjuk agar pengguna tahu elemen itu bisa diklik.</li>
        <li><code>box-shadow</code> : Menambahkan bayangan di belakang kotak (contoh: <code>0 8px 16px rgba(0,0,0,0.15)</code>).</li>
        <li><code>transition</code> : Mengatur durasi kehalusan perubahan gaya (contoh: <code>all 0.3s ease</code> berarti semua perubahan berlangsung mulus selama 0,3 detik).</li>
        <li><code>transform: translateY(-3px);</code> : Menggeser posisi elemen sedikit ke atas saat disentuh agar terlihat melayang.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>.tombol-keren {
  background-color: #0284c7;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tombol-keren:hover {
  background-color: #0369a1;
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(2, 132, 199, 0.4);
}</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Selalu tulis properti <code>transition</code> pada <strong>selektor keadaan normal</strong> (misalnya <code>.tombol</code>), bukan di dalam <code>.tombol:hover</code>. Jika ditaruh di dalam <code>:hover</code>, efek mulusnya hanya terjadi saat kursor masuk tetapi langsung patah saat kursor pergi.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<div class="wadah">
  <p>Sentuh atau ketuk tombol di bawah ini untuk melihat efek transisinya:</p>
  <button class="tombol-aksi">Mulai Tantangan</button>
</div>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  padding: 24px;
  text-align: center;
}

.tombol-aksi {
  background-color: #38bdf8;
  color: #0f172a;
  font-weight: bold;
  font-size: 16px;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tombol-aksi:hover {
  background-color: #0284c7;
  color: white;
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(2, 132, 199, 0.35);
}`,
    kuis: [
      {
        pertanyaan: "Penulisan selektor CSS yang benar untuk mengubah gaya tombol saat disentuh kursor adalah...",
        pilihan: [".tombol-hover", ".tombol:hover", ".tombol::touch", ":hover.tombol"],
        jawabanBenar: 1,
        penjelasan: "Pseudo-class :hover ditulis menempel langsung di belakang nama selektor menggunakan tanda titik dua."
      },
      {
        pertanyaan: "Di manakah properti transition sebaiknya diletakkan agar animasi berjalan mulus baik saat kursor masuk maupun keluar?",
        pilihan: ["Di dalam selektor keadaan normal (.tombol)", "Di dalam selektor .tombol:hover saja", "Di dalam tag <head>", "Di dalam properti box-shadow"],
        jawabanBenar: 0,
        penjelasan: "Meletakkan transition pada selektor dasar membuat transisi berlaku dua arah (saat hover aktif maupun saat kembali normal)."
      },
      {
        pertanyaan: "Properti CSS yang berfungsi memberikan efek bayangan lembut di luar kotak kartu adalah...",
        pilihan: ["text-shadow", "box-shadow", "border-blur", "drop-color"],
        jawabanBenar: 1,
        penjelasan: "box-shadow memberikan bayangan pada elemen kotak, sedangkan text-shadow khusus untuk bayangan huruf."
      }
    ]
  },
  {
    id: 9,
    judul: "Tata Letak Modern dengan Flexbox",
    kategori: "CSS",
    durasi: "5 menit",
    youtubeId: "CleFk3BZB3g", // Ganti dengan ID WPU episode CSS Flexbox jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Secara bawaan, elemen HTML seperti <code>&lt;div&gt;</code> selalu menumpuk lurus dari atas ke bawah. Lalu bagaimana cara menyusun tiga kartu fitur agar berjajar rapi ke samping, atau menaruh logo di kiri dan menu di kanan?</p>
      <p>Jawabannya adalah <strong>Flexbox (Flexible Box)</strong>. Bayangkan Flexbox seperti rak pajangan pintar: cukup pasang <code>display: flex;</code> pada wadah induknya, maka seluruh kotak anak di dalamnya otomatis berbaris rapi dan mudah diatur perataannya.</p>

      <h4>2. Properti CSS Penting</h4>
      <ul>
        <li><code>display: flex;</code> : Mengaktifkan mode Flexbox pada wadah pembungkus (<em>parent</em>).</li>
        <li><code>justify-content</code> : Mengatur perataan anak elemen secara <strong>horizontal (mendatar)</strong>. Nilai populer: <code>center</code> (tengah), <code>space-between</code> (mentok kiri-kanan), dan <code>space-around</code>.</li>
        <li><code>align-items</code> : Mengatur perataan anak elemen secara <strong>vertikal (atas-bawah)</strong>, misalnya <code>align-items: center;</code>.</li>
        <li><code>gap</code> : Memberi jarak celah yang seragam antar-kotak di dalam wadah flex (contoh: <code>gap: 12px;</code>).</li>
        <li><code>flex-wrap: wrap;</code> : Mengizinkan kotak turun ke baris bawah secara otomatis jika lebar layar HP tidak cukup menampungnya ke samping.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>.baris-kartu {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.item-kartu {
  background: #38bdf8;
  padding: 16px;
  border-radius: 8px;
}</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Kesalahan paling umum saat belajar Flexbox adalah menaruh <code>display: flex</code> atau <code>justify-content</code> pada kartu anaknya, padahal aturan tersebut <strong>harus dipasang pada wadah pembungkus luarnya</strong>.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<div class="wadah-flex">
  <div class="kotak">1. HTML</div>
  <div class="kotak">2. CSS</div>
  <div class="kotak">3. JS</div>
</div>`,
    kodeAwalCSS: `body {
  font-family: sans-serif;
  padding: 16px;
}

.wadah-flex {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  background: #1e293b;
  padding: 20px;
  border-radius: 12px;
}

.kotak {
  background: #38bdf8;
  color: #0f172a;
  font-weight: bold;
  padding: 16px 20px;
  border-radius: 8px;
}`,
    kuis: [
      {
        pertanyaan: "Di elemen manakah properti display: flex harus dituliskan agar tiga kartu di dalamnya berjajar ke samping?",
        pilihan: ["Di dalam tag <body> saja", "Di elemen wadah induk (parent) yang membungkus ketiga kartu tersebut", "Di salah satu kartu saja", "Di dalam tag <title>"],
        jawabanBenar: 1,
        penjelasan: "Flexbox bekerja dengan mengatur elemen-elemen anak langsung di dalam wadah pembungkus (parent) yang diberi display: flex."
      },
      {
        pertanyaan: "Properti Flexbox manakah yang mengatur posisi kotak-kotak ke tengah secara mendatar (horizontal)?",
        pilihan: ["align-items: center", "justify-content: center", "text-align: middle", "flex-direction: middle"],
        jawabanBenar: 1,
        penjelasan: "justify-content mengatur distribusi dan perataan item sepanjang sumbu utama (horizontal pada flex default)."
      },
      {
        pertanyaan: "Apa fungsi properti flex-wrap: wrap pada tampilan layar HP yang sempit?",
        pilihan: ["Menyembunyikan kotak yang tidak muat", "Membuat kotak otomatis turun ke baris berikutnya agar tidak gepeng", "Mengecilkan ukuran huruf menjadi 5px", "Menghapus jarak gap antar kotak"],
        jawabanBenar: 1,
        penjelasan: "flex-wrap: wrap mencegah kotak terjepit di layar sempit dengan memindahkannya rapi ke baris baru di bawahnya."
      }
    ]
  },
  {
    id: 10,
    judul: "Desain Responsif & Proyek Akhir Link-in-Bio",
    kategori: "CSS",
    durasi: "5 menit",
    youtubeId: "CleFk3BZB3g", // Ganti dengan ID WPU episode Responsive / Media Query jika diinginkan
    materiHTML: `
      <h4>1. Apa Itu & Kegunaannya</h4>
      <p>Website yang bagus harus tetap nyaman dilihat baik di layar laptop yang lebar maupun di layar HP yang sempit. Teknik menyesuaikan tata letak secara otomatis berdasarkan ukuran layar perangkat disebut <strong>Responsive Web Design</strong>.</p>
      <p>Sebagai proyek penutup level HTML &amp; CSS, kita akan menggabungkan seluruh ilmu dari Modul 1 sampai 9 menjadi halaman profil <strong>Link-in-Bio</strong> (mirip Linktree) yang siap dipakai!</p>

      <h4>2. Properti CSS Penting</h4>
      <ul>
        <li><code>max-width: 420px;</code> &amp; <code>width: 100%;</code> : Membuat kartu profil maksimal selebar 420px di laptop, tetapi otomatis menyusut mengikuti lebar layar saat dibuka di HP.</li>
        <li><code>@media (max-width: 600px) { ... }</code> : Aturan <strong>Media Query</strong> yang hanya berlaku jika lebar layar perangkat 600px ke bawah (ukuran layar HP).</li>
        <li><code>display: block;</code> pada tautan <code>&lt;a&gt;</code> : Mengubah link tautan menjadi tombol penuh selebar kartu agar mudah diketuk jari di HP.</li>
      </ul>

      <h4>3. Contoh Kode Lengkap</h4>
      <pre><code>.kartu-bio {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  text-align: center;
}

@media (max-width: 600px) {
  .kartu-bio {
    padding: 16px;
  }
}</code></pre>

      <h4>4. Tips Anti-Error</h4>
      <p>Hindari memberi ukuran lebar tetap yang besar seperti <code>width: 800px;</code> pada kartu karena akan memaksa pengguna HP menggeser layar ke samping. Gunakan kombinasi <code>width: 100%; max-width: 420px;</code> agar selalu pas di semua layar.</p>
      <p><small><em>Sumber acuan materi: Web Programming UNPAS &amp; W3Schools.</em></small></p>
    `,
    kodeAwalHTML: `<div class="bio-card">
  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=DevSMP" alt="Foto Profil" class="avatar">
  <h1>Raka Pratama</h1>
  <p class="bio">Pelajar SMP • Suka Ngoding Web &amp; Desain</p>
  
  <div class="links">
    <a href="#" class="btn-link">Proyek Website Pertamaku</a>
    <a href="#" class="btn-link">Profil GitHub Saya</a>
    <a href="#" class="btn-link">Catatan Belajar HTML &amp; CSS</a>
  </div>
</div>`,
    kodeAwalCSS: `* { box-sizing: border-box; }
body {
  font-family: sans-serif;
  background: #0f172a;
  color: #f8fafc;
  padding: 20px;
  margin: 0;
}
.bio-card {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
}
.avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  border: 3px solid #38bdf8;
  background: #0f172a;
}
.bio { color: #94a3b8; font-size: 14px; margin-bottom: 20px; }
.btn-link {
  display: block;
  background: #38bdf8;
  color: #0f172a;
  text-decoration: none;
  font-weight: bold;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 10px;
  transition: 0.2s;
}
.btn-link:hover {
  background: #7dd3fc;
  transform: translateY(-2px);
}`,
    kuis: [
      {
        pertanyaan: "Kombinasi properti CSS manakah yang paling aman agar kartu tidak terlalu lebar di laptop namun tetap pas di layar HP?",
        pilihan: ["width: 900px;", "width: 100%; max-width: 420px;", "height: 100%; min-width: 800px;", "width: 50px;"],
        jawabanBenar: 1,
        penjelasan: "width: 100% membuat elemen mengikuti layar sempit HP, sementara max-width: 420px membatasi agar tidak terlalu melar di layar laptop."
      },
      {
        pertanyaan: "Kapan aturan CSS di dalam @media (max-width: 600px) akan dijalankan oleh browser?",
        pilihan: ["Saat layar lebarnya lebih dari 1000px", "Saat lebar layar perangkat 600px atau lebih kecil", "Hanya saat HP dalam mode pesawat", "Setiap jam 6 sore"],
        jawabanBenar: 1,
        penjelasan: "max-width: 600px berarti aturan di dalamnya aktif ketika lebar viewport berada pada rentang 0 sampai 600 piksel."
      },
      {
        pertanyaan: "Mengapa tautan <a> pada halaman Link-in-Bio sering diberi properti display: block?",
        pilihan: ["Agar tautan tidak bisa diklik", "Agar tautan berubah menjadi tombol penuh selebar kartu yang mudah diketuk di HP", "Agar teks tautan hilang", "Agar tautan berpindah ke pojok kanan atas"],
        jawabanBenar: 1,
        penjelasan: "Secara bawaan tag <a> bersifat inline (selebar teks saja); display: block menjadikannya kotak tombol penuh yang nyaman ditekan."
      }
    ]
  }
];

const TANTANGAN_HARIAN = [
  {
    judul: "Tombol Kapsul Interaktif",
    level: "Pemula",
    deskripsi: "Ubah tombol kotak biasa di editor menjadi tombol berbentuk kapsul bulat (pill button) yang berubah warna saat disentuh kursor.",
    petunjuk: "Gunakan border-radius: 999px pada .btn dan tambahkan selektor .btn:hover untuk mengubah warna latarnya.",
    kodeAwalHTML: `<button class="btn">Klik Saya!</button>`,
    kodeAwalCSS: `body { padding: 24px; font-family: sans-serif; text-align: center; }
.btn {
  background: #0284c7;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  cursor: pointer;
}`
  },
  {
    judul: "Kartu Kutipan Dark Mode",
    level: "Pemula",
    deskripsi: "Hias kutipan motivasi di bawah ini menjadi kartu dark mode modern dengan garis tepi biru cerah dan jarak dalam yang lega.",
    petunjuk: "Tambahkan background-color gelap (#1e293b), color terang (#f8fafc), padding: 20px, dan border-radius: 12px.",
    kodeAwalHTML: `<div class="quote-box">
  <p>"Kode terbaik adalah kode yang terus kamu latih setiap hari."</p>
  <small>- Catatan Pelajar Koding</small>
</div>`,
    kodeAwalCSS: `body { padding: 20px; font-family: sans-serif; }
.quote-box {
  /* Tulis gaya CSS-mu di sini */
}`
  },
  {
    judul: "Navbar Sederhana dengan Flexbox",
    level: "Menengah",
    deskripsi: "Susun logo di sebelah kiri dan daftar menu di sebelah kanan dalam satu baris horizontal yang rapi.",
    petunjuk: "Gunakan display: flex, justify-content: space-between, dan align-items: center pada .navbar.",
    kodeAwalHTML: `<nav class="navbar">
  <div class="logo"><strong>KodingSMP</strong></div>
  <div class="menu">
    <a href="#">Beranda</a>
    <a href="#">Modul</a>
  </div>
</nav>`,
    kodeAwalCSS: `body { margin: 0; font-family: sans-serif; }
.navbar {
  background: #0f172a;
  color: white;
  padding: 14px 20px;
}
.menu a { color: #38bdf8; text-decoration: none; margin-left: 12px; }`
  },
  {
    judul: "Resep Makanan Terstruktur",
    level: "Pemula",
    deskripsi: "Buat daftar bahan memakai poin titik (<ul>) dan langkah memasak memakai nomor berurut (<ol>).",
    petunjuk: "Gunakan tag <ul><li>...</li></ul> untuk bahan dan <ol><li>...</li></ol> untuk langkah pembuatan.",
    kodeAwalHTML: `<h2>Resep Mie Goreng Spesial</h2>
<h3>Bahan-bahan:</h3>
<!-- Buat daftar bahan dengan ul di bawah ini -->

<h3>Cara Membuat:</h3>
<!-- Buat langkah berurutan dengan ol di bawah ini -->`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; line-height: 1.6; }`
  },
  {
    judul: "Lencana Status Online",
    level: "Menengah",
    deskripsi: "Buat lencana hijau kecil bertuliskan 'Online' dengan sudut melengkung dan huruf tebal yang rapi.",
    petunjuk: "Beri background: #22c55e, color: #052e16, padding: 4px 12px, dan border-radius: 999px pada .badge.",
    kodeAwalHTML: `<p>Status Server Belajar: <span class="badge">Online</span></p>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 20px; }
.badge {
  font-weight: bold;
}`
  },
  {
    judul: "Galeri 3 Kartu Sejajar",
    level: "Menengah",
    deskripsi: "Susun ketiga kartu hobi agar tampil bersebelahan ke samping dengan jarak celah 10px antar kartu.",
    petunjuk: "Tambahkan display: flex, gap: 10px, dan flex-wrap: wrap pada .galeri.",
    kodeAwalHTML: `<div class="galeri">
  <div class="card">Koding</div>
  <div class="card">Desain</div>
  <div class="card">Gaming</div>
</div>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
.card {
  background: #e0f2fe;
  border: 1px solid #0284c7;
  padding: 20px;
  border-radius: 8px;
  font-weight: bold;
}`
  },
  {
    judul: "Formulir Saran Cepat",
    level: "Pemula",
    deskripsi: "Lengkapi formulir masukan dengan kotak input teks dan tombol kirim yang nyaman diklik.",
    petunjuk: "Tambahkan tag <input type=\"text\" placeholder=\"Tulis saranmu...\"> dan <button>Kirim</button> di dalam <form>.",
    kodeAwalHTML: `<h3>Kirim Ide Materi Baru</h3>
<form>
  <!-- Tambahkan input dan tombol di sini -->
</form>`,
    kodeAwalCSS: `body { font-family: sans-serif; padding: 16px; }
input, button { padding: 10px; border-radius: 6px; border: 1px solid #94a3b8; }
button { background: #0284c7; color: white; border: none; margin-left: 4px; }`
  }
];
