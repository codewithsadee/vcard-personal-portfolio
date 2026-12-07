// GET /projets/<id> : adresse propre d'une page projet.
// Sert project-details.html tel quel (l'adresse reste /projets/<id>) et ajoute
// <base href="/"> pour que les fichiers du site se chargent depuis la racine.

const PROJECTS = new Set(["ketsanova", "e-collecte", "bg-remover", "autoplan", "gke-mern",
  "hotel-bpm", "churn", "multi-agent", "irrigation", "gestion-produits"]);

export async function onRequestGet({ request, env, params }) {
  const id = String(params.id || "").toLowerCase();
  const url = new URL(request.url);

  if (!PROJECTS.has(id)) {
    const nf = await env.ASSETS.fetch(new URL("/404", url));
    return new Response(nf.body, { status: 404, headers: nf.headers });
  }
  // /projets/Ketsanova ou /projets/ketsanova/ → forme canonique
  if (params.id !== id || url.pathname.endsWith("/")) {
    return Response.redirect(`${url.origin}/projets/${id}${url.search}`, 301);
  }

  const page = await env.ASSETS.fetch(new URL("/project-details", url));
  return new HTMLRewriter()
    .on("head", { element(el) { el.prepend('<base href="/">', { html: true }); } })
    .transform(new Response(page.body, { status: 200, headers: page.headers }));
}
