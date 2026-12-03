// Visit counter backed by Upstash Redis (REST API, no driver needed).
//   GET  /api/visits -> { views }            read the current count
//   POST /api/visits -> { views }            atomically increment, then return
// Without UPSTASH_* env vars (local dev) it responds with a mock count.

const KEY = "portfolio:views";
const SITE_HOST = "sumitpande.netlify.app";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });

// Only our own site (incl. Netlify deploy previews) and localhost may increment.
function isAllowedOrigin(origin) {
  if (!origin) return false;
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === SITE_HOST ||
      hostname.endsWith(`--${SITE_HOST}`) ||
      hostname === "localhost" ||
      hostname === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

async function redis(command) {
  const res = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/${command}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
  });
  if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
  const { result } = await res.json();
  return Number(result ?? 0);
}

export default async (req) => {
  if (req.method !== "GET" && req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }
  if (req.method === "POST" && !isAllowedOrigin(req.headers.get("origin"))) {
    return json({ error: "Forbidden" }, 403);
  }

  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return json({ views: 1234, mock: true });
  }

  try {
    const views = await redis(req.method === "POST" ? `incr/${KEY}` : `get/${KEY}`);
    return json({ views });
  } catch (error) {
    console.error("visits:", error);
    return json({ error: "Counter unavailable" }, 503);
  }
};

export const config = { path: "/api/visits" };
