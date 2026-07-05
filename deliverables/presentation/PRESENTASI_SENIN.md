# Presentasi Senin — DNA Freezer & DNA Academy WhatsApp Bot

> Disiapkan: Vickry | Untuk: Briefing Senin | Tanggal: 2026-07-06

---

## Agenda Presentasi

1. **Framework WhatsApp Bot** — flow, step-by-step, pembagian tugas, budgeting, payment
2. **Desain** — mengikuti hasil jalannya, present duluan dari Bu Santi
3. **Digital Marketing** — arah strategi & timing advertising

---

# 1. FRAMEWORK WHATSAPP BOT

## 1.1 Tujuan

Membangun 2 bot WhatsApp B2B dengan nomor terpisah:

| Bot | Audience | Layanan |
|-----|----------|---------|
| **DNA Freezer** | Owner restoran / bisnis F&B | Rental freezer |
| **DNA Academy** | Karyawan / staf / individu | Pelatihan & training |

## 1.2 Stack Teknologi

| Komponen | Teknologi | Alasan |
|----------|-----------|--------|
| Backend | FastAPI (Python) | Cepat, scalable, pattern teruji |
| WhatsApp Bridge | Baileys (Node.js) | Gratis, 2 nomor, MVP |
| AI Engine | DeepSeek V4 via opencode.go | Murah, Indonesian natural, tool use |
| Database | Supabase (PostgreSQL) | Cloud, free tier, dashboard built-in |
| Storage | Google Workspace (Sheets/Drive) | Invoice, kontrak, sertifikat |
| Hosting | VPS Tencent (existing atau baru) | Hemat / boundary |

> **Catatan:** MVP pakai Baileys (gratis). Siap di-upgrade ke WhatsApp Official API kalau volume tinggi / client serius.

## 1.3 Flow Pekerjaan — DNA Freezer (Rental)

> **Peran bot:** jembatan informasi dari awal sampai deal. **Closing (negosiasi harga, kontrak, pembayaran) = admin asli.**
> Bot bantu kasih info katalog, kumpulkan data kebutuhan, lalu **serah-terima ke admin** untuk closing.

```
[Customer chat]
    │
    ▼
[Bot: Salam + Tanya kebutuhan]
    "Halo Kak, lagi cari freezer untuk apa? Resto / cafe / gudang?"
    │
    ▼
[Bot: Rekomendasi tipe + range harga]
    "Buat resto 50 seat, recommended freezer 1000L, Rp 2-3jt/bulan"
    │
    ▼
[Bot: Kumpulkan data kebutuhan]
    - Tipe usaha
    - Lokasi
    - Jumlah unit
    - Estimasi durasi
    - Kontak PIC
    │
    ▼
[Bot: Rangkum data + serah-terima ke admin]
    "Kak [nama], sudah saya catat kebutuhannya. Saya sambungkan
     ke tim admin kami ya untuk lanjut pembicaraan detail +
     penawaran resmi. Mohon ditunggu 🙏"
    │
    ▼
[Bot: Kirim notifikasi ke admin (WA + dashboard)]
    → lead masuk ke antrian admin
    │
    ▼
[Admin: Hubungi customer via WA / telepon]
    - Negosiasi harga final
    - Kirim kontrak
    - Atur pembayaran
    - Jadwalkan delivery
    │
    ▼
[Bot: Kirim reminder + update status ke customer]
    - "Kontrak sudah di admin, tinggal tunggu delivery ya Kak"
    - "Hari H delivery, kurir ke lokasi Kakak jam ..."
```

### Tools AI (DNA Freezer)
- `get_catalog()` — list freezer + range harga
- `save_lead(data)` — simpan data kebutuhan customer → DB
- `handoff_to_admin(lead_id)` — notifikasi ke admin
- `check_status(lead_id)` — customer cek status deal

## 1.4 Flow Pekerjaan — DNA Academy (Training)

> **Peran bot:** jembatan info course + jadwal + registrasi. **Closing (konfirmasi bayar, invoice, sertifikat) = admin asli.**

```
[Participant chat]
    │
    ▼
[Bot: Salam + Tanya kebutuhan training]
    "Halo, lagi cari training apa nih? Operasional freezer / service / dll"
    │
    ▼
[Bot: Kirim katalog course + jadwal]
    "Ada 3 course: ... Batch terdekat: ..."
    │
    ▼
[Bot: Kumpulkan data pendaftar]
    - Course pilihan
    - Tanggal batch
    - Nama peserta
    - Perusahaan (jika B2B)
    - Kontak WA
    │
    ▼
[Bot: Rangkum + serah-terima ke admin]
    "Oke Kak [nama], sudah terdaftar di list pendaftar course [X]
     batch [Y]. Tim admin akan follow up pembayaran + konfirmasi
     slot ya 🙏"
    │
    ▼
[Bot: Kirim notifikasi ke admin (WA + dashboard)]
    → registration masuk ke antrian admin
    │
    ▼
[Admin: Follow up via WA / telepon]
    - Kirim invoice
    - Konfirmasi pembayaran
    - Konfirmasi slot
    - Kirim sertifikat setelah training
    │
    ▼
[Bot: Kirim reminder ke participant]
    - H-7: "Training minggu depan, siap-siap ya Kak"
    - H-1: "Besok training jam 9, lokasi ..."
    - After training: link sertifikat
```

### Tools AI (DNA Academy)
- `list_courses()` — katalog pelatihan
- `check_schedule(course_id)` — jadwal batch tersedia
- `save_registration(data)` — simpan data pendaftar → DB
- `handoff_to_admin(reg_id)` — notifikasi ke admin
- `get_certificate(participant_id)` — link download sertifikat (after training)

## 1.5 AI Pattern — "Ngobrol Santai + Jembatan"

Bot ngobrol natural kayak CS, ngumpulin data kebutuhan customer, lalu **oper ke admin asli** untuk closing. Bot TIDAK handle pembayaran, kontrak, atau negosiasi final — itu wewenang admin.

**Contoh (Freezer):**
```
User: "halo mau tanya rental freezer buat resto"
Bot: "Halo Kak 👋 Resto di mana? Sekitar berapa seat?"

User: "Jakarta, 40 seat"
Bot: "Recommended freezer 800-1000L, range Rp 2-3jt/bulan.
      Kira-kira butuh berapa unit dan mau berapa lama?"

User: "2 unit, 6 bulan"
Bot: [tool: save_lead] → "Oke sudah saya catat ya Kak [nama].
      Saya sambungkan ke tim admin kami untuk penawaran resmi.
      Boleh kontak WA yang aktif? 🙏"
```

**Contoh (Academy):**
```
User: "info training service freezer dong"
Bot: "Halo! Ada course 'Service Freezer Dasar' 3 hari, Rp 1.5jt.
      Batch terdekat: 15 Juli atau 5 Agustus. Mana yang cocok?"

User: "yang 15 juli aja, daftar 2 orang"
Bot: [tool: save_registration] → "Oke sudah saya daftarkan 2 slot ya.
      Tim admin akan follow up pembayaran + detail lokasi 🙏"
```

## 1.6 Pembagian Tugas (RACI)

| Tugas | Saya (Vickry) | Tim | Atasan / Bu Santi |
|-------|---------------|-----|------------------|
| Scaffold repo + infra | **R** | C | I |
| Core engine (Baileys + AI) | **R** | C | I |
| Bot flows (rental + training) | **R** | C | I |
| Integrasi payment | **R** | C | A |
| Integrasi PDF (quote/kontrak/sertifikat) | **R** | C | I |
| Admin dashboard | **R** | C | A |
| Data dummy (katalog freezer, courses) | C | **R** | A |
| Konten prompt & branding bot | C | **R** | A |
| Desain UI dashboard | C | C | **R** (Bu Santi) |
| Approve budget | I | I | **R** |
| Pendaftaran nomor WA business | C | C | **R** |
| UAT | R | **R** | A |
| Deploy & monitoring | **R** | C | I |

> R = Responsible, A = Accountable, C = Consulted, I = Informed

## 1.7 Timeline (6 Minggu)

| Minggu | Milestone | Deliverable |
|--------|-----------|-------------|
| **M1** | Foundation | VPS, Supabase, scaffold, 2 nomor WA |
| **M2** | Core Engine | Baileys x2, AI DeepSeek, tool framework |
| **M3** | DNA Freezer Bot | Flow rental + tools + quote PDF |
| **M4** | DNA Academy Bot | Flow training + tools + cert PDF |
| **M5** | Integrasi + Dashboard | Payment, admin panel, GWS sync |
| **M6** | Testing + Deploy | UAT, fix bug, production deploy |

## 1.8 Budgeting

### Biaya Operasional Bulanan (MVP)

| Item | Biaya / bulan | Keterangan |
|------|--------------|------------|
| VPS (KVM 2) | Rp 145–245rb | 2 vCPU / 8GB RAM / 100GB NVMe / 8TB BW. Promo 2-year $8.99/bln (~Rp 145rb), renewal $14.99 (~Rp 245rb). Region SG/ID. |
| Supabase | **Gratis** | Free tier 500MB (cukup awal) |
| DeepSeek AI (OpenCode Go) | **Rp 160rb flat** | Langganan $10/bln, ~17K request/bulan untuk DeepSeek V4 Pro |
| 2 Nomor WA (Baileys) | **Gratis** | MVP |
| **Total MVP** | **Rp 305–765rb / bulan** | Midpoint ~Rp 500rb. Pakai subdomain website existing (Rp 0). |

### Upgrade Path (kalau client serius)

| Item | Biaya | Kapan |
|------|-------|------|
| WhatsApp Official API | +Rp 300–700rb/bln | Volume >1000 convo/bln |
| VPS upgrade | +Rp 200rb/bln | Kalau traffic naik |
| Supabase Pro | +Rp 350rb/bln | Kalau DB >500MB |

### One-time Setup Cost

| Item | Biaya | Keterangan |
|------|-------|------------|
| Domain .com | Rp 200rb/tahun | Opsional |
| SSL | Gratis | Let's Encrypt |
| Total dev time | 6 minggu | Solo dev |

## 1.9 Metode Pembayaran

> **Handle by admin (closing manual)** — bot WA TIDAK proses pembayaran.
> Setelah bot serah-terima data ke admin, admin yang atur invoice, metode bayar, dan konfirmasi langsung ke customer via WA / telepon.

**Alur:**
```
[Bot: serah-terima data customer]
    │
    ▼
[Admin: hubungi customer → kirim invoice + info rekening]
    │
    ▼
[Customer: bayar manual (transfer / QRIS admin)]
    │
    ▼
[Admin: verifikasi + konfirmasi]
    │
    ▼
[Bot: kirim reminder/update status ke customer]
```

Catatan: integrasi payment gateway (Midtrans/Xendit) bisa di-upgrade nanti kalau volume tinggi — saat ini **fokus bot = jembatan ke admin**.

## 1.10 VPS — Kenapa KVM 2 (2 vCPU / 8GB / 100GB NVMe)

Beban VPS: 2 FastAPI + 2 Baileys Node + nginx. Supabase, DeepSeek, GWS jalan di server mereka, bukan di VPS.

**KVM 2 sweet spot karena:**
- **2 vCPU** — cukup handle 4 process paralel (Baileys event loop + FastAPI I/O bound). KVM 1 (1 core) bikin bot delay 2-5 detik saat PDF gen.
- **8GB RAM** — beban peak ~1.4GB, headroom 5x untuk PDF gen (puppeteer ~300-500MB) + logging + future dashboard. KVM 4 overkill M1-M4.
- **100GB NVMe** — cukup 5+ tahun (log 1-2GB/tahun, PDF temp 10GB/tahun).
- **8TB bandwidth** — 5.000x dari kebutuhan. 1 message WA ~5KB, 10K convo/bln = 1GB.
- **Harga promo $8.99/bln (~Rp 145rb)** 2-year commit, renewal $14.99 (~Rp 245rb). Lebih murah dari Tencent/DO/Hetzner spec setara.

Bisa upgrade ke KVM 4 nanti (M7+) tanpa migrasi data, downtime 5-10 menit.

## 1.11 Database — Supabase (gratis M1–M6)

**Supabase = Google Docs untuk database.** Bikin tabel, langsung bisa diakses, ga perlu urus server.

**Gratis selamanya** dengan batas wajar:
- Database 500MB (~50.000 customer cukup sampe 1-1.5 tahun)
- File storage 1GB (cukup 2.000-3.000 PDF kontrak/sertifikat)
- Backup 7 hari
- Bandwidth keluar 2GB/bln (paling ketat)

**Upgrade Pro $25/bln** kapan saja kalau >500MB atau butuh backup harian otomatis.

### Data yang disimpan di Supabase

| Disimpan | Contoh |
|----------|--------|
| Data customer | nomor WA, nama, perusahaan, tipe (freezer/academy) |
| Transaksi rental | quote, kontrak, delivery, status pembayaran |
| Data training | katalog course, jadwal, registrasi peserta, sertifikat |
| Katalog (referensi) | daftar tipe freezer + harga, daftar course + harga |
| Riwayat chat (opsional) | conversation log untuk audit |

### Data yang TIDAK disimpan di Supabase

Pengetahuan bahasa & logika umum AI (sudah built-in di model DeepSeek). Yang disimpan cuma **data operasional spesifik DNA Corp** — harga, jadwal, status customer.

### Use case nyata

1. **Customer tanya harga** → bot query `freezer_units` di Supabase → jawab dengan harga real
2. **Customer deal** → bot insert ke `customers` + `quotes`, generate PDF
3. **Customer cek status** → bot query `contracts` table, kasih jawaban real-time
4. **Admin dashboard** → Bu Santi lihat data leads, kontrak aktif, jadwal training dari Supabase dashboard

### Analogi

- **DeepSeek** = karyawan baru yang pintar tapi belum tahu bisnis DNA
- **Supabase** = buku catatan + database kantor tempat cek data real
- **Tools** = formulir untuk catat transaksi baru

Bot gabungan: kepintaran DeepSeek + data real Supabase via function call.

## 1.12 AI Engine — OpenCode Go + DeepSeek V4

**OpenCode Go** = langganan AI murah ($5 first month, $10/bln setelahnya). Akses model AI coding/coding-agent yang di-host di US, EU, dan Singapore untuk latency stabil. Zero-retention policy — data customer **tidak** dipakai training.

### Model yang tersedia (yang relevan buat DNA)

| Model | SDK | Input/M | Output/M | Cached read/M | Request/bulan |
|-------|-----|---------|----------|---------------|---------------|
| **DeepSeek V4 Pro** | OpenAI-compatible | $1.74 | $3.48 | **$0.0145** | 17.150 |
| DeepSeek V4 Flash | OpenAI-compatible | $0.14 | $0.28 | $0.0028 | 158.150 |
| MiniMax M3 | Anthropic | $0.30 | $1.20 | $0.06 | 16.000 |
| Qwen3.7 Plus | Anthropic | $0.40 | $1.60 | $0.04 | 21.600 |

**Rekomendasi: DeepSeek V4 Pro.** Kualitas bagus, B2B-grade, cached read super murah (system prompt DNA ~1.5K token di-cache, panggil 1000x cuma bayar 1x).

### Batas langganan Go

- 5 jam rolling: $12
- Mingguan: $30
- Bulanan: $60

### Endpoint

```
https://opencode.ai/zen/go/v1/chat/completions
```

Model ID: `opencode-go/deepseek-v4-pro`. Pakai SDK `@ai-sdk/openai-compatible` atau direct `httpx` di Python.

### Cara kerja di bot

Setiap ada chat masuk, FastAPI call DeepSeek dengan system prompt + history + tools. AI decide sendiri kapan panggil tool (get_catalog, create_quote, dll). Multi-step max 2 rounds.

```python
# Simplified wiring
client = AsyncOpenAI(
    api_key=os.environ["OPENCODE_GO_KEY"],
    base_url="https://opencode.ai/zen/go/v1",
)
response = await client.chat.completions.create(
    model="opencode-go/deepseek-v4-pro",
    messages=[{"role": "system", "content": prompt}, ...],
    tools=freezer_tools,
)
```

### Biaya realistis

| Volume convo/bln | Cost/bulan |
|------------------|------------|
| 100 (M1 testing) | ~$0.20 (Rp 3rb) |
| 1.000 (M2-M3) | ~$2 (Rp 30rb) |
| 5.000 (M4-M5) | ~$10 (Rp 160rb) |
| 10.000 (M6+ production) | ~$20 (Rp 320rb) |
| 50.000 (scale up) | hit $60 cap (limit Go) |

**Bahkan 10K convo/bulan masih di bawah $30/minggu.** Jauh dari limit.

### Risk & mitigasi

| Risiko | Mitigasi |
|--------|----------|
| OpenCode Go down | Fallback ke direct DeepSeek API (harga sama, beda endpoint) |
| Limit 5hr tercapai | Cache aggressively, batch calls, atau aktifkan Zen balance |
| Model quality drop | Switch V4 Pro ↔ Flash di config, ga perlu code change |
| Region latency | Model di-host SG, ~30-50ms dari Indonesia. OK. |

---

# 2. DESAIN

## 2.1 Pendekatan

- Desain **mengikuti jalannya flow**, bukan sebaliknya
- Present duluan hasil Bu Santi untuk alignment
- Desain cover: **Admin Dashboard** (web), bukan bot canvas (bot = chat, tidak perlu UI kompleks)

## 2.2 Yang Perlu Desain

| Komponen | Owner | Stack |
|----------|-------|-------|
| Admin Dashboard (lihat leads, kontrak, jadwal training) | Bu Santi | Next.js / Flask + Tailwind |
| Branding bot (foto profil, nama) | Bu Santi | Akses ke 2 nomor WA |
| Template pesan static (sapaan, FAQ) | Bu Santi + Tim | Editable via prompt.txt |
| PDF template (quote, kontrak, sertifikat) | Bu Santi | ReportLab / docx template |

## 2.3 Next Step Desain

1. **Senin:** Present Bu Santi show desain dashboard
2. Feedback dari flow chat (Vickry kasih input teknis)
3. Final desain M2 → implement M5

---

# 3. DIGITAL MARKETING

## 3.1 Strategi Funnel

```
[Brand Awareness]
    │  → konten edukasi: tips freezer, training value
    ▼
[Consideration]
    │  → testimoni, case study, FAQ
    ▼
[Conversion]
    │  → WhatsApp click-to-chat, promo
    ▼
[Retention]
    │  → after-sales support, renewal reminder
    ▼
[Advocacy]
    → referral program, rating
```

## 3.2 Platform & Konten

| Platform | Konten | Tujuan |
|----------|--------|--------|
| Instagram/TikTok | Tips freezer maintenance, showcase training | Awareness |
| Google Business | Listing DNA Freezer + Academy | Local SEO |
| Facebook/IG Ads | Retarget yang udah chat | Conversion |
| WhatsApp Status | Promo bulanan, testimoni | Retention |
| LinkedIn (Academy) | Content B2B training, certificate showcase | B2B leads |

## 3.3 Timing Advertising — Kapan Waktunya?

### Phase 1: Pre-Launch (Minggu 1-4) — NO ADS
- Build konten organic: 3-5 post/week
- Foto unit freezer, jadwal training
- Engage community (group resto, F&B)

### Phase 2: Soft Launch (Minggu 5-6) — LIGHT ADS
- Bot sudah jalan basic flow
- Test dengan network internal
- Iklan retarget ke yang udah visit profile

### Phase 3: Boost (Post-Launch, M7+) — FULL ADS
- Funnel udah tested
- Dashboard ready buat track leads
- Iklan conversion: click-to-WA
- Budget iklan: Rp 500rb-1.5jt/bln

### Signal "Saatnya Iklan"
✅ Bot flow tested end-to-end
✅ Admin dashboard siap track leads
✅ Konten organic sudah 10+ post
✅ Pricing final
✅ NDA/legal clear

## 3.4 Budget Digital Marketing

| Phase | Biaya/bln | Channel |
|-------|-----------|---------|
| Pre-launch | Rp 0 (organic) | IG, TikTok |
| Soft launch | Rp 300-500rb | IG/FB ads (retarget) |
| Boost | Rp 1-2jt | Meta + Google ads |
| Maintenance | Rp 500rb-1jt | Retargeting + promo |

---

# 4. RINGKASAN UNTUK PRESENTASI SENIN

## Yang Saya Presentasikan

1. **Framework** (15 menit)
   - Flow diagram rental + training (closing = admin)
   - Stack & kenapa pilih ini
   - Step-by-step pembagian tugas (RACI)
   - Timeline 6 minggu

2. **Budgeting** (10 menit)
   - Biaya operasional MVP: Rp 305-765rb/bln
   - Upgrade path kalau serius
   - Payment: handle admin manual (bot cuma jembatan)

3. **Desain** (10 menit)
   - Present Bu Santi dulu
   - Saya kasih input teknis (apa yang perlu UI, apa otomatis bot)
   - Final M2 → implement M5

4. **Digital Marketing** (10 menit)
   - Funnel strategy
   - Timing iklan: baru M7 ke atas (post-launch)
   - Budget per phase

5. **Q&A + Decision Points** (15 menit)
   - VPS: pakai existing atau KVM 2 baru?
   - Database: Supabase free tier OK?
   - Nomor WA: dari nama perusahaan atau baru?
   - Budget approved?

## Decision Points (butuh jawaban atasan Senin)

1. ✅ / ❌ VPS: pakai existing Tencent (gratis) atau beli KVM 2 baru (Rp 145–245rb/bln, region SG/ID)
2. ✅ / ❌ Database: Supabase free tier OK (500MB, gratis sampe 1-1.5 tahun)?
3. ✅ / ❌ 2 nomor WA business pakai nomor yang ada atau beli baru
4. ✅ / ❌ Budget Rp 305–765rb/bln approved?
5. ✅ / ❌ Timeline 6 minggu solo dev approve?
6. ✅ / ❌ Nama bot & branding (DNA Freezer / DNA Academy final?)

---

## Lampiran

- Arsitektur teknis detail: lihat CLAUDE.md
- Pattern AI (reference): c:\belajar luar kampus\bot_wa (Life Tracker v1.6.1)
- DB schema: 9 tables (customers, freezer_units, quotes, contracts, deliveries, courses, schedules, registrations, certificates)