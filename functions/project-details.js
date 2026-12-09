// Anciennes adresses (project-details.html?id=…) : redirection permanente
// vers /projets/<id>, pour que les liens déjà partagés continuent de marcher.

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const id = (url.searchParams.get("id") || "").toLowerCase();
  if (/^[a-z0-9-]{1,40}$/.test(id)) {
    const lang = url.searchParams.get("lang") === "en" ? "?lang=en" : "";
    return Response.redirect(`${url.origin}/projets/${id}${lang}`, 301);
  }
  return env.ASSETS.fetch(request);
}
