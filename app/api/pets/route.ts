// Global "the cat has been petted N times" counter.
// Works out of the box per-visitor (the browser stores the count).
// To share one count across all visitors, create a free Upstash Redis database
// and add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to .env.local / Vercel.

export const dynamic = "force-dynamic";

const KEY = "withkassh:pets";
const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmd: string) {
  const res = await fetch(`${url}/${cmd}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("redis error");
  const data = (await res.json()) as { result: string | number | null };
  return Number(data.result ?? 0);
}

export async function GET() {
  if (!url || !token) return Response.json({ count: null });
  try {
    return Response.json({ count: await redis(`get/${KEY}`) });
  } catch {
    return Response.json({ count: null });
  }
}

export async function POST() {
  if (!url || !token) return Response.json({ count: null });
  try {
    return Response.json({ count: await redis(`incr/${KEY}`) });
  } catch {
    return Response.json({ count: null });
  }
}
