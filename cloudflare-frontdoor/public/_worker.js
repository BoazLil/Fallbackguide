const origin = "https://www.fallbackguide.com";
const publicPaths = ["/communities/austin", "/communities/nyc", "/communities/seattle", "/guides/seattle-preparedness-groups", "/", "/communities", "/privacy", "/terms"];
const privatePath = /^\/(backoffice|api|auth)(\/|$)/;
const application = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/googled334869ff7d1fc31.html") return new Response(request.method === "HEAD" ? null : "google-site-verification: googled334869ff7d1fc31.html",{headers:{"Content-Type":"text/html; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/robots.txt")
      return new Response("User-agent: *\nAllow: /\nDisallow: /backoffice\nDisallow: /api/\nSitemap: "+origin+"/sitemap.xml\n",{headers:{"Content-Type":"text/plain; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/sitemap.xml")
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+publicPaths.map(p=>"<url><loc>"+origin+p+"</loc></url>").join("")+"</urlset>",{headers:{"Content-Type":"application/xml; charset=utf-8"}});
    if (["GET","HEAD"].includes(request.method) && url.pathname === "/guides/seattle-preparedness-groups") {
      return new Response(request.method === "HEAD" ? null : `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>How to find a Seattle neighborhood preparedness group | FallbackGuide</title><link rel="canonical" href="${origin}/guides/seattle-preparedness-groups"><meta name="description" content="How to find a Seattle neighborhood preparedness group. Check the options and follow the practical steps in this FallbackGuide guide.">
<style>body{font:18px/1.6 system-ui;color:#203230;background:#fbfaf4;max-width:42rem;padding:5vw;margin:auto}a{color:#884316;text-underline-offset:.18em}h1{font:600 clamp(2rem,5vw,3rem)/1.1 Georgia;color:#884316}h2{line-height:1.2;font-size:1.35rem;margin-top:1.7em}li{margin:1em 0}blockquote{border-left:4px solid #884316;padding-left:1em;margin:1em 0}nav{border-bottom:2px solid #884316;padding-bottom:1em}</style><body><nav><a href="/">FallbackGuide</a> &nbsp; / &nbsp; Field guide</nav><main><h1>How to find a Seattle neighborhood preparedness group</h1><p>Start with <a href="https://www.seattle.gov/emergency-management/prepare/prepare-your-neighborhood">Seattle’s neighborhood preparedness page</a>. For an existing volunteer group near home, open the <a href="https://seattleemergencyhubs.org/">Seattle Emergency Hubs directory</a> and look for the NeighborLink map.</p>
<h2>Pick the right starting point</h2><p><b>Joining a group?</b> Find your nearest hub, note its name and look for an upcoming meeting or contact. Confirm the meeting location and time with the organizer before traveling.</p>
<p><b>Organizing a block?</b> Use the city’s neighborhood page for the current organizing program. Start with a conversation about how neighbors prefer to stay in touch.</p>
<h2>A first message you can use</h2><blockquote>I live in the neighborhood and would like to learn how the group works. When is the next orientation, and is there a first-time volunteer role I could try?</blockquote>
<p>Use a neighborhood name in your first message. Keep personal addresses and private contact lists out of public posts.</p>
<p><a href="/communities/seattle">Return to the Seattle directory</a></p><p><a href="/communities">Browse local training options by city</a></p></main><script defer src="/site-analytics.js"></script></body></html>`, {headers:{"Content-Type":"text/html; charset=utf-8"}});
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

// Only aggregate counts are stored. Site is a fixed host configured by the deployment.
const viewPath = '/_site/view';

function eligible(request, site) {
  const url = new URL(request.url);
  const h = request.headers;
  const ua = h.get('user-agent') || '';
  return url.origin === 'https://www.' + site &&
    !h.has('purpose') && !h.has('sec-purpose') &&
    h.get('dnt') !== '1' && h.get('sec-gpc') !== '1' &&
    !request.cf?.botManagement?.verifiedBot &&
    /Mozilla\//i.test(ua) && !/bot|spider|crawl|headless|preview|monitor|lighthouse|puppeteer|playwright|selenium|slurp|facebookexternalhit/i.test(ua);
}

function publicDocument(request, site) {
  const url = new URL(request.url);
  const h = request.headers;
  return eligible(request, site) && request.method === 'GET' &&
    h.get('sec-fetch-mode') === 'navigate' && h.get('sec-fetch-dest') === 'document' &&
    !/qa|debug|mts_20261226|test|preview/i.test([...url.searchParams].flat().join(' ')) &&
    [...url.searchParams.keys()].every(key => /^(utm_(source|medium|campaign|content|term)|gclid|fbclid|ref|lang)$/i.test(key));
}

async function countView(request, bucket, site) {
  const h = request.headers;
  const us = request.cf?.country === 'US';
  const mode = h.get('x-site-view');
  const valid = request.method === 'POST' && eligible(request, site) &&
    h.get('origin') === 'https://www.' + site && h.get('sec-fetch-site') === 'same-origin' &&
    h.get('sec-fetch-mode') === 'same-origin' && h.get('sec-fetch-dest') === 'empty' &&
    (mode === 'allow' || (us && mode === 'default')) &&
    !new URL(request.url).search && (!request.body || h.get('content-length') === '0') && bucket;
  if (valid) {
    const key = 'analytics/v1/' + site + '/' + new Date().toISOString().slice(0,10) + '.json';
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const previous = await bucket.get(key);
        const views = previous ? (await previous.json()).views : 0;
        if (!Number.isSafeInteger(views) || views < 0 || views >= 200) break;
        const onlyIf = previous ? {etagMatches: previous.etag} : {etagDoesNotMatch: '*'};
        const result = await bucket.put(key, JSON.stringify({views:views+1}), {onlyIf});
        if (result) break;
      }
    } catch { /* Analytics must not affect the page or expose storage details. */ }
  }
  return new Response(null, {status:204, headers:{'cache-control':'no-store'}});
}

const clientScript = `function visiblePage(us) {
  let sent = false;
  function count() {
    if (sent || document.visibilityState !== 'visible' || document.prerendering || window.top !== window ||
        navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
        /(?:debug|qa|test)/i.test(location.hash)) return;
    let consent;
    try {
      const stored = localStorage.getItem('site-analytics-choice-v1');
      consent = window.__mtsAnalyticsChoice || (stored === 'yes' ? 'allow' : stored ? 'decline' : null);
    } catch { return; }
    if (consent !== 'allow' && !(us && !consent)) return;
    sent = true;
    fetch('/_site/view', {method:'POST', credentials:'omit', mode:'same-origin', redirect:'error',
      referrerPolicy:'no-referrer', keepalive:true, headers:{'x-site-view':consent === 'allow' ? 'allow' : 'default'}
    }).catch(()=>{});
  }
  document.addEventListener('visibilitychange',count);
  window.addEventListener('mts-choice',count);
  count();
}`;

function viewScript(us) {
  return '<script>(' + clientScript + ')(' + (us ? 'true' : 'false') + ');</script>';
}

export default {
  async fetch(request, env) {
    const {pathname} = new URL(request.url);
    const site = new URL(origin).hostname.slice(4);
    if (pathname === viewPath) return countView(request, env.VIEWS, site);
    const response = await application.fetch(request, env);
    const allowed = pathname === '/' || pathname === '/communities' ||
      (publicPaths.includes(pathname) && /^\/(guides|communities)\//.test(pathname));
    if (!allowed || response.status !== 200 || !response.headers.get('content-type')?.includes('text/html')) return response;

    // Never cache a visitor-specific decision or share it with a different region.
    const outgoing = new Response(response.body, response);
    outgoing.headers.set('Cache-Control','private, no-store');
    if (!publicDocument(request, site)) return outgoing;
    const html = viewScript(request.cf?.country === 'US');
    return new HTMLRewriter().on('body', {element(el) {el.append(html,{html:true});}}).transform(outgoing);
  },
};
