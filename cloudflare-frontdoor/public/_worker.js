const origin = "https://www.fallbackguide.com";
const publicPaths = ["/communities/austin", "/communities/nyc", "/communities/seattle", "/guides/seattle-preparedness-groups", "/", "/communities", "/privacy", "/terms"];
const privatePath = /^\/(backoffice|api|auth)(\/|$)/;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/googled334869ff7d1fc31.html") return new Response(request.method === "HEAD" ? null : "google-site-verification: googled334869ff7d1fc31.html",{headers:{"Content-Type":"text/html; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/robots.txt")
      return new Response("User-agent: *\nAllow: /\nDisallow: /backoffice\nDisallow: /api/\nSitemap: "+origin+"/sitemap.xml\n",{headers:{"Content-Type":"text/plain; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/sitemap.xml")
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+publicPaths.map(p=>"<url><loc>"+origin+p+"</loc></url>").join("")+"</urlset>",{headers:{"Content-Type":"application/xml; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/guides/seattle-preparedness-groups") {
      return new Response(request.method === "HEAD" ? null : `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>How to find a Seattle neighborhood preparedness group | FallbackGuide</title><link rel="canonical" href="${origin}/guides/seattle-preparedness-groups"><meta name="description" content="How to find a Seattle neighborhood preparedness group. Check the options and follow the practical steps in this FallbackGuide guide.">
<style>body{font:18px/1.6 system-ui;color:#203230;background:#fbfaf4;max-width:42rem;padding:5vw;margin:auto}a{color:#884316;text-underline-offset:.18em}h1{font:600 clamp(2rem,5vw,3rem)/1.1 Georgia;color:#884316}h2{line-height:1.2;font-size:1.35rem;margin-top:1.7em}li{margin:1em 0}blockquote{border-left:4px solid #884316;padding-left:1em;margin:1em 0}nav{border-bottom:2px solid #884316;padding-bottom:1em}</style><nav><a href="/">FallbackGuide</a> &nbsp; / &nbsp; Field guide</nav><main><h1>How to find a Seattle neighborhood preparedness group</h1><p>Start with <a href="https://www.seattle.gov/emergency-management/prepare/prepare-your-neighborhood">Seattle’s neighborhood preparedness page</a>. For an existing volunteer group near home, open the <a href="https://seattleemergencyhubs.org/">Seattle Emergency Hubs directory</a> and look for the NeighborLink map.</p>
<h2>Pick the right starting point</h2><p><b>Joining a group?</b> Find your nearest hub, note its name and look for an upcoming meeting or contact. Confirm the meeting location and time with the organizer before traveling.</p>
<p><b>Organizing a block?</b> Use the city’s neighborhood page for the current organizing program. Start with a conversation about how neighbors prefer to stay in touch.</p>
<h2>A first message you can use</h2><blockquote>I live in the neighborhood and would like to learn how the group works. When is the next orientation, and is there a first-time volunteer role I could try?</blockquote>
<p>Use a neighborhood name in your first message. Keep personal addresses and private contact lists out of public posts.</p>
<p><a href="/communities/seattle">Return to the Seattle directory</a></p><p><a href="/communities">Browse local training options by city</a></p></main><script defer src="/site-analytics.js"></script></html>`, {headers:{"Content-Type":"text/html; charset=utf-8"}});
    }
    const response = await env.APP.fetch(request);
    if(response.status !== 200 || !["GET","HEAD"].includes(request.method) || privatePath.test(url.pathname) || !(response.headers.get("content-type")||"").includes("text/html")) return response;
    const canonical=(origin+url.pathname).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
    const rewrite = new HTMLRewriter();
    if (url.pathname === "/communities/seattle" && request.method === "GET") {
      rewrite.on("body", {element(el) {el.append('<aside style="padding:1rem;text-align:center;background:#fbfaf4"><a style="color:#884316" href="/guides/seattle-preparedness-groups">How to find a Seattle neighborhood preparedness group</a></aside>', {html:true});}});
    }
    return rewrite.on('link[rel="canonical"]',{element(el){el.remove();}}).on("head",{element(el){el.append('<link rel="canonical" href="'+canonical+'">',{html:true});}}).transform(response);
  }
};
