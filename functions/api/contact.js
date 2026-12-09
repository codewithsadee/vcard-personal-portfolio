// POST /api/contact : reçoit le formulaire du portfolio.
// 1. Refait les vérifications côté serveur (impossible à contourner depuis le navigateur)
// 2. Envoie le message à contact@devwithshanny.com avec Brevo (répondre = écrire au visiteur)
// 3. Envoie un accusé de réception au visiteur avec Brevo
// Sans clé Brevo, ou si Brevo échoue, le navigateur envoie directement à Formspree
// (Formspree classe en spam les messages transmis par un serveur).
//
// Variables à définir dans Cloudflare Pages (Settings > Variables and Secrets) :
//   BREVO_API_KEY  (secret)  clé API Brevo
//   SENDER_EMAIL   (texte)   expéditeur vérifié dans Brevo, par défaut contact@devwithshanny.com

import { check as checkDomain } from "./mx.js";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PLACEHOLDER = /^(test|tests|testing|tester|teste|essai|essais|demo|fake|faux|sample|example|exemple|asdf|qwerty|azerty|abc|abcd|aaa+|xxx+|zzz+|foo|bar|foobar|toto|tata|titi|null|none|nobody|anonymous|anonyme|user|email|mail|noreply|no-reply|name|nom|hello|hi|salut|bonjour)\d*$/i;
const BLOCKED_DOMAINS = new Set(["example.com", "example.org", "example.net", "exemple.com", "exemple.fr", "test.com", "test.fr", "test.org", "domain.com", "domaine.com",
  "mailinator.com", "yopmail.com", "yopmail.fr", "yopmail.net", "guerrillamail.com", "guerrillamail.info", "sharklasers.com", "10minutemail.com", "temp-mail.org",
  "tempmail.com", "tempmail.net", "trashmail.com", "getnada.com", "maildrop.cc", "dispostable.com", "fakeinbox.com", "throwawaymail.com", "mohmal.com",
  "emailondeck.com", "mailnesia.com", "mintemail.com", "tempr.email", "discard.email", "mailpoof.com", "moakt.com", "emailfake.com", "burnermail.io",
  "inboxkitten.com", "mytemp.email", "tempinbox.com", "spamgourmet.com"]);

const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const isGibberish = (s) => { const l = strip(s).replace(/[^a-zA-Z]/g, ""); return l.length > 4 && /^[^aeiouy]+$/i.test(l); };
const allPlaceholder = (s) => {
  const w = strip(s).toLowerCase().split(/[^a-z0-9-]+/).filter(Boolean);
  return w.length > 0 && w.every((x) => PLACEHOLDER.test(x) || /^(.)\1*$/.test(x));
};

async function validate({ fullname, email, message }) {
  if (!fullname || strip(fullname).replace(/[^a-zA-Z]/g, "").length < 2 || isGibberish(fullname) || allPlaceholder(fullname) || fullname.length > 120)
    return { field: "fullname", error: "form_hint_name" };
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return { field: "email", error: "form_hint_email" };
  const [local, domain] = email.toLowerCase().split("@");
  if (BLOCKED_DOMAINS.has(domain) || /\.(test|example|invalid|localhost)$/.test(domain) || allPlaceholder(local.replace(/[._+]/g, " ")) || isGibberish(local))
    return { field: "email", error: "form_hint_email_test" };
  if ((domain === "gmail.com" || domain === "googlemail.com") && local.split("+")[0].replace(/\./g, "").length < 6)
    return { field: "email", error: "form_hint_gmail" };
  if (!message || message.length < 15 || message.split(/\s+/).length < 3 || allPlaceholder(message) || isGibberish(message) || message.length > 5000)
    return { field: "message", error: "form_hint_message" };
  let state = "unknown";
  try { state = await checkDomain(domain); } catch (_) { /* DNS indisponible : on laisse passer */ }
  if (state === "bad") return { field: "email", error: "form_hint_domain" };
  return null;
}

// Accusé de réception : écrit comme un vrai e-mail, sans gabarit ni mise en page
const CAL = "https://cal.com/shanny-rahajarasony-dcefkg/15min";
const ACK = {
  fr: {
    subject: "Bien reçu, je reviens vers vous",
    lines: (name) => [
      `Bonjour${name ? " " + name : ""},`,
      "Merci pour votre message, je l'ai bien reçu.",
      "Je le lis et je vous réponds personnellement d'ici 24 heures, à cette adresse. Si vous préférez en parler de vive voix, vous pouvez réserver un court appel en visio :",
      CAL,
      "À très vite,\nShanny"
    ],
    signature: "Shanny Rahajarasony\nIngénieur Full-Stack & IA, Fianarantsoa\ndevwithshanny.com",
    note: "Si vous n'avez rien envoyé depuis devwithshanny.com, ignorez simplement cet e-mail."
  },
  en: {
    subject: "Got your message, I'll be in touch",
    lines: (name) => [
      `Hi${name ? " " + name : ""},`,
      "Thanks for your message, it came through fine.",
      "I'll read it and reply personally within 24 hours, to this address. If you'd rather talk it through, you can book a short video call:",
      CAL,
      "Talk soon,\nShanny"
    ],
    signature: "Shanny Rahajarasony\nFull-Stack & AI Engineer, Madagascar\ndevwithshanny.com",
    note: "If you didn't send anything from devwithshanny.com, just ignore this email."
  }
};

// Nom tel que saisi, raccourci et nettoyé
const cleanName = (s) => String(s || "").replace(/[\r\n<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);

function ackText(lang, name) {
  const a = ACK[lang];
  return [...a.lines(name), "--\n" + a.signature, a.note].join("\n\n");
}

function ackHtml(lang, name) {
  const a = ACK[lang];
  const p = (t, extra = "") => `<p style="margin:0 0 14px${extra}">${esc(t).replace(/\n/g, "<br>")}</p>`;
  const body = a.lines(name).map((t) => t === CAL
    ? `<p style="margin:0 0 14px"><a href="${CAL}">${CAL.replace("https://", "")}</a></p>`
    : p(t)).join("");
  const sig = `<p style="margin:22px 0 14px;color:#5f6368;font-size:13px">${esc(a.signature).replace(/\n/g, "<br>").replace("devwithshanny.com", '<a href="https://devwithshanny.com" style="color:#5f6368">devwithshanny.com</a>')}</p>`;
  const note = p(a.note, ";color:#9aa0a6;font-size:12px");
  return `<!doctype html><html><body style="margin:0;padding:0"><div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#222">${body}${sig}${note}</div></body></html>`;
}

async function sendAck(env, to, lang, fullname) {
  if (!env.BREVO_API_KEY) return "skipped";
  const a = ACK[lang];
  const name = cleanName(fullname);
  const sender = env.SENDER_EMAIL || "contact@devwithshanny.com";
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "Shanny Rahajarasony", email: sender },
      to: [{ email: to }],
      replyTo: { email: sender, name: "Shanny Rahajarasony" },
      subject: a.subject,
      textContent: ackText(lang, name),
      htmlContent: ackHtml(lang, name),
      tags: ["accuse-portfolio"]
    })
  });
  if (!res.ok) console.log("Brevo a refusé l'accusé :", res.status, (await res.text()).slice(0, 300));
  return res.ok ? "sent" : `error ${res.status}`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function notifyOwner(env, f) {
  const owner = env.SENDER_EMAIL || "contact@devwithshanny.com";
  const text = `Nouveau message depuis le formulaire de devwithshanny.com\n\nNom : ${f.fullname}\nEmail : ${f.email}\nLangue du site : ${f.lang}\n\n${f.message}\n\nRépondre à cet e-mail écrit directement à ${f.email}. Un accusé de réception lui a été envoyé.`;
  const html = `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.55;color:#1A2438;max-width:600px">
<p style="margin:0 0 14px;color:#6B768C">Nouveau message depuis le formulaire de devwithshanny.com</p>
<table style="border-collapse:collapse;margin-bottom:16px">
<tr><td style="padding:4px 16px 4px 0;color:#6B768C">Nom</td><td style="padding:4px 0"><strong>${esc(f.fullname)}</strong></td></tr>
<tr><td style="padding:4px 16px 4px 0;color:#6B768C">Email</td><td style="padding:4px 0"><a href="mailto:${esc(f.email)}">${esc(f.email)}</a></td></tr>
<tr><td style="padding:4px 16px 4px 0;color:#6B768C">Langue</td><td style="padding:4px 0">${f.lang === "en" ? "anglais" : "français"}</td></tr>
</table>
<div style="white-space:pre-wrap;background:#F4F5F8;border-left:4px solid #F4B942;padding:14px 16px;border-radius:6px">${esc(f.message)}</div>
<p style="margin:16px 0 0;color:#6B768C;font-size:13px">Répondre à cet e-mail écrit directement à ${esc(f.email)}. Un accusé de réception lui a été envoyé.</p></div>`;
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "Portfolio devwithshanny.com", email: owner },
      to: [{ email: owner, name: "Shanny Rahajarasony" }],
      replyTo: { email: f.email, name: f.fullname.slice(0, 70) },
      subject: `Nouveau message de ${f.fullname.slice(0, 60)} (devwithshanny.com)`,
      textContent: text,
      htmlContent: html,
      tags: ["message-portfolio"]
    })
  });
  if (!res.ok) console.log("Brevo a refusé le message :", res.status, (await res.text()).slice(0, 300));
  return res.ok;
}

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

export async function onRequestPost({ request, env, waitUntil }) {
  let data;
  try { data = await request.json(); } catch (_) { return json({ ok: false, error: "bad_request" }, 400); }
  const f = {
    fullname: String(data.fullname || "").trim(),
    email: String(data.email || "").trim(),
    message: String(data.message || "").trim(),
    lang: data.lang === "en" ? "en" : "fr"
  };
  // Piège à robots : on répond « envoyé » sans rien transmettre
  if (data._gotcha) return json({ ok: true });

  const invalid = await validate(f);
  if (invalid) return json({ ok: false, ...invalid }, 422);

  // Sans Brevo, ou si Brevo refuse : le navigateur enverra directement à Formspree
  if (!env.BREVO_API_KEY) return json({ ok: false, fallback: true }, 503);
  let delivered = false;
  try { delivered = await notifyOwner(env, f); } catch (_) { delivered = false; }
  if (!delivered) return json({ ok: false, fallback: true }, 503);

  // L'accusé de réception part après la réponse, sans faire attendre le visiteur
  waitUntil(sendAck(env, f.email, f.lang, f.fullname).catch(() => "error"));
  return json({ ok: true });
}
