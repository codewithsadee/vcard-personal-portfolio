// Vérifie qu'un domaine d'adresse email peut recevoir du courrier.
// GET /api/mx?domain=gmail.com  →  { "state": "ok" | "bad" | "unknown" }
// Exécuté par Cloudflare (Pages Functions) : la requête DNS part du réseau
// de Cloudflare, donc elle est rapide quelle que soit la connexion du visiteur.

export const DOMAIN_RE = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

async function ask(name, type) {
  const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
    headers: { Accept: "application/dns-json" }
  });
  if (!res.ok) throw new Error(`DNS ${res.status}`);
  return res.json();
}

export async function check(domain) {
  const mx = await ask(domain, "MX");
  if (mx.Status === 3) return "bad";                                   // le domaine n'existe pas
  if (mx.Status !== 0) return "unknown";                               // erreur DNS : on ne conclut pas
  const hosts = (mx.Answer || []).filter((a) => a.type === 15).map((a) => String(a.data).trim());
  if (hosts.length) {
    return hosts.every((h) => h.split(/\s+/).pop() === ".") ? "bad" : "ok"; // « MX nul » : courrier refusé
  }
  // Sans MX, le courrier peut être livré à l'adresse du domaine lui-même
  const a = await ask(domain, "A");
  if (a.Status !== 0) return "unknown";
  return (a.Answer || []).some((x) => x.type === 1) ? "ok" : "bad";
}

export async function onRequestGet({ request }) {
  const domain = (new URL(request.url).searchParams.get("domain") || "").trim().toLowerCase();
  let state = "unknown";
  if (!DOMAIN_RE.test(domain)) {
    state = "bad";
  } else {
    try { state = await check(domain); } catch (_) { state = "unknown"; }
  }
  return new Response(JSON.stringify({ state }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // un résultat certain est gardé une heure, une incertitude une minute
      "Cache-Control": state === "unknown" ? "public, max-age=60" : "public, max-age=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
