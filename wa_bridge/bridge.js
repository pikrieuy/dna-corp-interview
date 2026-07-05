// DNA WA Bridge — Baileys socket + HTTP API for Python bots.
// Pattern reference: c:\belajar luar kampus\bot_wa\wa_bridge.js (Life Tracker v1.6.1)
//
// 1 instance per bot (freezer / academy). Auth persisted under wa_sessions/<bot>_auth/.
// Exposes HTTP endpoints consumed by core/wa_client.py:
//   POST /send/text     { to, text }
//   POST /send/document { to, file, caption }
//   POST /webhook/ingest { from, message }  → forwarded to Python bot webhook
//
// Start: BOT_TYPE=freezer PORT=9001 node bridge.js
//        BOT_TYPE=academy PORT=9002 node bridge.js

import express from "express";
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import qrcode from "qrcode-terminal";
import pino from "pino";

const BOT_TYPE = process.env.BOT_TYPE;
const PORT = parseInt(process.env.BRIDGE_PORT || (BOT_TYPE === "academy" ? "9002" : "9001"), 10);
const BOT_WEBHOOK_URL =
  process.env.BOT_WEBHOOK_URL ||
  (BOT_TYPE === "academy" ? "http://localhost:8002/webhook" : "http://localhost:8001/webhook");

if (!BOT_TYPE || !["freezer", "academy"].includes(BOT_TYPE)) {
  console.error("BOT_TYPE must be 'freezer' or 'academy'");
  process.exit(1);
}

const AUTH_DIR = `wa_sessions/${BOT_TYPE}_auth`;
const log = pino({ level: "info" });
const app = express();
app.use(express.json({ limit: "5mb" }));

let sock = null;

async function startSock() {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
  sock = makeWASocket({
    auth: state,
    logger: log,
    printQRInTerminal: false,
    browser: ["DNA-" + BOT_TYPE, "Chrome", "1.0.0"],
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", (update) => {
    const { connection, qr, lastDisconnect } = update;
    if (qr) {
      console.log(`[${BOT_TYPE}] Scan QR:`);
      qrcode.generate(qr, { small: true });
    }
    if (connection === "close") {
      const shouldReconnect =
        lastDisconnect?.error instanceof Boom
          ? lastDisconnect.error.output.statusCode !== DisconnectReason.loggedOut
          : true;
      if (shouldReconnect) startSock();
      else console.log(`[${BOT_TYPE}] Logged out — delete ${AUTH_DIR} to re-auth.`);
    } else if (connection === "open") {
      console.log(`[${BOT_TYPE}] WA connected`);
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    for (const m of messages) {
      if (!m.message || m.key.fromMe) continue;
      const from = m.key.remoteJid;
      const text =
        m.message.conversation ||
        m.message.extendedTextMessage?.text ||
        "";
      if (!text.trim()) continue;
      try {
        await fetch(BOT_WEBHOOK_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ from, message: text }),
        });
      } catch (err) {
        log.error({ err }, "forward to bot webhook failed");
      }
    }
  });
}

app.get("/health", (_req, res) => res.json({ status: "ok", bot: BOT_TYPE }));

app.post("/send/text", async (req, res) => {
  const { to, text } = req.body || {};
  if (!to || !text) return res.status(400).json({ error: "to + text required" });
  const jid = to.replace(/\D/g, "") + "@s.whatsapp.net";
  const sent = await sock.sendMessage(jid, { text });
  res.json({ status: "sent", key: sent?.key?.id });
});

app.post("/send/document", async (req, res) => {
  const { to, file, caption } = req.body || {};
  if (!to || !file) return res.status(400).json({ error: "to + file required" });
  const jid = to.replace(/\D/g, "") + "@s.whatsapp.net";
  const sent = await sock.sendMessage(jid, {
    document: { url: file },
    fileName: file.split("/").pop(),
    caption: caption || "",
  });
  res.json({ status: "sent", key: sent?.key?.id });
});

app.listen(PORT, () => {
  console.log(`[${BOT_TYPE}] bridge HTTP on :${PORT} → ${BOT_WEBHOOK_URL}`);
  startSock().catch((err) => {
    console.error("startSock failed", err);
    process.exit(1);
  });
});