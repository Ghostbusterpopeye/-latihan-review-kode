# Hasil Latihan Review Kode (Bagian A)

## 1. Informasi Review
- **Proyek:** `latihan-review-kode` (`src/legacyReview.js`)
- **Reviewer:** Sultan Shalahuddin Al Ayubi (E41252399 / F) — *Self/Solo Review*
- **Tools Otomatis:** ESLint (`^10.17.0`), Prettier (`^3.10.3`)
- **Output Review Otomatis:** Lihat [`review/automated-findings.txt`](./automated-findings.txt) (7 masalah ESLint: 5 error, 2 warning; Prettier mendeteksi pelanggaran format pada `src/legacyReview.js`).

---

## 2. Tabel Temuan Manual (Checklist Kategori A–F)

| No | File | Baris | Kategori | Deskripsi | Severity |
|----|------|-------|----------|-----------|----------|
| 1 | `src/legacyReview.js` | 2 | Keamanan (E) | Kredensial `PASSWORD="admin123"` ditulis secara *hardcoded* di dalam source code | Critical |
| 2 | `src/legacyReview.js` | 1 | Naming (A) | Nama fungsi `p` dan parameter `a, b` serta variabel `x` tidak deskriptif | Major |
| 3 | `src/legacyReview.js` | 2–3 | Naming (A) | Variabel global `d` tidak deskriptif dan `getData` terlalu umum untuk konteks pengguna | Major |
| 4 | `src/legacyReview.js` | 4–5 | Praktik Terbaik (E) | Tidak ada validasi input pada `calcDiscount` (diskon negatif / >100%) dan `processOrder` (`items` bukan array, `tax < 0`) | Major |
| 5 | `src/legacyReview.js` | 1, 4 | Praktik Terbaik (E) | Terdapat `console.log(x)` dan `console.log("disc", total)` untuk debugging yang tertinggal | Minor |
| 6 | `src/legacyReview.js` | 1–5 | Struktur & Gaya (B/D) | Penggunaan `var` yang memiliki function-scope alih-alih `const`/`let`, serta seluruh fungsi ditulis dalam satu baris tanpa indentasi | Minor |
| 7 | `src/legacyReview.js` | 1–5 | Dokumentasi (C) | Tidak ada JSDoc pada seluruh fungsi publik dan fungsi belum diekspor (`module.exports`) | Minor |
| 8 | `src/legacyReview.js` | 4 | Struktur (D) | Magic number `100` pada perhitungan persentase diskon sebaiknya dijadikan konstanta `PERCENT_DIVISOR` | Nitpick |

---

## 3. Komentar Review Konstruktif (Minimal 5 Komentar, Format D.2)

### Komentar 1 — `src/legacyReview.js:2` (Critical)
```text
[Critical] Kredensial `PASSWORD="admin123"` terdeteksi hardcoded di dalam source code.

**Saran:** Pindahkan ke environment variable dan hapus nilai default sensitif:
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

**Alasan:** Hardcoded credential berisiko tinggi bocor apabila repository dipublikasikan ke GitHub (OWASP A07:2021 - Identification and Authentication Failures).
```

### Komentar 2 — `src/legacyReview.js:1` (Major)
```text
[Major] Nama fungsi `p`, parameter `a, b`, dan variabel `x` tidak deskriptif sehingga maksud kode sulit dipahami tanpa membaca implementasinya.

**Saran:** Ganti nama fungsi menjadi `calculateTotalPrice(quantity, unitPrice)` dan hapus variabel sementara `x` dengan langsung mengembalikan hasil perkalian.

**Alasan:** Penamaan yang jelas (Self-Documenting Code) meningkatkan readability dan mempercepat onboarding maupun maintenance oleh developer lain.
```

### Komentar 3 — `src/legacyReview.js:4-5` (Major)
```text
[Major] Fungsi `calcDiscount` dan `processOrder` tidak memvalidasi tipe dan rentang nilai input (misalnya `disc > 100`, `price < 0`, atau `items` bukan array).

**Saran:** Tambahkan guard clause di awal fungsi, misalnya melempar `TypeError`/`RangeError` jika `items` bukan array atau `discountPercent` berada di luar rentang `0–100`.

**Alasan:** Tanpa validasi input, fungsi dapat menghasilkan nilai `NaN` atau total negatif secara diam-diam yang memicu bug pada perhitungan transaksi.
```

### Komentar 4 — `src/legacyReview.js:1,4` (Minor)
```text
[Minor] Pernyataan `console.log(x)` dan `console.log("disc", total)` masih tertinggal di kode produksi.

**Saran:** Hapus kedua pemanggilan `console.log` tersebut; gunakan logger terstruktur hanya jika logging memang dibutuhkan.

**Alasan:** Debug log yang tertinggal mengotori output aplikasi, melanggar aturan ESLint `no-console`, dan berpotensi membocorkan data internal.
```

### Komentar 5 — `src/legacyReview.js:4` (Nitpick)
```text
[Nitpick] Angka `100` pada `price * disc / 100` digunakan langsung sebagai magic number dan seluruh kode ditulis dalam satu baris padat.

**Saran:** Ekstrak `const PERCENT_DIVISOR = 100;` dan jalankan `npx prettier --write .` untuk merapikan format serta indentasi.

**Alasan:** Konstanta bernama memperjelas konteks perhitungan, sedangkan formatting otomatis menjaga konsistensi gaya di seluruh proyek.
```

---

## 4. Ringkasan Review

```text
RINGKASAN REVIEW
- Repo: latihan-review-kode (lokal, src/legacyReview.js)
- Reviewer: Sultan Shalahuddin Al Ayubi (E41252399)
- Total temuan: 8 (Critical: 1, Major: 3, Minor: 3, Nitpick: 1)
- Temuan paling signifikan: Kredensial password masih di-hardcode pada baris 2 serta seluruh fungsi belum memiliki penamaan deskriptif, validasi input, dan dokumentasi JSDoc.
- Rekomendasi utama: Pindahkan kredensial ke environment variable, lakukan refactoring penamaan serta struktur fungsi dengan guard clause dan JSDoc, lalu terapkan ESLint + Prettier di alur kerja pengembangan.
```

Secara keseluruhan, berkas `src/legacyReview.js` memiliki 8 temuan yang mencakup kategori keamanan, penamaan, praktik terbaik, struktur kode, dokumentasi, dan formatting. Masalah paling kritis adalah adanya kredensial yang di-hardcode serta absennya validasi input pada fungsi perhitungan harga dan pesanan, yang diperburuk oleh penggunaan `var`, penamaan satu huruf, serta debug `console.log` yang tertinggal. Dengan memindahkan rahasia ke environment variable, mengganti nama simbol agar sesuai standar `camelCase` yang deskriptif, menambahkan JSDoc dan unit test, serta menjalankan Prettier dan ESLint, kualitas dan maintainability kode dapat meningkat secara signifikan.
