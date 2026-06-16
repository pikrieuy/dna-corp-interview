# Cheat Sheet WhatsApp API — Buat Interview DNA

> Ini contekan. Bahasa dibuat sesimpel mungkin. Tinggal baca, ingat, ulangi pakai gaya sendiri.

---

## Intinya: WhatsApp API Itu Apa?

WhatsApp API = cara supaya DNA bisa punya chatbot di WhatsApp.

Bedanya sama WhatsApp biasa: WhatsApp biasa cuma bisa dipakai 1 orang di 1 HP. WhatsApp API bisa dipakai banyak orang sekaligus, bisa disambungin ke AI, bisa otomatis.

---

## Bagian 1: Soal Biaya

### Pertanyaan: "Berapa sih biayanya?"

**Jawaban simpel:**
> "WA-nya gratis. Kita cuma bayar AI-nya."

**Penjelasan:** WhatsApp tidak menghitung per pesan. Mereka menghitung per *percakapan*. Satu percakapan = semua pesan bolak-balik dalam 24 jam.

**Ilustrasi:**
```
Bu Rina tanya: "Sewa freezer berapa?"        ← mulai 1 percakapan
DNA jawab: "Mulai Rp 400rb/bulan"            ← masih percakapan yang sama
Bu Rina: "Yang warna merah ada?"             ← masih sama
DNA jawab: "Ada, ini fotonya"                ← masih sama
... semuanya dalam 24 jam ...
                                              ← 1 percakapan selesai

Total biaya WA: Rp 0 (karena ini service conversation = GRATIS)
```

### Pertanyaan: "Kok gratis?"

**Jawaban:**
> "WA bagi 4 jenis percakapan. Yang buat jawab pertanyaan pelanggan — itu GRATIS. Yang bayar cuma kalau kita kirim promosi atau OTP."

| Jenis Percakapan | Buat Apa | Biaya |
|------------------|----------|-------|
| **Service** (layanan) | Jawab pertanyaan, bantu pelanggan | **GRATIS** |
| **Marketing** (promosi) | Kirim penawaran, promo | Bayar ~Rp 500-900 |
| **Utility** (pemberitahuan) | Notifikasi kontrak, reminder bayar | Bayar ~Rp 300-600 |
| **Authentication** (verifikasi) | Kirim kode OTP | Bayar ~Rp 300-600 |

> **Intinya:** Chatbot DNA nanti kerjanya jawab pertanyaan = kategorinya SERVICE = GRATIS. Jadi total biaya per bulan cuma bayar AI API (Rp 300rb-500rb) + hosting (Rp 0-150rb).

### Pertanyaan: "Ada batasnya?"

**Jawaban:**
> "WA kasih jatah gratis 1.000 percakapan per bulan. Buat DNA yang baru mulai, 1.000 inquiry per bulan itu cukup. Kalau lebih pun tetap gratis — service conversation memang gratis."

---

## Bagian 2: Soal Cara Kerja

### Pertanyaan: "Gimana cara chatbotnya jalan?"

**Jawaban (pakai cerita):**
> "Begini alurnya:
>
> 1. Calon klien WhatsApp nomor DNA: 'Freezer untuk UMKM harga berapa?'
> 2. Pesan itu masuk ke server kita
> 3. Server terusin ke AI: 'Ada yang nanya harga freezer UMKM, jawab ya'
> 4. AI kasih jawaban, server kirim balik ke WhatsApp
> 5. Calon klien dapat balasan — dalam hitungan detik
>
> Semua terjadi otomatis. Tidak ada yang ngetik manual.

### Pertanyaan: "Bot-nya ngerti pertanyaan apapun?"

**Jawaban:**
> "Bot cuma jawab yang ada di database-nya. Saya kasih dia 'buku panduan' isinya: daftar produk, harga, FAQ, coverage kota.
>
> Kalau ditanya di luar itu — misalnya 'Bisa minta diskon 50%?' — bot bakal jawab: 'Waduh, untuk negosiasi saya transfer ke tim sales kami aja ya.'
>
> Jadi bot tidak pernah ngarang. Cuma jawab yang dia tahu. Sisanya dilempar ke manusia."

### Pertanyaan: "Gimana kalau klien tanya jam 10 malam?"

**Jawaban:**
> "Dijawab. Bot jalan 24 jam, 7 hari. Tidak tidur. Tidak libur.
>
> Tapi kita bisa atur: kalau di atas jam 8 malam, bot bilang: 'Tim sales kami sudah offline. Saya catat dulu, besok pagi mereka hubungi Bapak/Ibu ya.'"

---

## Bagian 3: Soal Setup & Waktu

### Pertanyaan: "Berapa lama nyiapinnya?"

**Jawaban:**
> "Yang paling lama itu verifikasi akun bisnis ke Meta (perusahaan pemilik WhatsApp). Itu 2-4 hari — Meta harus pastiin DNA perusahaan beneran.
>
> Kalau akun udah diverifikasi, bikin chatbot-nya cepet:
> - **Chatbot simpel** (cuma jawab FAQ): 3-5 hari
> - **Chatbot + AI lengkap** (ngerti pertanyaan kompleks): 2-3 minggu
>
> Jadi bisa mulai dari yang simpel dulu. Nanti ditambahin fiturnya pelan-pelan."

### Pertanyaan: "Apa aja yang dibutuhkan?"

**Jawaban:**
> "Yang perlu disiapin:
> 1. **Akun bisnis di Meta** — daftar gratis, isi data perusahaan
> 2. **Verifikasi bisnis** — upload dokumen legal DNA (SIUP, NIB, dll)
> 3. **Nomor HP khusus** — jangan pakai nomor WhatsApp yang sekarang dipakai tim sales. Harus nomor baru yang belum pernah didaftarin WhatsApp.
> 4. **Server kecil** — bisa hosting gratisan dulu (Vercel/Railway)
>
> Prosesnya gampang: daftar → verifikasi → sambungin nomor → pasang kode → jalan."

---

## Bagian 4: Soal Keamanan

### Pertanyaan: "Aman tidak datanya? Klien DNA kan perusahaan besar."

**Jawaban:**
> "Aman. WhatsApp pakai enkripsi end-to-end.
>
> Simpelnya: pesan yang dikirim klien cuma bisa dibaca oleh DNA. Meta sendiri tidak bisa baca isinya. Server kita tidak simpan sembarangan.
>
> Plus kita bisa atur: semua chat dihapus otomatis setelah 30 hari. Jadi tidak ada data numpuk."

---

## Bagian 5: Soal Perbandingan

### Pertanyaan: "Kenapa tidak hire customer service aja?"

**Jawaban:**
> "Begini perbandingannya:

| | 1 Orang CS | 1 Chatbot AI |
|---|---|---|
| Gaji | Rp 5 juta/bulan | Rp 0 |
| Jam kerja | 8 jam/hari, Senin-Jumat | 24/7, tidak libur |
| Handle bersamaan | 1 orang ngobrol 1 inquiry | Puluhan inquiry sekaligus |
| Libur | Cuti, sakit | Tidak ada |
| Konsisten | Tergantung mood | Selalu sama |

> Jadi chatbot bukan gantiin manusia. Tapi gantiin kerjaan *berulang*. CS manusia tetap ada — tapi fokusnya ke inquiry serius dan closing deal. Bot yang handle pertanyaan dasar."

---

## Bagian 6: Simulasi Interview — Pertanyaan & Jawaban

### 💬 "Jadi Vickry, coba jelasin — chatbot ini bayarnya gimana?"

> "Sederhana Pak/Bu. WhatsApp menghitung biaya per percakapan, bukan per pesan.
>
> Jadi satu percakapan = semua chat bolak-balik dalam 24 jam. Biaya per percakapan tergantung jenisnya.
>
> Nah, chatbot DNA kerjanya jawab pertanyaan — itu masuk kategori SERVICE. Dan WA menggratiskan service conversation.
>
> Jadi yang kita bayar cuma AI-nya — sekitar Rp 300rb-500rb per bulan. Jauh di bawah gaji 1 orang CS."

---

### 💬 "Kita kan udah punya nomor WA yang sekarang. Kenapa butuh nomor baru?"

> "Karena nomor WA yang sekarang dipakai di HP, Pak/Bu. Itu WhatsApp Business app biasa — cuma bisa 1 orang, 1 HP.
>
> WhatsApp API butuh nomor yang belum pernah dipakai di WhatsApp manapun. Nomor ini nanti didaftarkan khusus sebagai nomor bisnis API. Tim sales masih bisa pakai HP biasa untuk follow-up. Bot yang pegang nomor API ini."

---

### 💬 "Gimana caranya bot tahu jawabannya?"

> "Saya kasih dia 'buku saku'. Isinya semua informasi produk DNA: tipe freezer, spesifikasi, harga sewa, coverage 12 kota, syarat kontrak, FAQ yang sering ditanya tim sales.
>
> Bot cuma boleh jawab dari buku saku itu. Kalau ada yang tanya di luar isi buku sakunya — misal negosiasi harga khusus — bot langsung bilang: 'Ini saya sambungkan ke tim sales kami ya.'"

---

### 💬 "Berapa lama bisa jadi?"

> "Yang ngurusin verifikasi akun bisnis ke Meta paling lama — sekitar 2-4 hari. Itu urusan administratif, bukan teknis.
>
> Begitu verifikasi beres, bikin chatbot-nya sendiri: versi simpel yang cuma jawab FAQ bisa jadi dalam 3-5 hari. Versi full pakai AI yang ngerti bahasa alami: 2-3 minggu.
>
> Saya sarankan mulai dari yang simpel dulu. Biar Bapak/Ibu bisa lihat langsung dan tes. Kalau cocok, kita tingkatkan."

---

### 💬 "Kalau ternyata tidak cocok?"

> "Kita matikan, Pak/Bu. Tidak ada kontrak. Tidak ada biaya penalti.
>
> API WhatsApp tidak ada commitment bulanan. Bayar per pemakaian. Kalau bulan ini kita coba, ternyata tidak cocok — tinggal stop. Bulan depan tidak bayar apa-apa.
>
> Tapi sejujurnya, jarang bisnis yang balik lagi ke manual setelah ngerasain efisiensi chatbot."

---

### 💬 "Bukannya beli solusi kayak WATI atau Qontak aja?"

> "Bisa, Pak/Bu. Itu juga opsi. Tapi bedanya:
>
> Kalau pakai WATI/Qontak: kita bayar mereka tiap bulan. Fiturnya standard. Kalau mau custom, susah.
>
> Kalau saya yang bangun: tidak ada biaya provider. Fiturnya persis sesuai kebutuhan DNA. Dan DNA punya kendali penuh — tidak tergantung vendor pihak ketiga.
>
> Untuk prototype awal, kita bisa pakai WATI dulu biar cepat. Nanti kalau sudah yakin, saya bisa migrasi ke sistem custom."

---

## Ringkasan: 5 Poin Wajib Hafal

1. **Biaya:** WA gratis untuk layanan pelanggan. Cuma bayar AI Rp 300rb-500rb/bulan.

2. **Model:** Per percakapan, bukan per pesan. 1 percakapan = 24 jam.

3. **Waktu bikin:** Prototype simpel 3-5 hari. Full AI 2-3 minggu.

4. **Aman:** End-to-end encrypted. Data bisa diatur hapus otomatis.

5. **Bot tidak ngarang:** Cuma jawab dari database. Di luar itu → lempar ke manusia.

---

**Sumber:** Meta for Developers — WhatsApp Business Platform, diakses 15 Juni 2026
