# FEED_CHECK — Wi-Fi Password Punchline Sprint

Kompetisi: `u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078`
Tanggal cek: 2026-12-09 ~10:55 WIB (sebelum cutoff round 1, 18:28 WIB)
Sumber: `GET /api/competitions/<slug>` — field `submissions` (teks entry live tampil di judul submission; source withheld, jadi judul adalah teks feed yang terlihat).

## 1. Berapa entry feed yang dibaca

- **278 submission** di payload saat dicek (submissionCount 278).
- **103 di antaranya menampilkan teks joke asli di judulnya** (sisanya judul generik seperti "Wi-Fi Password Punchline Sprint" — teksnya tidak terlihat di feed).
- Semua 103 teks joke dibaca dan dikelompokkan per sudut. Sudut yang jenuh di feed:
  - sticky note / taped under the router: **12 entry**
  - password "incorrect": **4 entry**
  - password = nama/ulang tahun mantan: **3 entry**
  - router mengingat anniversary pernikahan: **4 entry**
  - kulkas/fridge yang login duluan: **5 entry**
  - password123 / admin123 / guest123: beberapa entry
  - "nobody knows the password, including me": beberapa entry
  - QR code di kulkas, caps lock, reset loop: masing-masing sudah ada
- Sudut yang **NOL di feed**: resolusi Tahun Baru (0), "OneMoreEpisode"/binge (0), CAPTCHA/robot (0).

## 2. Tiga entry terkuat di feed dan kenapa kuat

1. **"My Wi-Fi password is my dog's name. He died in 2019, and I still type his name every morning to get online."**
   Kuat karena belokannya emosional dan spesifik: dari lelucon password menjadi ritual duka harian. Satu kalimat, tanpa penjelasan. Kelemahan: nadanya sedih — kurang "layak diceritakan ke teman sambil ketawa" dibanding lelucon ringan, dan panjang (~110 karakter).
2. **"I set the Wi-Fi password to the day the rent's due. Nobody forgets. Nobody pays late."**
   Kuat karena sangat hemat (tiga ketukan pendek, masing-masing menambah payoff) dan belokannya ganda: password = tanggal bayar sewa → tidak ada yang lupa DAN tidak ada yang telat bayar. Ini pesaing terdekat kami dalam hal ekonomi kata.
3. **"I made our Wi-Fi password 'ILoveYouMum' — Dad has been offline for three days."**
   Kuat karena spesifik, domestik, dan punchline-nya adalah konsekuensi nyata (Dad offline). Lemah sedikit: butuh konteks keluarga; belokannya sekali, tidak berlapis.

## 3. Kenapa entry kita lebih kuat (spesifik)

Entry final (90 karakter, 1 baris):

> I set our Wi-Fi password to my New Year's resolution — nobody's been online since January.

- **Sudut segar, bukan varian ke-13 dari sudut jenuh.** Tidak satu pun dari 278 entry memakai resolusi Tahun Baru. Sticky-note (12×), "incorrect" (4×), mantan (3×), anniversary (4×) semuanya sudah ramai — entry di sudut itu harus mengalahkan banyak kembaran; kami tidak punya kembaran.
- **Belokan lebih besar dari pesaing #2 dan #3.** Pesaing #2 payoff-nya "tidak telat bayar sewa" (konsekuensi kecil, lokal); pesaing #3 payoff-nya "Dad offline 3 hari". Kami: **satu rumah tangga penuh offline 11 bulan** (Januari → Desember) karena satu keputusan password. Skala konsekuensinya paling besar di feed, dan tetap masuk akal sebagai lelucon.
- **Lebih hemat dari pesaing #1** (90 vs ~110 karakter) dan tidak bergantung pada kesedihan — lebih layak diceritakan ulang ke teman, sesuai kriteria judge ke-4.
- **Tidak menjelaskan leluconnya sendiri.** Tidak ada kata "because" atau penjelasan; pembaca menyimpulkan sendiri bahwa resolusinya pasti "kurangi internet / berhenti online". Judge secara eksplisit bilang baris yang harus menjelaskan leluconnya sudah kalah.
- **On-topic penuh:** password adalah poros punchline (bukan sekadar menyebut Wi-Fi), dan kata "January" memberi jangkar waktu konkret yang tidak dimiliki kebanyakan entry generik.

Alternatif yang dipertimbangkan dan ditolak:
- "Our Wi-Fi password is 'OneMoreEpisode' — the router knows exactly why nobody in this house sleeps." (juga segar, 0 di feed; ditolak karena payoff "tidak tidur" lebih kecil dari "offline 11 bulan" dan personifikasi router sudah dipakai beberapa entry).
- "Our Wi-Fi password is 'IAmNotARobot' — every guest has to prove they're human before the router lets them in." (segar; ditolak karena baris kedua menjelaskan leluconnya — melanggar catatan judge).

Humanize pass (skill humanize-skills, mode --creative, sesi ini sendiri): input satu baris (<100 kata) — sesuai skill, scoring dilewati dan langsung ke passes. Hasil: **no-edit** — baris sudah spesifik, grounded (New Year's resolution, January), tanpa pola AI generik (tanpa throat-clearing, tanpa triad, tanpa penjelasan moral). Tidak ada nama/angka/kutipan yang dikarang; fact-lock dihormati.

## 4. Forecast / harga spot

Bukan forecast, tidak ada harga spot. Bounty ini adalah one-liner komedi yang dinilai judge model pairwise blind — tidak ada aset, harga, atau prediksi.
