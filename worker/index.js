// The script of the gladys-website Worker. It only runs for the paths listed
// in `assets.run_worker_first` of wrangler.jsonc: every other request is
// answered by the static assets directly, without invoking it.
//
// Today it serves one page: the EDF Tempo page, in English and French. The
// build cannot know the colour of the day, so the HTML it writes says "live"
// and the colours come from the browser. Here the Worker writes them into the
// HTML as it serves it, in the <title>, the meta description and the sentence
// under the heading, the text Google shows in its results. See
// worker/edfTempo.js. When the colours cannot be fetched quickly, the page is
// served as built.

import { TEMPO_COLORS_URL, TEMPO_STATS_URL, tempoLiveText } from "./edfTempo.js";

const TEMPO_PAGES = {
  "/edf-tempo/": "en",
  "/fr/edf-tempo/": "fr",
};

// A few minutes of Cloudflare cache for the colour APIs, and never more than
// two seconds of wait: the page must not be slower than its static version.
async function getJson(url) {
  const res = await fetch(url, {
    cf: { cacheTtl: 120, cacheEverything: true },
    signal: AbortSignal.timeout(2000),
  });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.json();
}

async function serveTempoPage(request, env, lang) {
  // The colour requests start first and run while the page is read, so a cold
  // cache adds at most their two-second timeout, not that plus the asset.
  const data = Promise.allSettled([getJson(TEMPO_COLORS_URL), getJson(TEMPO_STATS_URL)]);

  // The full page, not a 304: the browser would otherwise keep showing the
  // colours of the day it first loaded the page.
  const headers = new Headers(request.headers);
  headers.delete("If-None-Match");
  headers.delete("If-Modified-Since");
  const page = await env.ASSETS.fetch(new Request(request, { headers }));
  const type = page.headers.get("Content-Type") || "";
  if (page.status !== 200 || !type.startsWith("text/html")) return page;

  const [colors, stats] = await data;
  if (colors.status !== "fulfilled") return page;
  const text = tempoLiveText(lang, {
    today: colors.value.today,
    tomorrow: colors.value.tomorrow,
    stats: stats.status === "fulfilled" ? stats.value : null,
  });
  if (!text) return page;

  const setContent = (value) => ({
    element(el) {
      el.setAttribute("content", value);
    },
  });
  const rewritten = new HTMLRewriter()
    .on("head > title", {
      element(el) {
        el.setInnerContent(text.title);
      },
    })
    .on('meta[property="og:title"]', setContent(text.title))
    .on('meta[name="twitter:title"]', setContent(text.title))
    .on('meta[name="description"]', setContent(text.description))
    .on('meta[property="og:description"]', setContent(text.description))
    .on('meta[name="twitter:description"]', setContent(text.description))
    .on("[data-tempo-summary]", {
      element(el) {
        el.setInnerContent(text.summary);
      },
    })
    .transform(page);

  const res = new Response(rewritten.body, rewritten);
  res.headers.delete("ETag");
  res.headers.delete("Content-Length");
  res.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return res;
}

export default {
  async fetch(request, env) {
    const lang = TEMPO_PAGES[new URL(request.url).pathname];
    if (lang && (request.method === "GET" || request.method === "HEAD")) {
      try {
        return await serveTempoPage(request, env, lang);
      } catch (e) {
        console.error("EDF Tempo page:", e);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
