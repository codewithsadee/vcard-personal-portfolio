// POST /api/brevo-webhook?key=… : appelé par Brevo quand un e-mail n'a pas pu être livré.
// Si l'accusé de réception d'un visiteur revient en erreur (adresse inexistante),
// une alerte est envoyée à contact@devwithshanny.com.
//
// Variables à définir dans Cloudflare Pages :
//   BREVO_API_KEY      (secret)  clé API Brevo
//   BREVO_WEBHOOK_KEY  (secret)  mot de passe libre, repris dans l'adresse du webhook côté Brevo
//   SENDER_EMAIL       (texte)   optionnel, par défaut contact@devwithshanny.com

const BAD_EVENTS = new Set(["hard_bounce", "hardBounce", "invalid_email", "invalid", "blocked"]);

function sameKey(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function onRequestPost({ request, env }) {
  const key = new URL(request.url).searchParams.get("key") || "";
  if (!env.BREVO_WEBHOOK_KEY || !sameKey(key, env.BREVO_WEBHOOK_KEY)) return new Response("forbidden", { status: 403 });

  let events;
  try { events = await request.json(); } catch (_) { return new Response("bad request", { status: 400 }); }
  if (!Array.isArray(events)) events = [events];

  const sender = env.SENDER_EMAIL || "contact@devwithshanny.com";
  for (const e of events) {
    const tags = [].concat(e.tags || [], e.tag || []);
    if (!BAD_EVENTS.has(e.event) || !tags.includes("accuse-portfolio") || !e.email || !env.BREVO_API_KEY) continue;
    const reason = e.reason ? `Raison donnée par le serveur : ${e.reason}` : "";
    await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Portfolio devwithshanny.com", email: sender },
        to: [{ email: sender }],
        subject: `Adresse inexistante : ${e.email}`,
        textContent: `L'accusé de réception envoyé à ${e.email} n'a pas pu être livré : cette adresse n'existe pas.\n\nLe message reçu avec cette adresse depuis ton portfolio est probablement faux. Inutile d'y répondre.\n\n${reason}`,
        htmlContent: `<p>L'accusé de réception envoyé à <strong>${esc(e.email)}</strong> n'a pas pu être livré : cette adresse n'existe pas.</p><p>Le message reçu avec cette adresse depuis ton portfolio est probablement faux. Inutile d'y répondre.</p>${reason ? `<p style="color:#6B768C">${esc(reason)}</p>` : ""}`,
        tags: ["alerte-portfolio"]
      })
    }).catch(() => {});
  }
  return new Response("ok");
}
