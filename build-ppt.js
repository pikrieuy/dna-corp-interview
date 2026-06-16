const PptxGenJS = require("pptxgenjs");
const path = require("path");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 inches
pptx.author = "Vickry";
pptx.company = "DNA Freezer";
pptx.subject = "DNA Lebih Efisien dengan Teknologi — Rencana 6 Bulan";

// ===== COLOR PALETTE (DNA Kuning-Putih) =====
const DNA_KUNING = "E5A100";
const DNA_KUNING_TUA = "8B6F00";
const DNA_KUNING_MUDA = "FFF8E1";
const DNA_ORANGE = "FF6B35";
const DNA_PUTIH = "FFFFFF";
const DNA_ABU = "F5F7FA";
const DNA_ABU_TUA = "6B7280";
const DNA_HITAM = "1F2937";
const DNA_GREEN = "10B981";
const DNA_RED = "EF4444";

// ===== MASTER SLIDE STYLING =====
pptx.defineSlideMaster({
  title: "DNA_MASTER",
  background: { color: DNA_PUTIH },
  objects: [
    {
      rect: {
        x: 0, y: 7.1, w: 13.33, h: 0.4,
        fill: { color: DNA_KUNING },
      },
    },
  ],
});

// ===== HELPER: Slide Judul (Cover) =====
function coverSlide(title, subtitle) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_KUNING };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: DNA_ORANGE },
  });

  slide.addText(title, {
    x: 1, y: 1.5, w: 11.33, h: 2,
    fontSize: 40, fontFace: "Arial", bold: true,
    color: DNA_PUTIH, align: "center", valign: "middle",
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: 5.5, y: 3.7, w: 2.33, h: 0.06, fill: { color: DNA_ORANGE },
  });

  slide.addText(subtitle, {
    x: 1.5, y: 4.0, w: 10.33, h: 1.2,
    fontSize: 18, fontFace: "Arial",
    color: "FFF8E1", align: "center", valign: "top",
  });

  slide.addText("Vickry — Digital & Automation Specialist", {
    x: 1, y: 6.2, w: 11.33, h: 0.6,
    fontSize: 14, fontFace: "Arial",
    color: "FFE599", align: "center",
  });

  return slide;
}

// ===== HELPER: Section Divider =====
function sectionSlide(number, title) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_KUNING_TUA };

  slide.addShape(pptx.ShapeType.rect, {
    x: 1, y: 0, w: 0.08, h: 7.5, fill: { color: DNA_ORANGE },
  });

  slide.addText(`0${number}`, {
    x: 1.5, y: 2, w: 3, h: 1.5,
    fontSize: 60, fontFace: "Arial", bold: true,
    color: DNA_ORANGE,
  });

  slide.addText(title, {
    x: 1.5, y: 3.5, w: 10, h: 1.5,
    fontSize: 28, fontFace: "Arial", bold: true,
    color: DNA_PUTIH,
  });

  return slide;
}

// ===== HELPER: Convert string array to PptxGenJS text objects =====
function toTextObjects(arr) {
  return arr.map(line => ({ text: line, options: { bullet: true, fontSize: 13, fontFace: "Arial", color: DNA_HITAM, breakType: "none" } }));
}

// ===== HELPER: Content Slide (Default Layout) =====
function contentSlide(title, bulletsLeft, bulletsRight) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_PUTIH };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: DNA_KUNING },
  });

  slide.addText(title, {
    x: 0.6, y: 0.3, w: 12, h: 0.9,
    fontSize: 22, fontFace: "Arial", bold: true,
    color: DNA_KUNING_TUA,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 1.15, w: 3, h: 0.04, fill: { color: DNA_ORANGE },
  });

  if (bulletsLeft) {
    slide.addText(toTextObjects(bulletsLeft), {
      x: 0.6, y: 1.5, w: bulletsRight ? 5.8 : 12, h: 5.2,
      valign: "top", lineSpacingMultiple: 1.5,
    });
  }

  if (bulletsRight) {
    slide.addText(toTextObjects(bulletsRight), {
      x: 6.8, y: 1.5, w: 5.8, h: 5.2,
      valign: "top", lineSpacingMultiple: 1.5,
    });
  }

  return slide;
}

// ===== HELPER: Before/After Slide =====
function beforeAfterSlide(title, beforeTitle, beforeItems, afterTitle, afterItems) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_PUTIH };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: DNA_KUNING },
  });

  slide.addText(title, {
    x: 0.6, y: 0.3, w: 12, h: 0.9,
    fontSize: 22, fontFace: "Arial", bold: true, color: DNA_KUNING_TUA,
  });

  // BEFORE box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 1.5, w: 5.8, h: 5.3,
    fill: { color: "FEF2F2" },
    rectRadius: 0.15,
    line: { color: "FECACA", width: 1.5 },
  });

  slide.addText("❌  " + beforeTitle, {
    x: 0.8, y: 1.7, w: 5.2, h: 0.6,
    fontSize: 16, fontFace: "Arial", bold: true, color: DNA_RED,
  });

  slide.addText(beforeItems.map(i => ({ text: "• " + i, options: { fontSize: 13, fontFace: "Arial", color: "7F1D1D", bullet: false, breakType: "none" } })), {
    x: 0.8, y: 2.4, w: 5.2, h: 4,
    fontSize: 13, fontFace: "Arial", color: "7F1D1D",
    valign: "top", lineSpacingMultiple: 1.6,
  });

  // Arrow
  slide.addText("→", {
    x: 5.8, y: 3.5, w: 1.5, h: 1,
    fontSize: 36, fontFace: "Arial", bold: true, color: DNA_KUNING, align: "center",
  });

  // AFTER box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.0, y: 1.5, w: 5.8, h: 5.3,
    fill: { color: "ECFDF5" },
    rectRadius: 0.15,
    line: { color: "A7F3D0", width: 1.5 },
  });

  slide.addText("✅  " + afterTitle, {
    x: 7.3, y: 1.7, w: 5.2, h: 0.6,
    fontSize: 16, fontFace: "Arial", bold: true, color: DNA_GREEN,
  });

  slide.addText(afterItems.map(i => ({ text: "• " + i, options: { fontSize: 13, fontFace: "Arial", color: "064E3B", bullet: false, breakType: "none" } })), {
    x: 7.3, y: 2.4, w: 5.2, h: 4,
    fontSize: 13, fontFace: "Arial", color: "064E3B",
    valign: "top", lineSpacingMultiple: 1.6,
  });

  return slide;
}

// ===== HELPER: Image/Card Slide =====
function cardSlide(title, cards) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_ABU };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: DNA_KUNING },
  });

  slide.addText(title, {
    x: 0.6, y: 0.3, w: 12, h: 0.9,
    fontSize: 22, fontFace: "Arial", bold: true, color: DNA_KUNING_TUA,
  });

  const cardW = cards.length === 3 ? 3.8 : cards.length === 4 ? 2.9 : 5.5;
  const startX = cards.length === 3 ? 0.7 : cards.length === 4 ? 0.5 : 3.5;

  cards.forEach((card, idx) => {
    const cx = startX + idx * (cardW + 0.4);

    slide.addShape(pptx.ShapeType.roundRect, {
      x: cx, y: 1.6, w: cardW, h: 5,
      fill: { color: DNA_PUTIH },
      rectRadius: 0.15,
      shadow: { type: "outer", blur: 8, offset: 2, color: "000000", opacity: 0.1 },
    });

    if (card.icon) {
      slide.addText(card.icon, {
        x: cx, y: 1.8, w: cardW, h: 1,
        fontSize: 36, fontFace: "Arial", align: "center",
      });
    }

    slide.addText(card.title, {
      x: cx + 0.3, y: 2.6, w: cardW - 0.6, h: 0.7,
      fontSize: 15, fontFace: "Arial", bold: true,
      color: DNA_KUNING_TUA, align: "center",
    });

    slide.addText(card.items.map(i => ({ text: "• " + i, options: { fontSize: 11, fontFace: "Arial", color: DNA_ABU_TUA, bullet: false, breakType: "none" } })), {
      x: cx + 0.3, y: 3.4, w: cardW - 0.6, h: 2.8,
      fontSize: 11, fontFace: "Arial", color: DNA_ABU_TUA,
      valign: "top", lineSpacingMultiple: 1.5,
    });
  });

  return slide;
}

// ===== HELPER: Closing Slide =====
function closingSlide(title, bullets) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_KUNING };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: DNA_ORANGE },
  });

  slide.addText(title, {
    x: 1, y: 1.5, w: 11.33, h: 1.5,
    fontSize: 36, fontFace: "Arial", bold: true,
    color: DNA_PUTIH, align: "center",
  });

  slide.addText(bullets.map(b => "✦  " + b).join("\n"), {
    x: 2.5, y: 3.3, w: 8.33, h: 2.5,
    fontSize: 16, fontFace: "Arial", color: "FFF8E1",
    lineSpacingMultiple: 1.8, align: "left",
  });

  slide.addText("Pertanyaan?", {
    x: 1, y: 6.2, w: 11.33, h: 0.8,
    fontSize: 24, fontFace: "Arial", bold: true,
    color: DNA_ORANGE, align: "center",
  });

  return slide;
}

// ===== HELPER: Timeline Slide =====
function timelineSlide(title, phases) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_PUTIH };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: DNA_KUNING },
  });

  slide.addText(title, {
    x: 0.6, y: 0.3, w: 12, h: 0.9,
    fontSize: 22, fontFace: "Arial", bold: true, color: DNA_KUNING_TUA,
  });

  // Timeline line
  slide.addShape(pptx.ShapeType.rect, {
    x: 1.5, y: 1.8, w: 10.3, h: 0.04, fill: { color: DNA_KUNING },
  });

  const phaseW = 10.3 / phases.length;

  phases.forEach((p, idx) => {
    const cx = 1.5 + idx * phaseW;

    slide.addShape(pptx.ShapeType.ellipse, {
      x: cx + phaseW / 2 - 0.15, y: 1.6, w: 0.3, h: 0.3,
      fill: { color: DNA_ORANGE },
    });

    slide.addText(p.month, {
      x: cx, y: 1.1, w: phaseW, h: 0.5,
      fontSize: 12, fontFace: "Arial", bold: true,
      color: DNA_ORANGE, align: "center",
    });

    slide.addText(p.title, {
      x: cx, y: 2.1, w: phaseW, h: 0.6,
      fontSize: 14, fontFace: "Arial", bold: true,
      color: DNA_KUNING_TUA, align: "center",
    });

    slide.addText(p.items.map(i => "• " + i).join("\n"), {
      x: cx + 0.2, y: 2.8, w: phaseW - 0.4, h: 3.5,
      fontSize: 11, fontFace: "Arial", color: DNA_HITAM,
      valign: "top", lineSpacingMultiple: 1.5,
    });
  });

  return slide;
}

// ===== HELPER: Gambar 3x3 Grid (untuk mockup feed Instagram) =====
function drawGrid(slide, startX, startY, cellW, cellH, gap, rows, cols, gridData, mode) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (cellW + gap);
      const y = startY + r * (cellH + gap);

      let fillColor, textColor, borderColor;

      if (mode === "gray") {
        fillColor = "E5E7EB";
        textColor = "9CA3AF";
        borderColor = "D1D5DB";
      } else if (mode === "chess") {
        const isKuning = (r + c) % 2 === 0;
        fillColor = isKuning ? DNA_KUNING : DNA_PUTIH;
        textColor = isKuning ? DNA_PUTIH : DNA_HITAM;
        borderColor = isKuning ? DNA_KUNING_TUA : "E5E0D0";
      }

      slide.addShape(pptx.ShapeType.roundRect, {
        x, y, w: cellW, h: cellH,
        fill: { color: fillColor },
        rectRadius: 0.06,
        line: { color: borderColor, width: 0.5 },
      });

      if (gridData && gridData[r] && gridData[r][c]) {
        slide.addText(gridData[r][c], {
          x: x + 0.1, y: y + 0.1, w: cellW - 0.2, h: cellH - 0.2,
          fontSize: 8, fontFace: "Arial", bold: true,
          color: textColor, align: "center", valign: "middle",
        });
      }
    }
  }
}

// ===== HELPER: Feed Grid Comparison Slide (custom — untuk Proyek #3) =====
function feedComparisonSlide(title, leftLabel, leftGrid, leftNote, rightLabel, rightGrid, rightNote) {
  const slide = pptx.addSlide();
  slide.background = { fill: DNA_PUTIH };

  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: DNA_KUNING },
  });

  slide.addText(title, {
    x: 0.6, y: 0.2, w: 12, h: 0.8,
    fontSize: 22, fontFace: "Arial", bold: true, color: DNA_KUNING_TUA,
  });

  // --- LEFT SIDE ---
  slide.addText(leftLabel, {
    x: 0.5, y: 1.0, w: 5.0, h: 0.5,
    fontSize: 14, fontFace: "Arial", bold: true, color: DNA_RED, align: "center",
  });

  drawGrid(slide, 0.8, 1.6, 1.3, 1.3, 0.08, 3, 3, leftGrid, "gray");

  slide.addText(leftNote, {
    x: 0.5, y: 5.8, w: 5.0, h: 0.5,
    fontSize: 11, fontFace: "Arial", italic: true, color: DNA_ABU_TUA, align: "center",
  });

  // --- ARROW ---
  slide.addText("→", {
    x: 5.7, y: 3.2, w: 1.5, h: 1,
    fontSize: 42, fontFace: "Arial", bold: true, color: DNA_KUNING, align: "center",
  });

  // --- RIGHT SIDE ---
  slide.addText(rightLabel, {
    x: 7.0, y: 1.0, w: 5.5, h: 0.5,
    fontSize: 14, fontFace: "Arial", bold: true, color: DNA_GREEN, align: "center",
  });

  drawGrid(slide, 7.3, 1.6, 1.3, 1.3, 0.08, 3, 3, rightGrid, "chess");

  slide.addText(rightNote, {
    x: 7.0, y: 5.8, w: 5.5, h: 0.5,
    fontSize: 11, fontFace: "Arial", italic: true, color: DNA_ABU_TUA, align: "center",
  });

  return slide;
}

// ==========================================
// SLIDE-BY-SLIDE
// ==========================================

// SLIDE 1: COVER
coverSlide(
  "DNA Lebih Efisien\ndengan Teknologi",
  "Rencana 6 Bulan ke Depan — Otomatisasi, Chatbot & Konten Digital"
);

// SLIDE 2: SIAPA SAYA
cardSlide("Siapa Saya", [
  {
    icon: "🖥️",
    title: "Bikin Sistem Otomatis",
    items: [
      "Chatbot AI untuk WhatsApp",
      "Laporan tren pasar otomatis",
      "Pipeline konten semi-otomatis",
    ],
  },
  {
    icon: "🎓",
    title: "Pengajar Lab BINUS",
    items: [
      "Terbukti bisa transfer ilmu",
      "Bisa train tim internal DNA",
      "Bukan fresh graduate random",
    ],
  },
  {
    icon: "🎨",
    title: "Ilustrasi Original",
    items: [
      "Bikin karakter maskot DNA",
      "Infografis untuk blog & sosmed",
      "Visual yang tidak generic",
    ],
  },
]);

// SLIDE 3: YANG SAYA LIHAT DI DNA
contentSlide(
  "Yang Saya Lihat di DNA",
  [
    "Inquiry WA masuk → dijawab manual satu-satu oleh tim sales",
    "Blog punya artikel bagus → tapi 100% teks, tidak ada visual pendukung",
    "Instagram posting rutin → tapi isinya foto produk + spesifikasi semua",
    "10.000+ unit di 12 kota → data berlimpah tapi tidak diolah jadi insight",
    "Email bisnis masih Gmail → sinyal tim marketing kecil dan serba manual",
  ],
  [
    "TIM SALES HABIS WAKTU → untuk jawab pertanyaan yang sama berulang-ulang",
    "PENGUNJUNG BLOG BOSAN → tidak ada yang baca artikel sampai habis, tidak ada CTA",
    "ORANG SCROLL LEWAT → tidak ada video, tidak ada cerita manusia, tidak ada behind-the-scenes",
    "TIDAK TAHU TREN → kota mana demand naik? tipe freezer apa yang dicari? musim ramai kapan?",
    "BRAND CREDIBILITY → klien B2B besar notice email Gmail, ini mengurangi kepercayaan",
  ]
);

// SLIDE 4: SECTION — RENCANA 6 BULAN
sectionSlide(1, "Rencana 6 Bulan — 3 Proyek Besar");

// SLIDE 5: TIMELINE
timelineSlide("Timeline 6 Bulan ke Depan", [
  {
    month: "BULAN 1-2",
    title: "🤖 Chatbot WhatsApp",
    items: [
      "Jawab FAQ otomatis 24 jam",
      "Kualifikasi leads otomatis",
      "Transfer ke tim sales untuk closing",
      "Biaya: Rp 300-500rb/bulan",
    ],
  },
  {
    month: "BULAN 3-4",
    title: "📊 Laporan Tren",
    items: [
      "Tren cold chain mingguan",
      "Track kompetitor otomatis",
      "Rekomendasi konten & sales",
      "Dikirim tiap Senin pagi",
    ],
  },
  {
    month: "BULAN 5-6",
    title: "🎨 Upgrade Konten",
    items: [
      "Karakter maskot DNA original",
      "Video behind-the-scenes DFT",
      "Blog → carousel + infografis",
      "Pipeline konten semi-otomatis",
    ],
  },
]);

// SLIDE 6: SECTION — PROYEK 1: CHATBOT
sectionSlide(2, "Proyek #1 — Chatbot WhatsApp");

// SLIDE 7: CHATBOT BEFORE/AFTER
beforeAfterSlide(
  "Chatbot WhatsApp: Tim Sales Fokus Closing, Bot Jawab Pertanyaan Dasar",
  "SEBELUM",
  [
    "Tim sales ketik jawaban manual, satu per satu",
    "50+ pertanyaan sama berulang tiap hari",
    "Lead serius tidak sempat difollow-up",
  ],
  "SESUDAH",
  [
    "Chatbot jawab FAQ otomatis — 24 jam, 7 hari",
    "Bot tanya balik: bisnis apa? butuh berapa unit?",
    "Lead panas → transfer ke tim sales untuk closing",
    "Biaya WA: Rp 0 (gratis untuk layanan pelanggan)",
  ]
);

// SLIDE 8: CHATBOT MOCKUP VISUAL (teks deskripsi)
contentSlide(
  "Seperti Ini Chatbotnya Bekerja",
  [
    'PAGI (08:00): Bu Rina (UMKM frozen food) WA: "Sewa freezer untuk bisnis nugget harga berapa?"',
    'Bot langsung jawab: "Halo Bu Rina! Untuk UMKM frozen food, kami rekomendasi Curved Freezer 200L. Biaya sewa mulai Rp 400rb/bulan. Gratis instalasi + maintenance."',
    'SIANG (13:00): Pak Budi (resto) WA: "Freezer warna kuning bisa? Sesuai brand resto saya."',
    'Bot jawab: "Bisa, Pak! DNA menyediakan kustomisasi warna dan logo. Ini brosur dan contoh kustomisasi kami. Tim sales akan hubungi untuk detail."',
  ],
  [
    'MALAM (21:00): Ibu Dewi (apotek) WA: "Vaccine freezer -19°C ada? Kirim ke Malang bisa?"',
    "Bot jawab: \"Ada, Bu. Ini spesifikasi Vaccine Freezer kami. DNA hadir di 12 kota termasuk Malang. Tim sales akan hubungi besok pagi untuk penawaran.\"",
    "MINGGU (10:00): Seseorang WA: \"Bisa nego harga?\"",
    'Bot jawab: "Untuk negosiasi harga khusus, izinkan saya transfer ke tim sales kami ya. Mereka akan hubungi Anda segera."',
    "✨ BOT JALAN 24/7. TIDAK TIDUR. TIDAK LIBUR.",
  ]
);

// SLIDE 9: SECTION — PROYEK 2: LAPORAN TREN
sectionSlide(3, "Proyek #2 — Laporan Tren Otomatis");

// SLIDE 10: LAPORAN TREN
beforeAfterSlide(
  "Laporan Tren Mingguan: Setiap Senin Pagi, Tim Dapat Info Pasar",
  "SEBELUM — Cari Info Sendiri",
  [
    "Tim sales cek berita sendiri-sendiri",
    "Lihat sosmed kompetitor sesekali saja",
    "Tidak ada catatan terstruktur",
    "Informasi tersebar, tidak terpusat",
    "Tidak tahu topik apa yang lagi naik",
  ],
  "SESUDAH — Laporan Otomatis",
  [
    "Senin 08:00 → laporan masuk WA/email",
    "🔥 Topik trending: 'sewa freezer UMKM' ↑23%",
    "👀 Kompetitor: Sharp posting promo baru",
    "💡 Rekomendasi konten + target sales",
    "📈 Data dari Google Trends, berita, sosmed",
    "Semua otomatis — tidak ada yang ngetik manual",
  ]
);

// SLIDE 11: MOCKUP LAPORAN
contentSlide(
  "Contoh Laporan Mingguan — 1 Halaman Saja",
  [
    "🔍 YANG LAGI RAMAI MINGGU INI:",
    '  • "Sewa freezer UMKM" naik 23% (Google Trends)',
    '  • "Cold chain vaksin apotek" muncul di 3 portal berita',
    '  • "Cara menyimpan nugget" trending di TikTok (+40%)',
    "",
    "👀 KOMPETITOR BERGERAK:",
    "  • Sharp Indonesia posting case study baru di LinkedIn",
    "  • Brand X launching paket sewa 3 bulan (promo Ramadan)",
  ],
  [
    "💡 REKOMENDASI UNTUK TIM DNA:",
    "",
    "KONTEN:",
    '  • Bikin carousel "5 Cara Simpan Nugget" — naik di TikTok',
    "  • LinkedIn article tentang cold chain farmasi",
    "",
    "SALES:",
    "  • Prospek UMKM frozen food di Bandung & Surabaya",
    "  • Follow up leads segmen medis yang pending",
    "",
    "📊 Laporan ini dikirim OTOMATIS tiap Senin jam 8 pagi.",
  ]
);

// ==========================================
// PROYEK #3 — FEED INSTAGRAM JADI CIRI KHAS
// ==========================================

// SLIDE 12: SECTION
sectionSlide(4, "Proyek #3 — Feed Instagram Jadi Ciri Khas");

// SLIDE 13: VISUAL GRID — SEBELUM vs SESUDAH (THE STAR SLIDE)
feedComparisonSlide(
  "Feed DNA: Sekarang vs Dengan Pola Catur Kuning-Putih",
  "SEKARANG — Feed Monoton",
  [
    ["Foto\nProduk", "Spesifikasi\nFreezer", "Foto\nProduk"],
    ["Spesifikasi\nFreezer", "Foto\nProduk", "Spesifikasi\nFreezer"],
    ["Foto\nProduk", "Spesifikasi\nFreezer", "Foto\nProduk"],
  ],
  "❌ Tidak ada pola. Semua sama. Scroll lewat.",
  "DENGAN POLA CATUR — Feed Jadi Ciri Khas",
  [
    ["Edukasi\nCold Chain", "Komik\nDFT Servis", "Data\n10.000+ Unit"],
    ["Behind\nThe Scene", "Produk\nFreezer Baru", "Tips\nCold Chain"],
    ["Testimoni\nKlien B2B", "Ilustrasi\nOriginal", "CTA /\nPromo"],
  ],
  "✅ Ada ritme. Khas DNA. Orang berhenti scroll."
);

// SLIDE 14: APA ISI KOTAK KUNING & PUTIH?
contentSlide(
  "Apa Isi Kotak Kuning & Putih?",
  [
    "🟡 KOTAK KUNING — Konten Serius & Informatif:",
    "",
    "📚 Edukasi Cold Chain",
    "  • Cara simpan bahan baku frozen",
    "  • Suhu ideal tiap jenis produk",
    "  • Tips perawatan freezer",
    "",
    "📊 Data & Statistik",
    "  • Angka coverage DNA di Indonesia",
    "  • Infografis \"10.000+ unit di 12 kota\"",
    "  • Statistik industri cold chain",
    "",
    "🏢 Produk & Testimoni",
    "  • Spesifikasi freezer + foto profesional",
    "  • Case study klien B2B (Yogya, Super Indo)",
    "  • CTA: \"Butuh freezer? WA kami\"",
  ],
  [
    "⚪ KOTAK PUTIH — Konten Ringan & Manusia:",
    "",
    "😄 Komik Strip DFT",
    "  • Cerita teknisi di lapangan (4 panel)",
    "  • Situasi lucu / unik saat servis",
    "  • Behind-the-scenes tim DNA",
    "",
    "🎨 Ilustrasi Original",
    "  • Karya Vickry — bukan stock image",
    "  • Maskot Si Bang Frez muncul",
    "  • Visual untuk tips, quotes, event",
    "",
    "📅 Konten Rutin Mingguan",
    "  • Spotlight Wednesday: tips cold chain",
    "  • Format konsisten — orang nungguin",
    "  • Kayak komik strip koran mingguan",
  ]
);

// SLIDE 15: BLOG → VISUAL + MASKOT
contentSlide(
  "Blog → Visual (30 Menit) + Karakter Maskot DNA",
  [
    "📝 BLOG JADI CAROUSEL 5 SLIDE:",
    "",
    "Slide 1: HOOK — 1 angka mengejutkan",
    "  Contoh: \"70% UMKM frozen food gagal",
    "  karena penyimpanan tidak tepat\"",
    "",
    "Slide 2: MASALAH — pain point klien",
    "Slide 3: KENAPA — 3 penyebab singkat",
    "Slide 4: SOLUSI — apa yang DNA tawarkan",
    "Slide 5: CTA — \"Butuh freezer? WA kami\"",
    "",
    "⚡ 1 artikel blog = 5 slide carousel",
    "⚡ Waktu pengerjaan: ±30 menit",
    "⚡ Ilustrasi original — bukan template Canva",
  ],
  [
    "🧊 MASKOT — SI BANG FREZ:",
    "",
    "• Karakter freezer DNA yang hidup",
    "• Jadi 'wajah' semua konten ringan",
    "• Muncul di komik, tips, infografis",
    "• Ilustrasi original oleh Vickry",
    "• Orang lihat Bang Frez → ingat DNA",
    "",
    "📅 KONTEN RUTIN MINGGUAN:",
    "",
    "• Rabu: Spotlight — tips cold chain",
    "• Jumat: Komik DFT — cerita teknisi",
    "• Format konsisten — followers nungguin",
    "• Bang Frez selalu muncul di konten ini",
  ]
);

// ==========================================
// 90 HARI & PENUTUP
// ==========================================

// SLIDE 16: SECTION — 90 HARI PERTAMA
sectionSlide(5, "90 Hari Pertama — Detail Per Minggu");

// SLIDE 17: 90 HARI DETAIL
contentSlide(
  "Rencana 90 Hari Pertama",
  [
    "BULAN 1 — Dengar & Bangun Fondasi",
    "M1: Kenal tim + audit konten existing",
    "M2: Bikin template visual & content plan",
    "M3: Mulai produksi konten visual baru",
    "M4: Chatbot prototype versi 1 (tes internal)",
    "",
    "BULAN 2 — Mulai Jalan",
    "M5: Chatbot tes internal → kumpulkan feedback",
    "M6: Laporan tren prototype pertama",
    "M7: Konten video pertama (DFT in action)",
    "M8: Review performa konten, adjust strategi",
  ],
  [
    "BULAN 3 — Iterasi & Scale",
    "M9: Chatbot live untuk publik (soft launch)",
    "M10: Laporan tren rutin tiap Senin",
    "M11: Pipeline konten semi-otomatis berjalan",
    "M12: Evaluasi + adjust strategi 3 bulan ke depan",
    "",
    "🎯 TARGET AKHIR 90 HARI:",
    "✅ Chatbot WhatsApp jalan & dipakai",
    "✅ Laporan tren dikirim rutin",
    "✅ Konten DNA punya visual + video",
    "✅ Tim marketing kerja lebih efisien",
  ]
);

// SLIDE 18: KENAPA SAYA
cardSlide("Kenapa Saya — 4 Fungsi dalam 1 Orang", [
  {
    icon: "🖥️",
    title: "Bisa Bikin Sistem",
    items: [
      "Chatbot, automation, scraping",
      "Tidak cuma pakai tools — bisa BUILD",
      "Content creator biasa tidak bisa ini",
    ],
  },
  {
    icon: "🎓",
    title: "Pengajar BINUS",
    items: [
      "Kredibilitas akademik",
      "Terbukti bisa transfer knowledge",
      "Bisa train tim internal DNA",
    ],
  },
  {
    icon: "🎨",
    title: "Bisa Gambar",
    items: [
      "Ilustrasi original untuk DNA",
      "Maskot, infografis, visual brand",
      "Tidak perlu stock image",
    ],
  },
  {
    icon: "📊",
    title: "Data & Analisis",
    items: [
      "Olah data → insight bisnis",
      "Laporan tren pasar otomatis",
      "Data-driven content strategy",
    ],
  },
]);

// SLIDE 19: CLOSING
closingSlide("Mari Kita Mulai", [
  "Tidak perlu komitmen besar — mulai dari 1 proyek dulu",
  "Rekomendasi: Chatbot WhatsApp (paling cepat kelihatan hasilnya)",
  "Saya siap demo prototype — bisa dicoba langsung",
  "Kalau tidak cocok? Tinggal matikan. Tidak ada biaya penalti.",
  "DNA maju dengan teknologi — mulai hari ini.",
]);

// ==========================================
// SAVE
// ==========================================
const outputPath = path.join(
  "c:/belajar luar kampus/DNA corp (persiapan interview)",
  "PITCH-DNA-6-BULAN.pptx"
);

pptx.writeFile({ fileName: outputPath })
  .then(() => console.log("✅ PPTX saved:", outputPath))
  .catch((err) => console.error("❌ Error:", err));
