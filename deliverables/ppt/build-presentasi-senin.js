// Generate PPT untuk presentasi Senin (briefing boss).
// Source content: deliverables/presentation/PRESENTASI_SENIN.md
// Output: deliverables/presentation/PRESENTASI-SENIN.pptx
// Style: DNA kuning-orange, visual cards, icons, flow diagrams

const PptxGenJS = require("pptxgenjs");
const path = require("path");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 inches
pptx.author = "Vickry";
pptx.company = "DNA Corp";
pptx.subject = "Presentasi Senin — Framework WA Bot (DNA Freezer + DNA Academy)";

// ===== COLOR PALETTE (DNA Kuning-Putih) =====
const C = {
  kuning: "E5A100",
  kuningTua: "8B6F00",
  kuningMuda: "FFF8E1",
  orange: "FF6B35",
  putih: "FFFFFF",
  abu: "F5F7FA",
  abuTua: "6B7280",
  hitam: "1F2937",
  green: "10B981",
  red: "EF4444",
  blue: "2563EB",
  blueMuda: "DBEAFE",
  greenMuda: "D1FAE5",
  redMuda: "FEE2E2",
  kuningCard: "FEF3C7",
};

const ICON = {
  rocket: "🚀",
  money: "💰",
  chart: "📊",
  check: "✅",
  cross: "❌",
  star: "⭐",
  phone: "📱",
  bot: "🤖",
  brain: "🧠",
  gear: "⚙️",
  shield: "🛡️",
  fire: "🔥",
  bulb: "💡",
  target: "🎯",
  clock: "⏱️",
  user: "👤",
  users: "👥",
  doc: "📄",
  box: "📦",
  wrench: "🔧",
  globe: "🌐",
  trophy: "🏆",
  card: "💳",
  qr: "📱",
  arrow: "➜",
  dot: "●",
  // Flow arrows
  right: "▶",
  down: "▼",
  up: "▲",
  rightSmall: "▸",
  dash: "—",
  // Decision symbols
  q: "?",
};

// ===== MASTER =====
pptx.defineSlideMaster({
  title: "DNA_MASTER",
  background: { color: C.putih },
  objects: [
    { rect: { x: 0, y: 7.1, w: 13.33, h: 0.4, fill: { color: C.kuning } } },
    {
      text: {
        text: "DNA Corp — Presentasi Senin 2026-07-06",
        options: { x: 0.4, y: 7.15, w: 8, h: 0.3, fontSize: 9, fontFace: "Arial", color: C.kuningTua, align: "left", valign: "middle" },
      },
    },
    {
      text: {
        text: "Framework WhatsApp Bot",
        options: { x: 5, y: 7.15, w: 7.93, h: 0.3, fontSize: 9, fontFace: "Arial", color: C.abuTua, align: "right", valign: "middle" },
      },
    },
  ],
});

// ===== HELPERS =====

// Decorative corner for content slides
function addCorner(slide) {
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.06, fill: { color: C.kuning } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.06, w: 0.6, h: 0.05, fill: { color: C.orange } });
}

function header(slide, title, subtitle) {
  addCorner(slide);
  slide.addText(title, {
    x: 0.6, y: 0.25, w: 12, h: 0.6,
    fontSize: 24, fontFace: "Arial", bold: true, color: C.kuningTua,
  });
  slide.addShape(pptx.ShapeType.rect, { x: 0.6, y: 0.85, w: 1.2, h: 0.04, fill: { color: C.orange } });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.6, y: 0.95, w: 12, h: 0.4,
      fontSize: 13, fontFace: "Arial", color: C.abuTua, italic: true,
    });
  }
}

// COVER
function coverSlide(title, subtitle, kicker) {
  const slide = pptx.addSlide();
  slide.background = { fill: C.kuning };
  // Decorative shapes
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: C.orange } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 7.42, w: 13.33, h: 0.08, fill: { color: C.orange } });
  // Big circle accent
  slide.addShape(pptx.ShapeType.ellipse, { x: -2, y: 5, w: 4, h: 4, fill: { color: C.kuningTua, transparency: 50 } });
  slide.addShape(pptx.ShapeType.ellipse, { x: 11, y: -1.5, w: 3.5, h: 3.5, fill: { color: C.kuningTua, transparency: 50 } });

  slide.addText(kicker, {
    x: 1, y: 1.0, w: 11.33, h: 0.5,
    fontSize: 14, fontFace: "Arial", color: C.kuningMuda, align: "center", bold: true, charSpacing: 4,
  });
  slide.addText(title, {
    x: 1, y: 1.8, w: 11.33, h: 1.8,
    fontSize: 44, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
  });
  slide.addShape(pptx.ShapeType.rect, { x: 5.5, y: 4.0, w: 2.33, h: 0.06, fill: { color: C.orange } });
  slide.addText(subtitle, {
    x: 1.5, y: 4.3, w: 10.33, h: 1.0,
    fontSize: 18, fontFace: "Arial", color: C.kuningMuda, align: "center", valign: "top",
  });
  slide.addText("Vickry — Digital & Automation Specialist | 6 Juli 2026", {
    x: 1, y: 6.2, w: 11.33, h: 0.6,
    fontSize: 13, fontFace: "Arial", color: "FFE599", align: "center",
  });
}

// SECTION DIVIDER
function sectionSlide(num, title, kicker) {
  const slide = pptx.addSlide();
  slide.background = { fill: C.kuningTua };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.08, fill: { color: C.orange } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 7.42, w: 13.33, h: 0.08, fill: { color: C.orange } });
  slide.addShape(pptx.ShapeType.rect, { x: 1, y: 0, w: 0.08, h: 7.5, fill: { color: C.orange } });

  slide.addText("SECTION", {
    x: 1.5, y: 1.5, w: 4, h: 0.4,
    fontSize: 14, fontFace: "Arial", color: C.orange, charSpacing: 6, bold: true,
  });
  slide.addText(`0${num}`, {
    x: 1.5, y: 1.9, w: 5, h: 2.3,
    fontSize: 110, fontFace: "Arial", bold: true, color: C.orange, valign: "top",
  });
  slide.addShape(pptx.ShapeType.rect, { x: 1.5, y: 4.4, w: 2, h: 0.06, fill: { color: C.orange } });
  slide.addText(title, {
    x: 1.5, y: 4.6, w: 10.5, h: 1.0,
    fontSize: 32, fontFace: "Arial", bold: true, color: C.putih,
  });
  if (kicker) {
    slide.addText(kicker, {
      x: 1.5, y: 5.6, w: 10.5, h: 0.6,
      fontSize: 16, fontFace: "Arial", color: C.kuningMuda, italic: true,
    });
  }
}

// KPI / STAT CARD
function statCard(slide, x, y, w, h, icon, value, label, accent) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.putih },
    rectRadius: 0.12,
    line: { color: accent, width: 1.5 },
  });
  slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.12, h, fill: { color: accent } });
  slide.addText(icon, {
    x: x + 0.2, y: y + 0.15, w: 0.7, h: 0.5,
    fontSize: 24, fontFace: "Arial", align: "left", valign: "top",
  });
  slide.addText(value, {
    x: x + 0.95, y: y + 0.1, w: w - 1.1, h: 0.6,
    fontSize: 22, fontFace: "Arial", bold: true, color: accent, valign: "top",
  });
  slide.addText(label, {
    x: x + 0.95, y: y + 0.65, w: w - 1.1, h: h - 0.7,
    fontSize: 11, fontFace: "Arial", color: C.hitam, valign: "top",
  });
}

// FLOW DIAGRAM (horizontal boxes with arrows)
function flowDiagram(slide, steps, accent, startX, y, boxW, boxH, gapW) {
  steps.forEach((s, i) => {
    const x = startX + i * (boxW + gapW);
    // Number badge
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + boxW / 2 - 0.18, y: y - 0.32, w: 0.36, h: 0.36,
      fill: { color: accent },
      line: { color: C.putih, width: 2 },
    });
    slide.addText(`${i + 1}`, {
      x: x + boxW / 2 - 0.18, y: y - 0.32, w: 0.36, h: 0.36,
      fontSize: 13, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    // Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: boxW, h: boxH,
      fill: { color: C.kuningMuda },
      rectRadius: 0.08,
      line: { color: accent, width: 1.5 },
    });
    slide.addText(s, {
      x: x + 0.1, y: y + 0.05, w: boxW - 0.2, h: boxH - 0.1,
      fontSize: 11, fontFace: "Arial", color: C.hitam, align: "center", valign: "middle",
    });
    // Arrow (use chevron / triangle shape)
    if (i < steps.length - 1) {
      const ax = x + boxW + gapW / 2 - 0.15;
      const ay = y + boxH / 2 - 0.15;
      slide.addText("▶", {
        x: ax, y: ay, w: 0.3, h: 0.3,
        fontSize: 18, fontFace: "Arial", bold: true, color: accent, align: "center", valign: "middle",
      });
    }
  });
}

// FLOW DIAGRAM VERTICAL (with icons)
function flowVertical(slide, steps, startY, accent) {
  const boxH = 0.55;
  const gap = 0.18;
  const x = 1.2;
  const w = 8;
  steps.forEach((s, i) => {
    const y = startY + i * (boxH + gap);
    // Number
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x - 0.55, y, w: 0.4, h: 0.4,
      fill: { color: accent },
    });
    slide.addText(`${i + 1}`, {
      x: x - 0.55, y, w: 0.4, h: 0.4,
      fontSize: 14, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    // Connector line
    if (i < steps.length - 1) {
      slide.addShape(pptx.ShapeType.rect, {
        x: x - 0.36, y: y + 0.4, w: 0.02, h: gap + 0.15,
        fill: { color: accent, transparency: 50 },
      });
    }
    // Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h: boxH,
      fill: { color: C.kuningMuda },
      rectRadius: 0.06,
      line: { color: accent, width: 1.2 },
    });
    slide.addText(s, {
      x: x + 0.2, y, w: w - 0.4, h: boxH,
      fontSize: 12, fontFace: "Arial", color: C.hitam, valign: "middle",
    });
  });
}

// TABLE WITH HEADER COLOR
function tableSlide(title, subtitle, headers, rows, colW, accent) {
  const slide = pptx.addSlide();
  header(slide, title, subtitle);
  const startY = 1.5;
  // Header
  let x = 0.6;
  const totalW = colW.reduce((a, b) => a + b, 0);
  // Adjust
  const totalAvail = 12.1;
  const ratio = totalAvail / totalW;
  const cw = colW.map((w) => w * ratio);

  headers.forEach((h, i) => {
    slide.addShape(pptx.ShapeType.rect, {
      x, y: startY, w: cw[i], h: 0.5,
      fill: { color: accent || C.kuningTua },
    });
    slide.addText(h, {
      x: x + 0.05, y: startY, w: cw[i] - 0.1, h: 0.5,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    x += cw[i];
  });
  // Rows
  let y = startY + 0.5;
  rows.forEach((r, ri) => {
    const fill = ri % 2 === 0 ? C.abu : C.putih;
    let x2 = 0.6;
    r.forEach((c, i) => {
      slide.addShape(pptx.ShapeType.rect, {
        x: x2, y, w: cw[i], h: 0.42,
        fill: { color: fill },
        line: { color: "E5E7EB", width: 0.5 },
      });
      slide.addText(c, {
        x: x2 + 0.05, y, w: cw[i] - 0.1, h: 0.42,
        fontSize: 11, fontFace: "Arial", color: C.hitam, align: "center", valign: "middle",
      });
      x2 += cw[i];
    });
    y += 0.42;
  });
  return slide;
}

// COMPARE CARDS
function compareCards(slide, x, y, w, h, title, items, accent) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.putih },
    rectRadius: 0.12,
    line: { color: accent, width: 2 },
  });
  slide.addShape(pptx.ShapeType.rect, { x, y, w, h: 0.55, fill: { color: accent } });
  slide.addText(title, {
    x: x + 0.1, y, w: w - 0.2, h: 0.55,
    fontSize: 15, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
  });
  items.forEach((it, i) => {
    slide.addText(`${ICON.dot}  ${it}`, {
      x: x + 0.2, y: y + 0.7 + i * 0.32, w: w - 0.4, h: 0.3,
      fontSize: 11, fontFace: "Arial", color: C.hitam, valign: "top",
    });
  });
}

// BULLET SLIDE
function bulletSlide(title, subtitle, leftItems, rightItems) {
  const slide = pptx.addSlide();
  header(slide, title, subtitle);
  if (leftItems) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.5, y: 1.5, w: rightItems ? 6.0 : 12.3, h: 5.4,
      fill: { color: C.abu },
      rectRadius: 0.1,
    });
    leftItems.forEach((it, i) => {
      const y = 1.7 + i * 0.4;
      slide.addShape(pptx.ShapeType.ellipse, { x: 0.7, y: y + 0.05, w: 0.18, h: 0.18, fill: { color: C.kuning } });
      slide.addText(it, {
        x: 1.0, y, w: rightItems ? 5.3 : 11.5, h: 0.32,
        fontSize: 12, fontFace: "Arial", color: C.hitam, valign: "top",
      });
    });
  }
  if (rightItems) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.5, w: 6.0, h: 5.4,
      fill: { color: C.kuningMuda },
      rectRadius: 0.1,
      line: { color: C.kuning, width: 1.5 },
    });
    rightItems.forEach((it, i) => {
      const y = 1.7 + i * 0.4;
      slide.addText(ICON.star, {
        x: 7.0, y: y + 0.02, w: 0.25, h: 0.3,
        fontSize: 13, fontFace: "Arial",
      });
      slide.addText(it, {
        x: 7.3, y, w: 5.3, h: 0.32,
        fontSize: 12, fontFace: "Arial", color: C.hitam, valign: "top",
      });
    });
  }
  return slide;
}

// CHAT BUBBLE for AI example
function chatBubble(slide, x, y, w, h, text, side) {
  const fill = side === "user" ? C.blueMuda : C.kuningMuda;
  const label = side === "user" ? "Customer" : "Bot DNA";
  const labelColor = side === "user" ? C.blue : C.kuningTua;
  slide.addText(label, {
    x: x, y: y - 0.32, w: w, h: 0.25,
    fontSize: 10, fontFace: "Arial", bold: true, color: labelColor,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: fill },
    rectRadius: 0.12,
    line: { color: labelColor, width: 1 },
  });
  slide.addText(text, {
    x: x + 0.15, y: y + 0.05, w: w - 0.3, h: h - 0.1,
    fontSize: 11, fontFace: "Arial", color: C.hitam, valign: "middle",
  });
}

// =====================================================================
// SLIDES
// =====================================================================

// 1. COVER
coverSlide(
  "Framework WhatsApp Bot",
  "DNA Freezer & DNA Academy",
  "PRESENTASI SENIN"
);

// 2. AGENDA — KPI style
function agendaSlide() {
  const slide = pptx.addSlide();
  header(slide, "Agenda", "Apa yang akan dibahas di 30 menit ke depan");
  const items = [
    { icon: ICON.gear, title: "Framework Bot", desc: "Flow, step-by-step, RACI, timeline" },
    { icon: ICON.money, title: "Budgeting", desc: "Biaya MVP + peran bot vs admin" },
    { icon: ICON.wrench, title: "Desain", desc: "Mengikuti flow, Bu Santi present duluan" },
    { icon: ICON.chart, title: "Digital Marketing", desc: "Arah & timing advertising" },
    { icon: ICON.target, title: "Decision Points", desc: "5 pertanyaan untuk atasan" },
  ];
  items.forEach((it, i) => {
    const y = 1.7 + i * 0.95;
    // Big icon
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 0.7, y, w: 0.8, h: 0.8,
      fill: { color: C.kuning },
    });
    slide.addText(it.icon, {
      x: 0.7, y, w: 0.8, h: 0.8,
      fontSize: 28, fontFace: "Arial", align: "center", valign: "middle",
    });
    // Number
    slide.addText(`0${i + 1}`, {
      x: 1.7, y: y + 0.05, w: 0.6, h: 0.3,
      fontSize: 14, fontFace: "Arial", bold: true, color: C.orange,
    });
    slide.addText(it.title, {
      x: 2.3, y, w: 8, h: 0.4,
      fontSize: 18, fontFace: "Arial", bold: true, color: C.hitam,
    });
    slide.addText(it.desc, {
      x: 2.3, y: y + 0.42, w: 10, h: 0.32,
      fontSize: 12, fontFace: "Arial", color: C.abuTua,
    });
  });
}
agendaSlide();

// 3. SECTION 01
sectionSlide(1, "Framework WhatsApp Bot", "Arsitektur, flow, dan pembagian kerja");

// 4. TUJUAN — KPI cards
function tujuanSlide() {
  const slide = pptx.addSlide();
  header(slide, "Tujuan: 2 Bot WhatsApp B2B", "Masing-masing dengan nomor & audience berbeda");

  statCard(slide, 0.6, 1.7, 6.0, 1.3, ICON.phone, "DNA FREEZER", "Owner restoran / bisnis F&B\nLayanan: rental freezer & chiller", C.orange);
  statCard(slide, 6.8, 1.7, 6.0, 1.3, ICON.doc, "DNA ACADEMY", "Karyawan / staf / individu\nLayanan: pelatihan & training", C.blue);

  // Key points
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 3.4, w: 12.2, h: 3.5,
    fill: { color: C.abu },
    rectRadius: 0.12,
  });
  slide.addText("Kenapa 2 bot terpisah?", {
    x: 0.9, y: 3.55, w: 11.5, h: 0.45,
    fontSize: 16, fontFace: "Arial", bold: true, color: C.kuningTua,
  });
  const reasons = [
    `${ICON.dot} Audience & flow berbeda — freezer = B2B (owner resto), academy = training (individu/HRD)`,
    `${ICON.dot} Tools & prompt terpisah — katalog freezer ≠ katalog course`,
    `${ICON.dot} Risiko terisolasi — kalau 1 bot error, yang lain tetap jalan`,
    `${ICON.dot} Branding jelas — customer tau persis mereka chat ke siapa`,
  ];
  reasons.forEach((r, i) => {
    slide.addText(r, {
      x: 1.1, y: 4.1 + i * 0.45, w: 11.5, h: 0.4,
      fontSize: 12, fontFace: "Arial", color: C.hitam,
    });
  });
}
tujuanSlide();

// 5. STACK — Grid icon layout
function stackSlide() {
  const slide = pptx.addSlide();
  header(slide, "Stack Teknologi", "Teruji, murah, mudah di-maintain solo dev");

  const items = [
    { icon: ICON.gear, name: "FastAPI", role: "Backend", desc: "Python, async, scalable" },
    { icon: ICON.phone, name: "Baileys", role: "WA Bridge", desc: "Node, gratis, 2 nomor" },
    { icon: ICON.brain, name: "DeepSeek V4", role: "AI Engine", desc: "OpenCode Go, murah" },
    { icon: ICON.box, name: "Supabase", role: "Database", desc: "Postgres + dashboard" },
    { icon: ICON.doc, name: "Google Drive", role: "Storage", desc: "Invoice, kontrak, cert" },
    { icon: ICON.globe, name: "VPS KVM 2", role: "Hosting", desc: "2C/8G, region SG/ID" },
  ];
  const cols = 3;
  const cardW = 3.8;
  const cardH = 2.4;
  const startX = 0.6;
  const startY = 1.55;
  const gapX = 0.25;
  const gapY = 0.2;
  items.forEach((it, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: cardW, h: cardH,
      fill: { color: C.putih },
      rectRadius: 0.1,
      line: { color: C.kuning, width: 1.5 },
    });
    // Top accent
    slide.addShape(pptx.ShapeType.rect, { x, y, w: cardW, h: 0.5, fill: { color: C.kuning } });
    slide.addText(it.icon, {
      x: x + 0.1, y, w: 0.5, h: 0.5,
      fontSize: 18, fontFace: "Arial", align: "center", valign: "middle",
    });
    slide.addText(it.role.toUpperCase(), {
      x: x + 0.6, y, w: cardW - 0.7, h: 0.5,
      fontSize: 10, fontFace: "Arial", bold: true, color: C.kuningTua, valign: "middle", charSpacing: 2,
    });
    slide.addText(it.name, {
      x: x + 0.2, y: y + 0.6, w: cardW - 0.4, h: 0.5,
      fontSize: 18, fontFace: "Arial", bold: true, color: C.hitam,
    });
    slide.addText(it.desc, {
      x: x + 0.2, y: y + 1.15, w: cardW - 0.4, h: 0.5,
      fontSize: 11, fontFace: "Arial", color: C.abuTua,
    });
  });
}
stackSlide();

// 6. FLOW DNA FREEZER — bot sebagai jembatan, closing = admin
function flowFreezerSlide() {
  const slide = pptx.addSlide();
  header(slide, `Flow DNA Freezer ${ICON.phone}`, "Bot = jembatan info. Closing (negosiasi, kontrak, bayar) = admin asli");

  const steps = [
    "Customer chat via WhatsApp",
    "Bot: salam + tanya kebutuhan (tipe usaha, lokasi, unit)",
    "Bot: rekomendasikan tipe + range harga",
    "Bot: kumpulkan data kebutuhan (unit, durasi, PIC)",
    "Bot: rangkum + serah-terima ke admin",
    "Bot: notif ke admin (WA + dashboard)",
    "Admin: negosiasi, kontrak, atur bayar, delivery",
    "Bot: kirim reminder + update status ke customer",
  ];
  flowVertical(slide, steps, 1.55, C.orange);

  // Right side: tools used
  const rx = 10.2;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.55, w: 2.6, h: 5.4,
    fill: { color: C.kuningMuda },
    rectRadius: 0.1,
    line: { color: C.kuning, width: 1.5 },
  });
  slide.addText("Tools AI", {
    x: rx, y: 1.65, w: 2.6, h: 0.4,
    fontSize: 13, fontFace: "Arial", bold: true, color: C.kuningTua, align: "center",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: rx + 0.4, y: 2.05, w: 1.8, h: 0.03, fill: { color: C.kuning },
  });
  const tools = [
    { name: "get_catalog", step: 3 },
    { name: "save_lead", step: 4 },
    { name: "handoff_to_admin", step: 5 },
    { name: "check_status", step: 8 },
  ];
  tools.forEach((t, i) => {
    const ty = 2.2 + i * 0.7;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: rx + 0.2, y: ty, w: 2.2, h: 0.55,
      fill: { color: C.putih },
      rectRadius: 0.05,
      line: { color: C.orange, width: 1 },
    });
    slide.addText(`step ${t.step}`, {
      x: rx + 0.25, y: ty + 0.03, w: 2.1, h: 0.2,
      fontSize: 8, fontFace: "Arial", color: C.orange, bold: true,
    });
    slide.addText(t.name, {
      x: rx + 0.25, y: ty + 0.2, w: 2.1, h: 0.35,
      fontSize: 11, fontFace: "Arial", color: C.hitam, bold: true,
    });
  });
}
flowFreezerSlide();

// 7. FLOW DNA ACADEMY — bot sebagai jembatan, closing = admin
function flowAcademySlide() {
  const slide = pptx.addSlide();
  header(slide, `Flow DNA Academy ${ICON.doc}`, "Bot = jembatan info. Closing (bayar, sertifikat) = admin asli");

  const steps = [
    "Participant chat via WhatsApp",
    "Bot: salam + tanya kebutuhan training",
    "Bot: kirim katalog course + jadwal batch",
    "Participant pilih course + tanggal",
    "Bot: kumpulkan data pendaftar (nama, perusahaan)",
    "Bot: rangkum + serah-terima ke admin",
    "Admin: invoice, verifikasi bayar, konfirmasi slot",
    "Bot: kirim reminder H-7 / H-1 / link sertifikat",
  ];
  flowVertical(slide, steps, 1.55, C.blue);

  // Right side: tools
  const rx = 10.2;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.55, w: 2.6, h: 5.4,
    fill: { color: C.blueMuda },
    rectRadius: 0.1,
    line: { color: C.blue, width: 1.5 },
  });
  slide.addText("Tools AI", {
    x: rx, y: 1.65, w: 2.6, h: 0.4,
    fontSize: 13, fontFace: "Arial", bold: true, color: C.blue, align: "center",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: rx + 0.4, y: 2.05, w: 1.8, h: 0.03, fill: { color: C.blue },
  });
  const tools = [
    { name: "list_courses", step: 3 },
    { name: "check_schedule", step: 4 },
    { name: "register_participant", step: 5 },
    { name: "get_certificate", step: 9 },
  ];
  tools.forEach((t, i) => {
    const ty = 2.2 + i * 0.7;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: rx + 0.2, y: ty, w: 2.2, h: 0.55,
      fill: { color: C.putih },
      rectRadius: 0.05,
      line: { color: C.blue, width: 1 },
    });
    slide.addText(`step ${t.step}`, {
      x: rx + 0.25, y: ty + 0.03, w: 2.1, h: 0.2,
      fontSize: 8, fontFace: "Arial", color: C.blue, bold: true,
    });
    slide.addText(t.name, {
      x: rx + 0.25, y: ty + 0.2, w: 2.1, h: 0.35,
      fontSize: 11, fontFace: "Arial", color: C.hitam, bold: true,
    });
  });
}
flowAcademySlide();

// 8. AI PATTERN — chat bubbles (bot sebagai jembatan, admin closing)
function aiPatternSlide() {
  const slide = pptx.addSlide();
  header(slide, `AI Pattern — Bot Jembatan ${ICON.brain}`, "Bot ngobrol + kumpulkan data → serah-terima ke admin untuk closing");

  // Left: principles
  const lx = 0.6, ly = 1.5, lw = 5.5, lh = 5.5;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: lx, y: ly, w: lw, h: lh,
    fill: { color: C.abu },
    rectRadius: 0.12,
  });
  slide.addText("Cara Kerja", {
    x: lx + 0.2, y: ly + 0.15, w: lw - 0.4, h: 0.4,
    fontSize: 16, fontFace: "Arial", bold: true, color: C.kuningTua,
  });
  const principles = [
    `${ICON.brain} AI ngerti bahasa natural, kayak CS`,
    `${ICON.gear} Bot kumpulkan data kebutuhan customer`,
    `${ICON.user} Bot serah-terima data ke admin (handoff)`,
    `${ICON.fire} Admin yang handle closing (nego, kontrak, bayar)`,
    `${ICON.bulb} 1 system prompt per bot (freezer / academy)`,
    `${ICON.arrow} Payment TIDAK lewat bot — admin manual`,
  ];
  principles.forEach((p, i) => {
    slide.addText(p, {
      x: lx + 0.3, y: ly + 0.7 + i * 0.7, w: lw - 0.6, h: 0.6,
      fontSize: 12, fontFace: "Arial", color: C.hitam, valign: "top",
    });
  });

  // Right: chat example
  const rx = 6.5;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: 1.5, w: 6.3, h: 5.5,
    fill: { color: C.putih },
    rectRadius: 0.12,
    line: { color: C.kuning, width: 1.5 },
  });
  slide.addText("Contoh Percakapan (Freezer)", {
    x: rx + 0.2, y: 1.65, w: 6, h: 0.4,
    fontSize: 14, fontFace: "Arial", bold: true, color: C.kuningTua,
  });
  chatBubble(slide, rx + 0.2, 2.15, 5.9, 0.5, "halo mau rental freezer buat resto", "user");
  chatBubble(slide, rx + 0.2, 2.85, 5.9, 0.5, "Resto di mana Kak? Berapa seat?", "bot");
  chatBubble(slide, rx + 0.2, 3.55, 5.9, 0.5, "Jakarta, 40 seat. 2 unit, 6 bulan", "user");
  chatBubble(slide, rx + 0.2, 4.25, 5.9, 1.0, `${ICON.gear} save_lead()\nKak, sudah saya catat. Saya sambungkan ke tim admin kami untuk penawaran resmi 🙏`, "bot");
  chatBubble(slide, rx + 0.2, 5.45, 5.9, 1.4, `${ICON.user} Admin follow up\n→ Negosiasi harga, kontrak, atur delivery\n(bukan lewat bot)`, "admin");
}
aiPatternSlide();

// 9. RACI — visual matrix
function raciSlide() {
  const slide = pptx.addSlide();
  header(slide, "Pembagian Tugas (RACI)", "Siapa ngapain, biar jelas");

  const headers = ["Tugas", "Vickry (saya)", "Tim", "Atasan"];
  const rows = [
    ["Scaffold repo + infra", "R", "C", "I"],
    ["Core engine (Baileys + AI)", "R", "C", "I"],
    ["Bot flows (rental + training)", "R", "C", "I"],
    ["Integrasi handoff bot → admin", "R", "C", "A"],
    ["PDF (quote/kontrak/sertifikat)", "R", "C", "I"],
    ["Admin dashboard", "R", "C", "A"],
    ["Data dummy + konten prompt", "C", "R", "A"],
    ["Desain UI dashboard", "C", "C", "R"],
    ["Pendaftaran WA + approve budget", "C", "C", "R"],
    ["UAT + Deploy & monitoring", "R", "R/C", "A"],
  ];

  const startY = 1.5;
  const colW = [4.8, 2.2, 2.0, 2.0];
  const rowH = 0.42;
  // Header
  let x = 0.6;
  headers.forEach((h, i) => {
    slide.addShape(pptx.ShapeType.rect, {
      x, y: startY, w: colW[i], h: 0.5,
      fill: { color: C.kuningTua },
    });
    slide.addText(h, {
      x: x + 0.1, y: startY, w: colW[i] - 0.2, h: 0.5,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    x += colW[i];
  });
  // Rows
  rows.forEach((r, ri) => {
    const y = startY + 0.5 + ri * rowH;
    let x2 = 0.6;
    r.forEach((c, i) => {
      const fill = i === 0 ? C.abu : (ri % 2 === 0 ? C.putih : C.abu);
      slide.addShape(pptx.ShapeType.rect, {
        x: x2, y, w: colW[i], h: rowH,
        fill: { color: fill },
        line: { color: "E5E7EB", width: 0.5 },
      });
      // Color for RACI letters
      if (i > 0) {
        const raciColor = c.includes("R") && c !== "I" ? C.orange : c.includes("A") ? C.red : c.includes("C") ? C.blue : C.abuTua;
        slide.addText(c, {
          x: x2 + 0.1, y, w: colW[i] - 0.2, h: rowH,
          fontSize: 13, fontFace: "Arial", bold: true, color: raciColor, align: "center", valign: "middle",
        });
      } else {
        slide.addText(c, {
          x: x2 + 0.15, y, w: colW[i] - 0.2, h: rowH,
          fontSize: 11, fontFace: "Arial", color: C.hitam, valign: "middle",
        });
      }
      x2 += colW[i];
    });
  });

  // Legend
  const ly = 6.3;
  const items = [
    { letter: "R", desc: "Responsible", color: C.orange },
    { letter: "A", desc: "Accountable", color: C.red },
    { letter: "C", desc: "Consulted", color: C.blue },
    { letter: "I", desc: "Informed", color: C.abuTua },
  ];
  items.forEach((it, i) => {
    const lxi = 0.6 + i * 2.7;
    slide.addText(it.letter, {
      x: lxi, y: ly, w: 0.3, h: 0.3,
      fontSize: 14, fontFace: "Arial", bold: true, color: it.color,
    });
    slide.addText(it.desc, {
      x: lxi + 0.3, y: ly, w: 2.0, h: 0.3,
      fontSize: 11, fontFace: "Arial", color: C.hitam,
    });
  });
}
raciSlide();

// 10. TIMELINE — horizontal milestone bar
function timelineSlide() {
  const slide = pptx.addSlide();
  header(slide, "Timeline 6 Minggu", "Solo dev, milestone terukur per minggu");

  const weeks = [
    { code: "M1", title: "Foundation", desc: "VPS, Supabase, scaffold, 2 nomor WA", color: C.kuning },
    { code: "M2", title: "Core Engine", desc: "Baileys x2, AI DeepSeek, tool framework", color: C.orange },
    { code: "M3", title: "Freezer Bot", desc: "Flow rental + tools + quote PDF", color: C.blue },
    { code: "M4", title: "Academy Bot", desc: "Flow training + tools + cert PDF", color: C.green },
    { code: "M5", title: "Integrasi", desc: "Admin panel, GWS sync, handoff flow", color: "8B5CF6" },
    { code: "M6", title: "Deploy", desc: "UAT, fix bug, production", color: C.red },
  ];

  // Horizontal timeline bar
  const barY = 4.0;
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: barY, w: 12.2, h: 0.08,
    fill: { color: C.kuningTua },
  });

  weeks.forEach((w, i) => {
    const x = 0.6 + i * (12.2 / 6);
    const wW = 12.2 / 6;
    // Circle on bar
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + wW / 2 - 0.25, y: barY - 0.22, w: 0.5, h: 0.5,
      fill: { color: w.color },
      line: { color: C.putih, width: 3 },
    });
    slide.addText(w.code, {
      x: x + wW / 2 - 0.25, y: barY - 0.22, w: 0.5, h: 0.5,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    // Card above
    const cardY = 1.7 + (i % 2) * 0.05;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.1, y: cardY, w: wW - 0.2, h: 1.7,
      fill: { color: C.putih },
      rectRadius: 0.08,
      line: { color: w.color, width: 2 },
    });
    // Top color bar
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 0.1, y: cardY, w: wW - 0.2, h: 0.35,
      fill: { color: w.color },
    });
    slide.addText(w.code, {
      x: x + 0.1, y: cardY, w: wW - 0.2, h: 0.35,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    slide.addText(w.title, {
      x: x + 0.15, y: cardY + 0.45, w: wW - 0.3, h: 0.4,
      fontSize: 13, fontFace: "Arial", bold: true, color: w.color, align: "center",
    });
    slide.addText(w.desc, {
      x: x + 0.15, y: cardY + 0.9, w: wW - 0.3, h: 0.75,
      fontSize: 9, fontFace: "Arial", color: C.hitam, align: "center", valign: "top",
    });
  });

  // Bottom highlight
  slide.addText("M1-M4: bangun bot  |  M5: integrasi  |  M6: production", {
    x: 0.6, y: 5.5, w: 12.2, h: 0.4,
    fontSize: 13, fontFace: "Arial", italic: true, color: C.abuTua, align: "center",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 3.5, y: 6.1, w: 6.3, h: 0.6,
    fill: { color: C.kuningMuda },
    rectRadius: 0.08,
    line: { color: C.kuning, width: 1.5 },
  });
  slide.addText(`${ICON.clock} Total: 6 minggu solo dev = 1 bot jadi`, {
    x: 3.5, y: 6.1, w: 6.3, h: 0.6,
    fontSize: 14, fontFace: "Arial", bold: true, color: C.kuningTua, align: "center", valign: "middle",
  });
}
timelineSlide();

// 11. BUDGETING — Stat cards
function budgetSlide() {
  const slide = pptx.addSlide();
  header(slide, `Budgeting MVP ${ICON.money}`, "Rp 305-765rb/bulan — midpoint Rp 500rb");

  // Top: 4 stat cards
  statCard(slide, 0.5, 1.6, 3.05, 1.4, ICON.globe, "Rp 145-245rb", "VPS KVM 2 (2C/8G/100GB)", C.orange);
  statCard(slide, 3.7, 1.6, 3.05, 1.4, ICON.box, "GRATIS", "Supabase free tier 500MB", C.green);
  statCard(slide, 6.9, 1.6, 3.05, 1.4, ICON.brain, "Rp 160rb flat", "DeepSeek V4 Pro via OpenCode Go", C.blue);
  statCard(slide, 10.1, 1.6, 2.75, 1.4, ICON.phone, "GRATIS", "2 nomor WA (Baileys MVP)", C.green);

  // Total
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 3.2, w: 12.3, h: 1.0,
    fill: { color: C.kuning },
    rectRadius: 0.12,
  });
  slide.addText(`TOTAL MVP  ${ICON.dot}  Rp 305 - 765rb / bulan`, {
    x: 0.5, y: 3.2, w: 8.5, h: 1.0,
    fontSize: 22, fontFace: "Arial", bold: true, color: C.putih, align: "left", valign: "middle", paraSpaceBefore: 0, indentLevel: 0,
  });
  slide.addText("Midpoint ~Rp 500rb/bln", {
    x: 9.0, y: 3.2, w: 3.8, h: 1.0,
    fontSize: 14, fontFace: "Arial", color: C.kuningMuda, align: "right", valign: "middle", italic: true,
  });

  // Why KVM 2 + Supabase
  const blocks = [
    {
      icon: ICON.globe, title: "Kenapa KVM 2?",
      points: [
        "2 vCPU cukup 4 process (bot + bridge)",
        "8GB RAM headroom 5x untuk PDF gen",
        "Promo 2-year $8.99/bln (~$145rb)",
        "Region SG/ID latency ~30-50ms",
      ],
      color: C.orange,
    },
    {
      icon: ICON.box, title: "Kenapa Supabase?",
      points: [
        "Gratis sampe 500MB (M1-M6 cukup)",
        "Dashboard built-in untuk Bu Santi",
        "Backup otomatis 7 hari",
        "Migrasi self-host gampang nanti",
      ],
      color: C.green,
    },
  ];
  blocks.forEach((b, i) => {
    const x = 0.5 + i * 6.3;
    const w = 6.0;
    const y = 4.4;
    const h = 2.5;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h,
      fill: { color: C.putih },
      rectRadius: 0.1,
      line: { color: b.color, width: 1.5 },
    });
    slide.addShape(pptx.ShapeType.rect, { x, y, w, h: 0.5, fill: { color: b.color } });
    slide.addText(b.icon, {
      x: x + 0.15, y, w: 0.5, h: 0.5,
      fontSize: 18, fontFace: "Arial", align: "center", valign: "middle",
    });
    slide.addText(b.title, {
      x: x + 0.7, y, w: w - 0.8, h: 0.5,
      fontSize: 14, fontFace: "Arial", bold: true, color: C.putih, valign: "middle",
    });
    b.points.forEach((p, j) => {
      slide.addText(`${ICON.rightSmall} ${p}`, {
        x: x + 0.25, y: y + 0.65 + j * 0.4, w: w - 0.4, h: 0.35,
        fontSize: 11, fontFace: "Arial", color: C.hitam,
      });
    });
  });
}
budgetSlide();

// 12. CLOSING OLEH ADMIN — bot jembatan, admin yang closing
function closingAdminSlide() {
  const slide = pptx.addSlide();
  header(slide, `Closing oleh Admin ${ICON.user}`, "Bot kumpulkan data → serah-terima ke admin untuk negosiasi & pembayaran");

  // Left card: apa yang bot handle
  const lx = 0.5, ly = 1.55, lw = 6.0, lh = 5.3;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: lx, y: ly, w: lw, h: lh,
    fill: { color: C.kuningMuda },
    rectRadius: 0.12,
    line: { color: C.kuning, width: 2 },
  });
  slide.addShape(pptx.ShapeType.rect, { x: lx, y: ly, w: lw, h: 0.6, fill: { color: C.kuning } });
  slide.addText(`${ICON.bot}  YANG DIHANDLE BOT`, {
    x: lx + 0.2, y: ly, w: lw - 0.4, h: 0.6,
    fontSize: 14, fontFace: "Arial", bold: true, color: C.putih, valign: "middle", charSpacing: 2,
  });
  const botTasks = [
    `${ICON.check} Salam & identifikasi kebutuhan`,
    `${ICON.check} Kirim katalog produk / course`,
    `${ICON.check} Rekomendasi tipe & range harga`,
    `${ICON.check} Kumpulkan data kebutuhan (PIC, lokasi, unit)`,
    `${ICON.check} Serah-terima data ke admin (handoff)`,
    `${ICON.check} Kirim reminder & update status`,
  ];
  botTasks.forEach((t, i) => {
    slide.addText(t, {
      x: lx + 0.3, y: ly + 0.8 + i * 0.65, w: lw - 0.6, h: 0.55,
      fontSize: 13, fontFace: "Arial", color: C.hitam, valign: "middle",
    });
  });

  // Right card: apa yang admin handle
  const rx = 6.83, ry = 1.55, rw = 6.0, rh = 5.3;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rx, y: ry, w: rw, h: rh,
    fill: { color: "FEF2F2" },
    rectRadius: 0.12,
    line: { color: C.red, width: 2 },
  });
  slide.addShape(pptx.ShapeType.rect, { x: rx, y: ry, w: rw, h: 0.6, fill: { color: C.red } });
  slide.addText(`${ICON.user}  YANG DIHANDLE ADMIN ASLI`, {
    x: rx + 0.2, y: ry, w: rw - 0.4, h: 0.6,
    fontSize: 14, fontFace: "Arial", bold: true, color: C.putih, valign: "middle", charSpacing: 2,
  });
  const adminTasks = [
    `${ICON.cross} Negosiasi harga final`,
    `${ICON.cross} Kirim & tanda tangan kontrak`,
    `${ICON.cross} Atur metode pembayaran (QRIS / transfer / VA)`,
    `${ICON.cross} Verifikasi bukti bayar customer`,
    `${ICON.cross} Konfirmasi slot training / jadwal delivery`,
    `${ICON.cross} Terbitkan sertifikat (Academy)`,
  ];
  adminTasks.forEach((t, i) => {
    slide.addText(t, {
      x: rx + 0.3, y: ry + 0.8 + i * 0.65, w: rw - 0.6, h: 0.55,
      fontSize: 13, fontFace: "Arial", color: C.hitam, valign: "middle",
    });
  });
}
closingAdminSlide();

// 13. SECTION 02
sectionSlide(2, "Desain", "Mengikuti jalannya flow, Bu Santi present duluan");

// 14. DESAIN — workflow + cards
function designSlide() {
  const slide = pptx.addSlide();
  header(slide, "Pendekatan Desain", "Flow dulu, desain mengikuti");

  // Top: process flow
  const steps = ["Flow chat", "Desain mock", "Feedback", "Final"];
  flowDiagram(slide, steps, C.kuning, 0.7, 1.7, 2.7, 0.7, 0.5);

  // Below: cards
  const cards = [
    { icon: ICON.gear, title: "Bot = Chat", desc: "Tidak perlu canvas UI kompleks, customer ngobrol natural" },
    { icon: ICON.doc, title: "Admin Dashboard", desc: "Web app (Next.js/Flask), Bu Santi pegang desain" },
    { icon: ICON.bulb, title: "Branding", desc: "Foto profil, nama bot (Bu Santi akses 2 nomor WA)" },
    { icon: ICON.wrench, title: "PDF Template", desc: "Quote, kontrak, sertifikat (ReportLab/docx)" },
  ];
  cards.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 6.3;
    const y = 3.5 + row * 1.7;
    const w = 6.0;
    const h = 1.5;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h,
      fill: { color: C.kuningMuda },
      rectRadius: 0.1,
      line: { color: C.kuning, width: 1.5 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.3, y: y + 0.35, w: 0.8, h: 0.8,
      fill: { color: C.kuning },
    });
    slide.addText(c.icon, {
      x: x + 0.3, y: y + 0.35, w: 0.8, h: 0.8,
      fontSize: 24, fontFace: "Arial", align: "center", valign: "middle",
    });
    slide.addText(c.title, {
      x: x + 1.3, y: y + 0.3, w: w - 1.4, h: 0.4,
      fontSize: 14, fontFace: "Arial", bold: true, color: C.kuningTua,
    });
    slide.addText(c.desc, {
      x: x + 1.3, y: y + 0.75, w: w - 1.4, h: 0.65,
      fontSize: 11, fontFace: "Arial", color: C.hitam, valign: "top",
    });
  });

  // Bottom: timeline
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 6.85, w: 12.3, h: 0.18,
    fill: { color: C.orange },
  });
  slide.addText("Senin present → M2 final → M5 implement", {
    x: 0.5, y: 6.6, w: 12.3, h: 0.25,
    fontSize: 11, fontFace: "Arial", bold: true, color: C.orange, align: "center",
  });
}
designSlide();

// 15. SECTION 03
sectionSlide(3, "Digital Marketing", "Arah funnel + timing yang realistis");

// 16. FUNNEL — visual inverted pyramid
function funnelSlide() {
  const slide = pptx.addSlide();
  header(slide, `Funnel & Platform ${ICON.target}`, "Dari awareness sampai advocacy");

  // Inverted pyramid (5 layers)
  const layers = [
    { label: "AWARENESS", desc: "Tips freezer, training value", color: C.kuning, w: 11.0, icon: ICON.bulb },
    { label: "CONSIDERATION", desc: "Testimoni, case study, FAQ", color: C.orange, w: 9.5, icon: ICON.doc },
    { label: "CONVERSION", desc: "WhatsApp click-to-chat, promo", color: "8B5CF6", w: 8.0, icon: ICON.phone },
    { label: "RETENTION", desc: "After-sales, renewal reminder", color: C.blue, w: 6.5, icon: ICON.users },
    { label: "ADVOCACY", desc: "Referral program, rating", color: C.green, w: 5.0, icon: ICON.trophy },
  ];
  const baseY = 1.6;
  const layerH = 0.5;
  layers.forEach((l, i) => {
    const y = baseY + i * (layerH + 0.1);
    const x = (13.33 - l.w) / 2;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: l.w, h: layerH,
      fill: { color: l.color },
      rectRadius: 0.05,
    });
    slide.addText(l.icon, {
      x: x + 0.1, y, w: 0.4, h: layerH,
      fontSize: 16, fontFace: "Arial", align: "center", valign: "middle",
    });
    slide.addText(l.label, {
      x: x + 0.5, y, w: l.w - 0.6, h: layerH,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.putih, valign: "middle",
    });
    slide.addText(l.desc, {
      x: x + l.w * 0.45, y, w: l.w * 0.5, h: layerH,
      fontSize: 10, fontFace: "Arial", color: C.kuningMuda, valign: "middle", align: "right", italic: true,
    });
  });

  // Platform row
  const py = 5.3;
  slide.addText("Platform:", {
    x: 0.5, y: py, w: 1.5, h: 0.3,
    fontSize: 12, fontFace: "Arial", bold: true, color: C.kuningTua,
  });
  const platforms = ["IG/TikTok", "Google Business", "FB/IG Ads", "WA Status", "LinkedIn"];
  platforms.forEach((p, i) => {
    const px = 1.8 + i * 2.3;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px, y: py - 0.05, w: 2.1, h: 0.4,
      fill: { color: C.kuningMuda },
      rectRadius: 0.05,
      line: { color: C.kuning, width: 1 },
    });
    slide.addText(p, {
      x: px, y: py - 0.05, w: 2.1, h: 0.4,
      fontSize: 11, fontFace: "Arial", bold: true, color: C.kuningTua, align: "center", valign: "middle",
    });
  });
}
funnelSlide();

// 17. TIMING ADS — Phase cards
function timingSlide() {
  const slide = pptx.addSlide();
  header(slide, `Timing Advertising ${ICON.clock}`, "Kapan waktunya keluar duit iklan");

  const phases = [
    { code: "1", title: "Pre-Launch", period: "M1-M4", activity: "Organic content", budget: "Rp 0", color: C.abu, sub: "NO ADS" },
    { code: "2", title: "Soft Launch", period: "M5-M6", activity: "Retarget ads", budget: "Rp 300-500rb", color: C.kuning, sub: "LIGHT" },
    { code: "3", title: "Boost", period: "M7+", activity: "Full conversion", budget: "Rp 1-2jt", color: C.orange, sub: "FULL" },
    { code: "4", title: "Maintenance", period: "Ongoing", activity: "Retarget + promo", budget: "Rp 500rb-1jt", color: C.blue, sub: "STEADY" },
  ];
  phases.forEach((p, i) => {
    const x = 0.5 + i * 3.15;
    const w = 3.0;
    const h = 4.8;
    const y = 1.55;
    // Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h,
      fill: { color: C.putih },
      rectRadius: 0.12,
      line: { color: p.color, width: 2.5 },
    });
    // Big number
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + w / 2 - 0.6, y: y + 0.3, w: 1.2, h: 1.2,
      fill: { color: p.color },
    });
    slide.addText(p.code, {
      x: x + w / 2 - 0.6, y: y + 0.3, w: 1.2, h: 1.2,
      fontSize: 48, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    slide.addText(p.sub, {
      x, y: y + 1.65, w, h: 0.3,
      fontSize: 10, fontFace: "Arial", bold: true, color: p.color, align: "center", charSpacing: 4,
    });
    slide.addText(p.title, {
      x, y: y + 2.0, w, h: 0.4,
      fontSize: 18, fontFace: "Arial", bold: true, color: C.hitam, align: "center",
    });
    slide.addText(p.period, {
      x, y: y + 2.5, w, h: 0.3,
      fontSize: 12, fontFace: "Arial", color: p.color, align: "center", bold: true,
    });
    // Activity
    slide.addText("Activity", {
      x: x + 0.2, y: y + 3.0, w: w - 0.4, h: 0.25,
      fontSize: 9, fontFace: "Arial", color: C.abuTua, align: "center", charSpacing: 2,
    });
    slide.addText(p.activity, {
      x: x + 0.2, y: y + 3.25, w: w - 0.4, h: 0.3,
      fontSize: 12, fontFace: "Arial", bold: true, color: C.hitam, align: "center",
    });
    // Budget
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.2, y: y + 3.85, w: w - 0.4, h: 0.03, fill: { color: p.color } });
    slide.addText("BUDGET", {
      x: x + 0.2, y: y + 3.95, w: w - 0.4, h: 0.25,
      fontSize: 9, fontFace: "Arial", color: C.abuTua, align: "center", charSpacing: 2,
    });
    slide.addText(p.budget, {
      x: x + 0.2, y: y + 4.2, w: w - 0.4, h: 0.4,
      fontSize: 16, fontFace: "Arial", bold: true, color: p.color, align: "center",
    });
  });

  // Bottom callout
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 6.6, w: 12.3, h: 0.5,
    fill: { color: C.kuningMuda },
    rectRadius: 0.08,
    line: { color: C.kuning, width: 1.5 },
  });
  slide.addText(`${ICON.bulb} Fokus M1-M4: bangun bot dulu, biarin marketing organik`, {
    x: 0.5, y: 6.6, w: 12.3, h: 0.5,
    fontSize: 14, fontFace: "Arial", bold: true, color: C.kuningTua, align: "center", valign: "middle",
  });
}
timingSlide();

// 18. SECTION 04
sectionSlide(4, "Decision Points", "5 pertanyaan yang perlu dijawab atasan");

// 19. DECISION POINTS — Question cards
function decisionSlide() {
  const slide = pptx.addSlide();
  header(slide, `Butuh Jawaban Senin ${ICON.target}`, "5 keputusan untuk lanjut ke M1");

  const qs = [
    { num: "1", q: "VPS: pakai existing Tencent (gratis) atau KVM 2 baru (Rp 145-245rb)?", context: "VPS" },
    { num: "2", q: "Nomor WA Business: pakai nomor existing atau beli baru?", context: "Nomor" },
    { num: "3", q: "Closing deal: admin WA saja dulu (manual), atau sudah perlu payment gateway?", context: "Closing" },
    { num: "4", q: "Budget Rp 305-765rb/bulan approved?", context: "Budget" },
    { num: "5", q: "Timeline 6 minggu solo dev approve?", context: "Timeline" },
  ];
  qs.forEach((q, i) => {
    const y = 1.55 + i * 1.05;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.5, y, w: 12.3, h: 0.9,
      fill: { color: C.putih },
      rectRadius: 0.1,
      line: { color: C.kuning, width: 1.5 },
    });
    // Number badge
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 0.7, y: y + 0.15, w: 0.6, h: 0.6,
      fill: { color: C.orange },
    });
    slide.addText(q.num, {
      x: 0.7, y: y + 0.15, w: 0.6, h: 0.6,
      fontSize: 22, fontFace: "Arial", bold: true, color: C.putih, align: "center", valign: "middle",
    });
    // Context label
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.5, y: y + 0.1, w: 1.5, h: 0.3,
      fill: { color: C.kuningMuda },
      rectRadius: 0.04,
    });
    slide.addText(q.context, {
      x: 1.5, y: y + 0.1, w: 1.5, h: 0.3,
      fontSize: 10, fontFace: "Arial", bold: true, color: C.kuningTua, align: "center", valign: "middle",
    });
    // Question
    slide.addText(q.q, {
      x: 3.2, y: y + 0.1, w: 9.4, h: 0.7,
      fontSize: 14, fontFace: "Arial", color: C.hitam, valign: "middle",
    });
  });
}
decisionSlide();

// 20. CLOSING — Thank you
coverSlide(
  "Terima Kasih",
  "Q&A — Senin, 6 Juli 2026",
  "PENUTUP"
);

// ===== WRITE =====
const out = path.join(__dirname, "..", "presentation", "PRESENTASI-SENIN.pptx");
pptx.writeFile({ fileName: out }).then((f) => {
  console.log("Generated:", f);
}).catch((err) => {
  console.error("FAIL:", err);
  process.exit(1);
});