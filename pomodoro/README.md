# Pomodoro Timer

Pomodoro timer sederhana dengan mode fokus dan istirahat. Aplikasi dibuat tanpa framework atau dependency, menggunakan HTML, CSS, dan JavaScript biasa.

## Menjalankan aplikasi

Buka `index.html` langsung di browser, atau jalankan server lokal dari root repository:

```bash
python3 -m http.server
```

Kemudian buka `http://localhost:8000/pomodoro/`.

## Cara menggunakan

- **Fokus**: sesi kerja selama 25 menit.
- **Istirahat**: jeda singkat selama 5 menit.
- **Istirahat panjang**: jeda 15 menit setelah setiap empat sesi fokus yang selesai.
- **Mulai fokus / Mulai istirahat**: mulai timer. Klik **Jeda timer** untuk menghentikannya sementara; tombol mulai berubah menjadi **Lanjutkan**.
- **Reset**: kembalikan timer pada mode aktif ke durasi awal.
- **Lewati**: pindah ke jenis sesi berikutnya tanpa menambah hitungan sesi fokus yang selesai.

Setelah waktu habis, aplikasi otomatis berpindah ke sesi berikutnya. Memilih mode secara manual akan menghentikan timer dan mengatur ulang durasi mode tersebut.

## Struktur file

- `index.html` berisi struktur dan kontrol aplikasi.
- `style.css` mengatur tampilan responsif dan indikator progres.
- `script.js` menjalankan hitung mundur, jeda, reset, dan siklus sesi.

Durasi mode dapat diubah pada objek `MODES` di `script.js`. Nilai durasi menggunakan detik.
