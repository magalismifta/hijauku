# HijauKu: Galeri Tanaman Hias

Magalis Mifta Khuddin Firmansyah · NIM 60225042

Tugas Pemrograman Web I (INF2511) · Pertemuan 13 — ES6, Modular JS, Fetch API.
Struktur folder mengikuti proyek `demo/` dan modul praktikum; yang diganti hanya tema dan judul.

Semua berkas JavaScript memakai **ES Modules**, sehingga halaman **wajib**
dijalankan melalui server lokal — membuka `index.html` lewat `file://`
akan gagal dengan pesan CORS.

## Menjalankan

```bash
cd hijauku
python3 -m http.server 8013
# buka http://localhost:8013
```

Alternatif: ekstensi **Live Server** di VS Code.

## Struktur

```
hijauku/
├── index.html            halaman galeri + form + buletin
├── css/style.css         tampilan tropis + embun + daun bergoyang + transisi masuk
├── js/
│   ├── utils.js          formatRupiah(), formatPesan(), el()
│   ├── api.js            ambilJSON() — pembungkus fetch + cek respons.ok
│   ├── galeri.js         render kartu + empat state antarmuka
│   ├── form.js           validasi form kontak
│   ├── newsletter.js     interaksi checkbox buletin
│   ├── transisi.js       transisi muncul tiap bagian saat di-scroll
│   └── app.js            titik masuk: tombol & pemuatan awal
├── data/
│   ├── produk.json       6 item: 3 tanaman, 1 pot, 2 perlengkapan
│   └── produk-kosong.json  [] untuk menguji state kosong
├── img/                  6 foto produk (.jpg) + 2 ornamen SVG (daun-palem, kembang-sepatu)
└── bukti/                screenshot 4 state, cuplikan Console, lembar observasi
```

Catatan tampilan: huruf **Gloock** dan **Plus Jakarta Sans** dimuat dari Google Fonts,
jadi butuh koneksi internet. Tanpa internet, halaman tetap tampil memakai huruf cadangan.
Embun (beberapa tetes besar yang muncul-hilang pelan, sengaja sedikit dan berjauhan agar tidak membentuk pola rapat) dan daun yang bergoyang dibuat murni dengan CSS.
Transisi muncul antar bagian memakai `IntersectionObserver` di `js/transisi.js`.
Semua animasi otomatis berhenti bila sistem memakai pengaturan *reduce motion*.

## Skenario uji empat state

| State | Cara memicu | Yang harus terlihat |
|---|---|---|
| loading | klik **Muat ulang** | status "Memuat koleksi tanaman…" lalu kartu muncul |
| empty | klik **Uji data kosong** | status "Belum ada tanaman atau perlengkapan…" tanpa kartu |
| success | pemuatan normal | 6 kartu + "6 item koleksi berhasil dimuat." |
| error | klik **Uji error 404** | status merah "Gagal memuat data: HTTP 404 …" |

## Fitur ES6 yang dipakai (dengan lokasi baris)

| Fitur | Lokasi | Kode |
|---|---|---|
| `let` / `const` | `js/galeri.js:5-9`, `js/utils.js:11` | `const grid = document.querySelector("#grid-produk");` |
| Arrow function | `js/form.js:8-11`, `js/galeri.js:33`, `js/galeri.js:48-49`, `js/app.js:8-10` | `kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));` |
| Template literal | `js/utils.js:7`, `js/galeri.js:34`, `js/galeri.js:78` | `` `Dipilih: ${produk.nama}` `` |
| Destructuring | `js/utils.js:6`, `js/form.js:31` | `export function formatPesan({ nama, kategori, pesan })` |
| Spread | `js/api.js:3`, `js/galeri.js:77` | `grid.replaceChildren(...data.map(kartuProduk));` |
| Default parameter | `js/api.js:2`, `js/galeri.js:64`, `js/utils.js:10` | `export async function muatGaleri(url = "data/produk.json")` |
| Modul `export` / `import` | `js/galeri.js:2-3`, `js/api.js:2`, `js/utils.js:2,6,10`, `js/app.js:2` | `import { ambilJSON } from "./api.js";` |
| `async` / `await` | `js/api.js:2-3`, `js/galeri.js:64,70` | `const data = await ambilJSON(url);` |
| Nullish coalescing `??` | `js/galeri.js:17` | `KELAS_STATUS[state] ?? "status"` |

Penanganan 404 (mengapa `fetch` tidak melempar error untuk 404): `js/api.js:5-8`
memeriksa `respons.ok` lalu melempar `Error`; error itu ditangkap `catch` di `js/galeri.js`
dan ditampilkan sebagai state error.

## Pemenuhan tugas

| Perintah tugas | Bukti |
|---|---|
| Buat `js/galeri.js` untuk interaksi galeri | `js/galeri.js` (87 baris) |
| Klik gambar menampilkan nama produk di bawah galeri, bukan `alert()` | `#nama-terpilih` berada di bawah `#grid-produk` (`index.html`), diisi di `js/galeri.js:34`; dapat juga lewat keyboard (Enter/Spasi) |
| Efek hover memakai `classList` (mouseenter/mouseleave) | `js/galeri.js:48-49` |
| Minimal lima fitur ES6 + baris kode | Tabel di atas (9 fitur) |
| Data dari `data/produk.json` lewat `ambilJSON()` + empat state | `js/api.js`, `js/galeri.js`; bukti pada folder `bukti/` |
| Tautan repository, screenshot empat state, cuplikan Console | Lihat di bawah |

## Bukti praktikum

Folder `bukti/`:

| Berkas | Isi |
|---|---|
| `1-loading.png` | State loading (jaringan diperlambat agar tampak) |
| `2-empty.png` | State empty (klik Uji data kosong) |
| `3-success.png` | State success (6 kartu) |
| `4-error.png` | State error (klik Uji error 404) |
| `console-404.txt` | Cuplikan Console untuk `HTTP 404` |
| `lembar-observasi.md` | Lembar observasi 8 baris |

Tautan repository: https://github.com/magalismifta/hijauku

Situs (GitHub Pages): https://magalismifta.github.io/hijauku/
