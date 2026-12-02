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
- `style.css` mengatur tampilan sederhana.
- `script.js` menjalankan hitung mundur, jeda, reset, dan perpindahan mode.

## Cara kerja JavaScript

- Durasi mode diatur dalam detik pada objek `durations` di `script.js`.
- `startTimer()` menjalankan `setInterval()` untuk mengurangi sisa waktu satu detik sekali.
- `pauseTimer()` menghentikan interval tanpa menghapus sisa waktu.
- `finishSession()` menambah hitungan sesi fokus yang selesai dan memilih mode berikutnya.
- `updateDisplay()` menampilkan nilai timer dan status tombol di halaman.

Karena hitung mundurnya memakai interval sederhana, timer bisa sedikit terlambat jika browser sedang sibuk.

ini di khususkan buat kamu yang sering kehilangan fokus