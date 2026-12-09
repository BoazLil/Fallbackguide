const origin = "https://www.fallbackguide.com";
const publicPaths = ["/", "/communities", "/privacy", "/terms"];
const privatePath = /^\/(backoffice|api|auth)(\/|$)/;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/googled334869ff7d1fc31.html") return new Response(request.method === "HEAD" ? null : "google-site-verification: googled334869ff7d1fc31.html",{headers:{"Content-Type":"text/html; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/robots.txt")
      return new Response("User-agent: *\nAllow: /\nDisallow: /backoffice\nDisallow: /api/\nSitemap: "+origin+"/sitemap.xml\n",{headers:{"Content-Type":"text/plain; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/sitemap.xml")
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+publicPaths.map(p=>"<url><loc>"+origin+p+"</loc></url>").join("")+"</urlset>",{headers:{"Content-Type":"application/xml; charset=utf-8"}});
    const response = await env.APP.fetch(request);
    if(response.status !== 200 || !["GET","HEAD"].includes(request.method) || privatePath.test(url.pathname) || !(response.headers.get("content-type")||"").includes("text/html")) return response;
    const canonical=(origin+url.pathname).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
    return new HTMLRewriter().on('link[rel="canonical"]',{element(el){el.remove();}}).on("head",{element(el){el.append('<link rel="canonical" href="'+canonical+'">',{html:true});}}).transform(response);
  }
};
