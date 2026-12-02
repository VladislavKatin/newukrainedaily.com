// Old topic URLs from the Vercel site used raw tag labels: "/topic/Language Rights",
// "/topic/US?page=3", "/topic/Humanitarian". The static site only has pages for the main
// sections (/topic/ukraine, /topic/energy, ...), so Google kept finding hundreds of 404s,
// duplicates and soft 404s. Send every old URL to the closest section with a permanent
// redirect; canonical section URLs are served as they are.

// Checked in this order: specific sections first, broad Ukraine/Russia last.
const SECTIONS = [
  ["nato", ["nato", "alliance"]],
  ["eu", ["eu", "european", "europe", "brussels", "european union", "european commission"]],
  ["us", ["us", "u.s", "u.s.", "usa", "united states", "america", "american", "washington", "white house", "pentagon", "trump", "state department"]],
  ["energy", ["energy", "power", "electricity", "gas", "oil", "nuclear", "heating", "outage", "outages", "pipeline", "grid", "fuel", "diesel", "druzhba", "dtek", "hydroelectric", "iaea", "zaporizhzhia nuclear"]],
  ["economy", ["economy", "economic", "budget", "finance", "finances", "financial", "bank", "investment", "tax", "inflation", "imf", "trade", "business", "loan", "debt", "market", "labor", "procurement", "subsidies", "cashback", "hryvnia", "growth", "billionaires", "reconstruction", "recovery"]],
  ["security", ["security", "defense", "defence", "military", "army", "forces", "troops", "front", "frontline", "drone", "drones", "missile", "missiles", "attack", "attacks", "strike", "strikes", "shelling", "artillery", "air defense", "air raid", "weapons", "combat", "offensive", "counterattacks", "intelligence", "sbu", "ssu", "fsb", "uav", "brigade", "war", "conflict", "espionage", "sabotage", "border"]],
  ["diplomacy", ["diplomacy", "diplomatic", "sanctions", "talks", "summit", "negotiation", "negotiations", "peace", "ambassador", "minister", "foreign", "bilateral", "relations", "cooperation", "partnership", "partnerships", "un", "united nations"]],
  ["humanitarian", ["humanitarian", "aid", "refugee", "refugees", "civilian", "civilians", "casualties", "health", "healthcare", "hospital", "medical", "evacuation", "children", "child", "deportation", "idps", "volunteer", "volunteers", "charity", "donation", "education", "housing", "pow", "pows", "prisoner", "prisoners", "war crimes", "rights", "culture", "cultural"]],
  ["russia", ["russia", "russian", "kremlin", "moscow", "putin", "belgorod", "bryansk"]],
  ["ukraine", ["ukraine", "ukrainian", "kyiv", "zelensky", "zelenskyy", "kharkiv", "odesa", "dnipro", "lviv", "kherson", "sumy", "donetsk", "luhansk", "zaporizhzhia", "mariupol", "bucha", "crimea"]]
];

const SECTION_SLUGS = new Set(SECTIONS.map(([slug]) => slug));

function slugify(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function matchSection(label) {
  const text = ` ${label.toLowerCase().replace(/[^a-z0-9.]+/g, " ").trim()} `;
  for (const [slug, keywords] of SECTIONS) {
    if (keywords.some((keyword) => text.includes(` ${keyword} `))) {
      return slug;
    }
  }
  return null;
}

async function pageExists(env, origin, path) {
  try {
    const response = await env.ASSETS.fetch(new URL(path, origin));
    return response.ok;
  } catch {
    return false;
  }
}

export async function onRequest({ request, env, next }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return next();
  }

  const url = new URL(request.url);
  const parts = url.pathname.split("/").filter(Boolean); // ["topic", label, "page", n]
  const rawLabel = parts[1] ? safeDecode(parts[1]) : "";
  const slug = slugify(rawLabel);
  const hasPageParam = url.searchParams.has("page");
  const pageNumber = Number(parts[2] === "page" ? parts[3] : url.searchParams.get("page")) || 1;

  // A canonical URL (lowercase slug, no ?page=): serve the static page if it exists.
  if (rawLabel && rawLabel === slug && !hasPageParam) {
    const response = await next();
    if (response.status !== 404) {
      return response;
    }
  }

  const section = SECTION_SLUGS.has(slug) ? slug : matchSection(rawLabel);
  let target = "/news";

  if (section && (await pageExists(env, url.origin, `/topic/${section}`))) {
    target = `/topic/${section}`;
    if (pageNumber > 1 && (await pageExists(env, url.origin, `${target}/page/${pageNumber}`))) {
      target = `${target}/page/${pageNumber}`;
    }
  }

  if (target === url.pathname && !hasPageParam) {
    return next();
  }

  return Response.redirect(new URL(target, url.origin).toString(), 301);
}
