# Lembar Observasi Praktikum Minggu 13

Nama / NIM : Magalis Mifta Khuddin Firmansyah / 60225042

> Kolom "output aktual" ditulis apa adanya dari hasil pengujian (Chrome + Live Server).

| No | Langkah / state | Input atau aksi | Output aktual | Sesuai? | Catatan |
|---|---|---|---|---|---|
| 1 | 1.6 Refaktor | Kirim form kosong | "Nama minimal 3 karakter. Pilih salah satu kategori. Pesan minimal 10 karakter. Centang persetujuan sebelum mengirim." | Ya | Keempat galat tampil sekaligus |
| 2 | 1.6 Refaktor | Kirim form valid (Budi Santoso, pemesanan, pesan 27 karakter, setuju dicentang) | "Halo, saya Budi Santoso ingin menyampaikan pesan mengenai pemesanan: Mau pesan monstera dua pot" | Ya | Form di-reset setelah sukses |
| 3 | 1.6 Refaktor | Centang buletin | "Terima kasih! Tips merawat tanaman akan dikirim ke kotak masukmu."; saat dicentang lagi (batal): "Langganan buletin dibatalkan." | Ya | Teks sedikit berbeda dari modul karena tema HijauKu |
| 4 | 2.5 success | Klik Muat ulang | "6 item koleksi berhasil dimuat." dan 6 kartu | Ya | |
| 5 | 2.5 empty | Klik Uji data kosong | "Belum ada tanaman atau perlengkapan untuk ditampilkan." dan 0 kartu | Ya | |
| 6 | 2.5 error | Klik Uji error 404 | "Gagal memuat data: HTTP 404 Not Found. Periksa koneksi lalu coba lagi." dan 0 kartu | Ya | |
| 7 | 2.6 a11y | Tab + Enter | Tab berurutan menampilkan outline emas 3px pada tombol dan gambar; Enter pada "Uji data kosong" memicu state empty; Enter pada gambar kaktus menulis "Dipilih: Kaktus Mini Berbunga". Elemen status: role="status", aria-live="polite", aria-busy true saat loading lalu false | Ya | Loading juga terbukti (aria-busy="true", 0 kartu) saat jaringan diperlambat |
| 8 | Console | Seluruh pengujian | Tidak ada Uncaught error; hanya satu pesan 404 yang sengaja dipicu tombol Uji error 404 | Ya | Lihat console-404.txt |
