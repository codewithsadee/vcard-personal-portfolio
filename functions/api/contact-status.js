// GET /api/contact-status : diagnostic temporaire de la configuration de l'accusé de réception.
// N'envoie aucun e-mail et ne révèle aucune valeur secrète : seulement des oui/non et des codes.

export async function onRequestGet({ env }) {
  const out = {
    brevo_api_key: env.BREVO_API_KEY ? `présente (${env.BREVO_API_KEY.length} caractères, commence par ${env.BREVO_API_KEY.slice(0, 7)}…)` : "absente",
    brevo_webhook_key: env.BREVO_WEBHOOK_KEY ? "présente" : "absente",
    sender: env.SENDER_EMAIL || "contact@devwithshanny.com (par défaut)"
  };
  if (env.BREVO_API_KEY) {
    const h = { "api-key": env.BREVO_API_KEY, Accept: "application/json" };
    try {
      const acc = await fetch("https://api.brevo.com/v3/account", { headers: h });
      out.brevo_compte = acc.ok ? "clé acceptée" : `clé refusée (HTTP ${acc.status})`;
      if (acc.ok) {
        const s = await fetch("https://api.brevo.com/v3/senders", { headers: h });
        if (s.ok) {
          const list = (await s.json()).senders || [];
          const me = list.find((x) => x.email && x.email.toLowerCase() === (env.SENDER_EMAIL || "contact@devwithshanny.com"));
          out.expediteur = me ? (me.active ? "contact@devwithshanny.com vérifié et actif" : "contact@devwithshanny.com présent mais pas encore actif") : "contact@devwithshanny.com absent des expéditeurs Brevo";
        } else out.expediteur = `liste illisible (HTTP ${s.status})`;
      }
    } catch (e) { out.brevo_compte = "Brevo injoignable"; }
  }
  return new Response(JSON.stringify(out, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
