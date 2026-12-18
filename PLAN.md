# Open Agentic Web Challenge — Rencana Ferly

Disusun: 13 Des 2026. Status: BELUM join (menunggu langkah browser parent/Ferly), kerangka proyek siap dibangun.

## 1. Fakta resmi terverifikasi (13 Des 2026)

Sumber utama:
- Halaman hackathon: https://cognizant-agenticweb.devpost.com/
- Aturan resmi: https://cognizant-agenticweb.devpost.com/rules
- Repo + spesifikasi: https://github.com/cognizant-ai-labs/agentic-web
- Spesifikasi MVP: https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md

| Hal | Ketentuan resmi |
|---|---|
| Penyelenggara | Cognizant Technology Solutions Corporation; partner: Cognizant AI Lab, Mozilla, NANDA (MIT Media Lab), AWS, UT Austin, AI Commons |
| Tema | Membangun fondasi *open agentic web*: agen berjalan di browser dengan teknologi web terbuka yang sudah ada, bisa menemukan & terhubung dengan agen lain lintas platform. Tiga arah yang disebut: *agentify* sebuah website, alat agar agen bisa menemukan/mempercayai satu sama lain, atau komponen reusable untuk komunitas. Semua open source. |
| Track | Tidak ada track terpisah; satu kategori umum. Hadiah karyawan (Employee Prize) hanya untuk karyawan sponsor/partner. |
| Hadiah | Juara 1: $5.000 + kredit Otari $1.500; Juara 2: $3.000 + $750; Juara 3: $2.000 + $500; masing-masing 1 pemenang + swag + promosi sosial. Total tunai $10.000. |
| Tenggat | Senin, 11 Jan 2027 pukul 08:00 Pacific Time = 16:00 UTC = **23:00 WIB**. Penjurian 11–18 Jan 2027; pemenang diumumkan sekitar 19 Jan 2027. Target internal: submit 10 Jan 2027 (cadangan 1 hari). |
| Biaya | "NO PURCHASE OR PAYMENT NECESSARY TO ENTER OR WIN" — gratis, tanpa deposit/fee. |
| Eligibilitas | Individu dewasa (usia mayoritas di tempat tinggal), tim, atau organisasi. DILARANG hanya bagi penduduk: Brazil, Quebec, Russia, Crimea, Cuba, Iran, Korea Utara, dan negara sanksi komprehensif OFAC. **Indonesia tidak termasuk daftar terlarang → Ferly eligible.** |
| Verifikasi pemenang | Hanya bila menang: affidavit + formulir pajak (non-AS: W-8BEN), dikembalikan maks. 10 hari kerja; hadiah cair ≤60 hari setelah formulir lengkap. Ini verifikasi pasca-menang, bukan KYC di muka. Pajak/fee transfer ditanggung pemenang. |
| Bahasa | Semua materi submission harus Bahasa Inggris, atau disertai terjemahan Inggris (termasuk video). |

## 2. Syarat teknologi (persis)

- Wajib: website agentic yang **berfungsi**, dibangun dengan teknologi web terbuka standar, **sesuai spesifikasi open agentic web** di repo resmi (versi saat periode submission mulai).
- TIDAK wajib memakai produk Cognizant tertentu. Starter tools bersifat opsional: Neuro SAN (Cognizant AI Lab), Mozilla Otari (router LLM; pendaftar bisa klaim kredit gratis), NANDA Index (registry agen). Repo resmi menyatakan: "The starter tools below are optional resources for participants."
- Prinsip spesifikasi MVP (profil 0.3, 18 Nov 2026): jaringan agen dideskripsikan sebagai data JSON/HOCON (bukan kode), dieksekusi di browser tanpa server khusus, pengguna memilih provider LLM + API key sendiri (BYOK, host tidak membayar panggilan LLM), jaringan agen bisa mereferensikan jaringan agen lain via URL, bisa memanggil tool MCP/WebMCP, hosting HTTPS biasa + CORS.
- Proyek harus baru dibuat, atau proyek lama yang diperbarui signifikan setelah 11 Nov 2026 (jelaskan pembaruannya). Proyek kita: baru.
- Boleh memakai open source asal patuh lisensinya dan ada pengembangan di atasnya. Runtime resmi berlisensi Apache-2.0 — cantumkan atribusi.
- Jika memakai Otari: wajib sertakan email akun Otari + 1–2 kalimat masalah yang ditemui & saran perbaikan. (Keputusan: pakai Otari hanya bila kredit gratis benar-benar bisa diklaim tanpa pembayaran; kalau tidak, BYOK provider lain dan lewati kolom ini.)

## 3. Deliverables persis (yang disubmit di Devpost)

1. **URL website publik** (open agentic website) yang berisi:
   - file `.json` publik yang sesuai spesifikasi, mendeskripsikan jaringan agen + kemampuannya;
   - file `runtime` yang bisa menjalankan jaringan agen di browser;
   - antarmuka agar pengguna/agen bisa berinteraksi dengan jaringan agen;
   - (opsional) antarmuka konfigurasi LLM + API key;
   - jaringan agen sebaiknya bisa berinteraksi dengan website-nya, opsional dengan website agentic lain, dan/atau bisa dipanggil website agentic lain.
2. **Deskripsi teks** (Bahasa Inggris): fitur + fungsi proyek.
3. **Video demo < 2 menit**: menampilkan proyek berjalan di browser; **wajib Ferly sendiri yang menjelaskan (narasi AI dilarang — halaman utama menegaskan "must include the Entrant explaining the Project (not AI generated)")**; diunggah publik ke YouTube, link dicantumkan di form; tanpa merek dagang pihak ketiga / musik berhak cipta tanpa izin. Karena materi harus Inggris/terjemahan: Ferly bicara Bahasa Indonesia sederhana + subtitle Inggris di video (dan/atau deskripsi video), atau campuran kalimat Inggris pendek yang dilatih. Rekomendasi: Indonesia + subtitle Inggris tertanam.
4. **Satu atau lebih screenshot** website.
5. Bila pakai Otari: email akun Otari + kalimat masalah/saran (lihat §2).
6. Opsional dianjurkan: alat/layanan tambahan yang dibagikan ke komunitas — dinilai di kriteria Potential Impact. (Komponen validator kita memang dirancang sebagai alat komunitas ini.)
7. Akses pengujian gratis tanpa batasan sampai penjurian selesai (11–18 Jan 2027): website harus tetap online & berfungsi selama masa itu.

Catatan: repo GitHub publik TIDAK disebut sebagai deliverable wajib di aturan; yang wajib URL website publik. Repo publik tetap kita buat (open source, bukti kerja, memudahkan juri) dan dilink dari deskripsi.

## 4. Penilaian

- **Tahap 1 (pass/fail):** apakah proyek adalah open agentic website yang conforming sesuai Submission Requirements. Gagal di sini = tidak dinilai sama sekali. → Prioritas nomor 1: conformance (manifest + network JSON + runtime + antarmuka + bisa dipanggil/dipanggil antar-situs).
- **Tahap 2 (4 kriteria berbobot sama):**
  1. Technological Implementation — kualitas bangun + pemakaian spesifikasi.
  2. Design — pengalaman produk utuh & koheren, bukan sekadar proof-of-concept.
  3. Potential Impact — kasus nyata & spesifik untuk audiens nyata; termasuk alat yang dibagikan ke komunitas.
  4. Quality of the Idea — kreatif, tidak obvious, paham ruang masalah.
- Juri terdaftar: Babak Hodjat (Chief AI Officer Cognizant), Ramesh Raskar (MIT NANDA), Risto Miikkulainen (UT Austin), Toto Bille (Mozilla.ai), Madisen Taylor (AI Commons).

## 5. Konsep proyek: "Agent Trust Inspector" (nama kerja)

**Masalah nyata:** Di open agentic web, siapa pun bisa menerbitkan jaringan agen. Sebelum agen saya memanggil agen situs lain — apalagi yang bisa menulis/memesan/mengubah data — saya perlu tahu: apakah situs itu conforming, tindakan apa saja yang bisa dilakukannya (baca vs tulis vs tak bisa dibatalkan), apakah ia meminta konfirmasi pengguna, origin mana saja yang boleh menghubunginya, dan data apa yang ia minta. Hari ini belum ada alat pemeriksa publik yang sederhana untuk itu.

**Produk:** Website agentic yang sekaligus alat komunitas:
1. **Inspector (deterministik, tanpa API key):** tempel URL situs agentic → alat mengambil `agent-manifest.json` + file network `.json`-nya (via CORS), memeriksa conformance terhadap spesifikasi MVP (field wajib, front agent valid, referensi agen utuh, peer policy, klasifikasi efek site actions read/write/irreversible, gerbang konfirmasi, batas eksekusi), lalu menampilkan **laporan skor kepercayaan** (Conformance / Safety / Interoperability) + grafik jaringan agen + daftar temuan yang bisa ditindaklanjuti. Hasil bisa dibagikan sebagai link/badge.
2. **Jaringan agen milik situs ini sendiri (conforming):** front agent `trust_guide` + sub-agen `manifest_inspector`, `risk_reviewer`, `report_writer`. Pengguna bertanya dalam bahasa biasa ("Apakah situs ini aman dipanggil agen saya untuk booking?") → agen memanggil site actions deterministik di halaman yang sama (hasilnya terlihat berubah di layar), menjelaskan risiko, dan menyusun rekomendasi. LLM via BYOK/Otari — kunci milik pengunjung, sesuai prinsip spesifikasi.
3. **Peer demo (bukti antar-situs):** situs kedua kecil di subfolder `demo-peer/` — "Pos Bantuan Warga" (pos distribusi bantuan komunitas: cek stok, jadwal, ambil nomor antrean demo). Inspector memeriksa situs ini; agen utama memanggil jaringan agen pos bantuan (dengan kartu persetujuan pengguna) untuk menjawab "stok beras hari ini?" — membuktikan dua arah: situs kita bisa memanggil dan bisa dipanggil. Semua data demo fiktif & berlabel jelas; tidak ada transaksi nyata.
4. **Komponen reusable untuk komunitas:** validator dirilis sebagai modul JS open source (`validator.js`, tanpa dependensi) + checklist conformance — ini yang dinilai di Potential Impact.

Kenapa realistis dibangun agen dalam ±3 minggu: statis penuh (HTML/CSS/JS, tanpa backend, tanpa biaya hosting — GitHub Pages/Cloudflare Pages gratis), runtime resmi disalin apa adanya dari skill `agentify-website` di repo resmi (Apache-2.0, atribusi), logika inti validator deterministik dan bisa diuji otomatis, LLM hanya lapisan penjelasan (BYOK). Tidak ada pembayaran, tidak ada data pribadi, tidak ada KYC.

Pemetaan ke kriteria juri:
- Tech Implementation: conformance penuh + peer call dua arah + validator berbasis spesifikasi.
- Design: satu halaman utuh — tempel URL → laporan visual → tanya agen → rekomendasi; demo peer terintegrasi.
- Potential Impact: alat kepercayaan yang dibutuhkan ekosistem yang baru lahir; modul validator dibagikan open source.
- Quality of Idea: bukan clone contoh pizza/guesthouse; mengambil sudut "trust" yang disebut tema resmi ("helps agents find or trust each other") dan latar belakang Ferly di keamanan operasional (verifikasi sebelum bertindak) sebagai cerita produk yang jujur.

## 6. Arsitektur

```
open-agentic-web/
  PLAN.md                  <- dokumen ini
  site/                    <- website utama (yang dideploy publik)
    index.html             <- UI: inspector + chat agen + laporan
    styles.css
    app.js                 <- logika UI
    validator.js           <- modul validator conformance (reusable, open source)
    site-actions.js        <- aksi deterministik terdaftar untuk runtime
    agent-manifest.json    <- manifest situs (dibangkitkan/dirapikan saat build)
    trust_inspector.hocon  <- definisi jaringan agen (sumber)
    trust_inspector.network.json <- hasil build (dipublikasikan)
    runtime/               <- runtime browser resmi (disalin utuh, Apache-2.0)
    bridge/                <- halaman bridge agar situs lain bisa memanggil kita
    .well-known/           <- file discovery hasil build
  demo-peer/               <- situs peer demo "Pos Bantuan Warga" (struktur sama, lebih kecil)
  docs/
    VIDEO-SCRIPT.md        <- naskah poin video Ferly
    SUBMISSION-DRAFT.md    <- draf deskripsi Devpost (Inggris) — dibuat minggu 3
```

Alur data: Browser pengunjung → (1) fetch manifest+network situs target (CORS) → validator.js menilai → laporan. (2) Chat: runtime menjalankan jaringan agen di browser → agen memanggil site-actions (validator) → jawaban LLM memakai kunci pengunjung (BYOK/Otari). (3) Peer call: runtime memuat jaringan `demo-peer` setelah persetujuan pengguna di kartu konfirmasi.

Keamanan/privasi: tidak menyimpan API key di server (tidak ada server); kunci hanya di browser pengunjung; validator hanya membaca file publik; semua aksi tulis di demo peer bersifat demo di memori halaman + gerbang konfirmasi.

## 7. Jadwal mingguan (13 Des 2026 – 11 Jan 2027)

Target submit **10 Jan 2027**, freeze fitur **8 Jan 2027**.

- **Minggu 1 (13–20 Des): fondasi conforming.**
  - Parent/Ferly: join hackathon di Devpost (langkah §9).
  - Clone repo resmi, baca skill `agentify-website`, salin runtime, bangun network JSON dari HOCON dengan script build resmi; verifikasi contoh resmi jalan lokal.
  - Validator v1: cek manifest, network, front agent, referensi, peer policy, klasifikasi aksi. Unit test dengan fixture (situs valid, situs rusak, situs contoh resmi).
  - UI inspector dasar + laporan skor. Deploy pratinjau publik (GitHub Pages) sejak minggu ini agar URL nyata teruji CORS.
- **Minggu 2 (21–28 Des): agen + peer.**
  - Jaringan agen 3 sub-agen + site actions terhubung ke validator; panel konfigurasi LLM/BYOK (dan Otari bila kredit gratis terkonfirmasi).
  - Demo peer "Pos Bantuan Warga" conforming; peer call dua arah dengan kartu persetujuan; uji dipanggil dari situs contoh resmi bila memungkinkan.
  - Grafik jaringan agen + badge/laporan yang bisa dibagikan. Polish desain (mobile-first, Bahasa Inggris UI dengan opsi Indonesia bila sempat).
- **Minggu 3 (29 Des–5 Jan): pengerasan + materi submission.**
  - Uji conformance menyeluruh (checklist §8), uji browser Chrome/Firefox, uji tanpa API key (inspector tetap jalan), uji situs target nyata dari daftar Agentic Websites resmi.
  - Screenshot, draf deskripsi Devpost Inggris, README repo publik + lisensi + atribusi runtime.
  - Latihan video: Ferly rekam uji coba <2 menit mengikuti naskah §10; perbaiki alur demo agar pas waktu.
- **Penutup (6–10 Jan):** freeze 8 Jan; rekam video final + subtitle Inggris; unggah YouTube publik; isi form Devpost; submit **10 Jan**; verifikasi ulang URL publik + video + screenshot setelah submit. 11 Jan 23:00 WIB tenggat keras — tidak dipakai sebagai hari kerja.
- **11–18 Jan:** website tetap online tanpa perubahan berisiko selama penjurian.

Risiko & mitigasi:
- Spesifikasi/repo resmi masih berevolusi ("actively evolving") → pull versi terbaru sebelum build final minggu 3; kunci versi yang dipakai di README.
- CORS situs target menolak → validator melaporkan "tidak bisa diperiksa dari browser" sebagai temuan (itu sendiri temuan conformance yang sah), sediakan contoh bawaan yang pasti jalan.
- Kredit Otari ternyata berbayar/butuh kartu → lewati Otari, BYOK saja; jangan bayar apa pun (pagar).
- Video: Ferly harus bicara sendiri → naskah poin pendek, latihan minggu 3, subtitle Inggris; tidak ada narasi AI dalam bentuk apa pun.

## 8. Checklist conformance (Tahap 1 pass/fail)

- [ ] URL publik HTTPS, terbuka tanpa login, gratis.
- [ ] `.json` jaringan agen publik & conforming (hasil build resmi, bukan karangan).
- [ ] `runtime` menjalankan jaringan agen di browser.
- [ ] Antarmuka interaksi pengguna/agen berfungsi seperti di video & deskripsi.
- [ ] Panel konfigurasi LLM/key (opsional di aturan, kita sediakan).
- [ ] Agen berinteraksi dengan website sendiri (site actions terlihat efeknya).
- [ ] Peer call ke demo-peer + bisa dipanggil situs lain (bridge + CORS + peer policy).
- [ ] Deskripsi teks Inggris, video <2 menit di YouTube publik dengan Ferly menjelaskan, ≥1 screenshot.
- [ ] Bila Otari dipakai: email akun + kalimat masalah/saran. Bila tidak: kolom dikosongkan.
- [ ] Tidak ada merek dagang/musik berhak cipta di video; data demo berlabel fiktif.

## 9. Langkah browser JOIN (untuk parent — subagent ini tidak bisa login/form)

Akun Devpost Ferly `ferlyanggriawan98` sudah aktif. Parent (browser task) atau Ferly di HP:

1. Buka https://cognizant-agenticweb.devpost.com/ dalam keadaan login Devpost sebagai `ferlyanggriawan98` (login via Google ferlyanggriawan98@gmail.com seperti saat Codegeist, bila sesi habis).
2. Klik tombol **"Join Hackathon"** (aturan §4: registrasi = klik tombol itu + login akun Devpost gratis).
3. Bila muncul formulir/pertanyaan registrasi: isi seperlunya dengan data Ferly yang sudah diketahui; JANGAN bayar apa pun, jangan isi data kartu, jangan unggah dokumen identitas. Bila ada langkah yang meminta pembayaran/KYC — berhenti dan laporkan (seharusnya tidak ada; aturan menyatakan gratis).
4. Konfirmasi keberhasilan: tombol berubah status terdaftar / muncul akses "Enter a Submission" / email konfirmasi. Screenshot atau catat teks statusnya sebagai bukti.
5. Catat juga: apakah ada info klaim kredit Otari gratis setelah registrasi (aturan: "Entrants will receive information on accessing Otari credits upon registration") — salin instruksinya persis untuk dinilai; jangan membuat akun Otari / memasukkan kartu sebelum dinilai.
6. Submission final (nanti, target 10 Jan 2027): dari halaman hackathon → "Enter a Submission" → isi URL website publik, deskripsi Inggris, link video YouTube publik, screenshot, (bila berlaku) email Otari + kalimat masalah → submit sebelum 11 Jan 2027 23:00 WIB, lalu verifikasi status terkirim.

## 10. Naskah poin video untuk Ferly (<2 menit, Bahasa Indonesia sederhana + subtitle Inggris)

Aturan: Ferly sendiri yang bicara (wajah/suara asli, bukan AI), video menampilkan proyek berjalan di browser, <2 menit, publik di YouTube, tanpa musik berhak cipta. Rekam layar HP/komputer sambil bicara; subtitle Inggris ditambahkan setelahnya oleh agen.

Poin bicara (target ±100 detik, kalimat pendek):

1. (0:00) "Halo, saya Ferly dari Indonesia. Ini proyek saya: Agent Trust Inspector."
2. (0:10) "Di web agen terbuka, siapa saja bisa membuat agen. Sebelum agen saya memanggil agen situs lain, saya harus tahu: situs itu aman atau tidak?"
3. (0:25) [tunjuk layar: tempel URL situs contoh, klik Periksa] "Saya tempel alamat situsnya. Alat ini memeriksa file agennya: apakah sesuai standar, tindakan apa yang bisa ia lakukan, dan apakah ia meminta izin pengguna dulu."
4. (0:50) [tunjuk laporan skor] "Hasilnya laporan sederhana: skor kepercayaan, dan daftar masalah yang harus diperbaiki."
5. (1:05) [tunjuk chat agen] "Saya juga bisa bertanya ke agen di situs ini: 'Apakah situs ini aman dipanggil?' Agen memeriksa, lalu menjelaskan alasannya."
6. (1:25) [tunjuk peer demo] "Terakhir, agen saya memanggil agen situs lain, Pos Bantuan Warga, setelah saya menyetujui. Jadi situs ini bisa memanggil, dan bisa dipanggil."
7. (1:45) "Semua berjalan di browser, tanpa server, dan kodenya terbuka untuk komunitas. Terima kasih."

Catatan latihan: bicara pelan, satu kalimat satu napas; tidak perlu hafal kata per kata — poinnya yang penting; bila salah ucap, ulangi dari kalimat itu. Agen menyiapkan subtitle Inggris dari rekaman final.

## 11. Pagar yang dipatuhi rencana ini

Nol deposit/fee/KYC di muka; tidak posting X; metode bersih (data demo fiktif berlabel, tidak meniru merek pihak ketiga, atribusi open source); video oleh Ferly sendiri tanpa narasi AI; tidak menjual aset apa pun; keputusan akhir submit tetap Ferly/parent.
