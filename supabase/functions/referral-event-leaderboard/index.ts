import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SECRET_KEYS = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? SECRET_KEYS.default ?? "";
const EVENT_START = "2026-12-01T14:00:00.000Z";
const EVENT_END = "2026-12-31T14:00:00.000Z";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}
async function hmac(key: Uint8Array, message: string): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(message)));
}
function hex(bytes: Uint8Array) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}
async function verifyTelegramInitData(initData: string): Promise<string> {
  if (!BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN_MISSING");
  const params = new URLSearchParams(initData);
  const suppliedHash = params.get("hash");
  if (!suppliedHash) throw new Error("INVALID_TELEGRAM_DATA");
  params.delete("hash");
  const entries = Array.from(params.entries()).sort(([a], [b]) => a.localeCompare(b));
  const checkString = entries.map(([key, value]) => key + "=" + value).join("\n");
  const secretKey = await hmac(new TextEncoder().encode("WebAppData"), BOT_TOKEN);
  const calculated = hex(await hmac(secretKey, checkString));
  if (calculated.length !== suppliedHash.length) throw new Error("INVALID_TELEGRAM_SIGNATURE");
  let diff = 0;
  for (let i = 0; i < calculated.length; i++) diff |= calculated.charCodeAt(i) ^ suppliedHash.charCodeAt(i);
  if (diff !== 0) throw new Error("INVALID_TELEGRAM_SIGNATURE");
  const authDate = Number(params.get("auth_date") ?? 0);
  if (!authDate || Math.abs(Date.now() / 1000 - authDate) > 86400) throw new Error("EXPIRED_TELEGRAM_DATA");
  const userRaw = params.get("user");
  if (!userRaw) throw new Error("TELEGRAM_USER_MISSING");
  const user = JSON.parse(userRaw);
  if (!user?.id) throw new Error("TELEGRAM_USER_MISSING");
  return String(user.id);
}
const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "METHOD_NOT_ALLOWED" });
  try {
    if (!SERVICE_KEY) return json(500, { error: "SUPABASE_SERVICE_ROLE_KEY_MISSING" });
    const body = await req.json();
    const telegramId = await verifyTelegramInitData(String(body.initData ?? ""));
    const attributions: any[] = [];
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await admin.from("referral_attributions")
        .select("referrer_telegram_id,referred_telegram_id,created_at")
        .gte("created_at", EVENT_START).lt("created_at", EVENT_END)
        .order("created_at", { ascending: true }).range(offset, offset + 999);
      if (error) throw error;
      attributions.push(...(data ?? []));
      if (!data || data.length < 1000) break;
    }
    const invitedIds = Array.from(new Set(attributions.map((row: any) => String(row.referred_telegram_id))));
    if (!invitedIds.length) return json(200, { leaderboard: [], my_rank: null });
    const walletLinks: any[] = [];
    for (let start = 0; start < invitedIds.length; start += 500) {
      const idBatch = invitedIds.slice(start, start + 500);
      for (let offset = 0; ; offset += 1000) {
        const { data, error } = await admin.from("telegram_wallet_links")
          .select("telegram_user_id,verified_at").in("telegram_user_id", idBatch)
          .range(offset, offset + 999);
        if (error) throw error;
        walletLinks.push(...(data ?? []));
        if (!data || data.length < 1000) break;
      }
    }
    const eligibleIds = new Set(walletLinks
      .filter((row: any) => row.verified_at && new Date(row.verified_at).getTime() <= new Date(EVENT_END).getTime())
      .map((row: any) => String(row.telegram_user_id)));
    const counts = new Map<string, number>();
    for (const row of attributions ?? []) {
      const referrerId = String(row.referrer_telegram_id);
      const referredId = String(row.referred_telegram_id);
      if (eligibleIds.has(referredId) && referrerId !== referredId) {
        counts.set(referrerId, (counts.get(referrerId) ?? 0) + 1);
      }
    }
    const referrerIds = Array.from(counts.keys());
    if (!referrerIds.length) return json(200, { leaderboard: [], my_rank: null });
    const profiles: any[] = [];
    for (let start = 0; start < referrerIds.length; start += 500) {
      const idBatch = referrerIds.slice(start, start + 500);
      const { data, error } = await admin.schema("arnold").from("user_profiles")
        .select("telegram_user_id,telegram_username,display_name").in("telegram_user_id", idBatch);
      if (error) throw error;
      profiles.push(...(data ?? []));
    }
    const profileById = new Map(profiles.map((profile: any) => [String(profile.telegram_user_id), profile]));
    const ranked = referrerIds.map(id => {
      const profile: any = profileById.get(id);
      const username = String(profile?.telegram_username ?? "").replace(/^@/, "");
      const displayName = String(profile?.display_name ?? "").trim();
      return {
        telegram_id: id,
        name: (username ? "@" + username : displayName || "ARNOLD Miner").slice(0, 24),
        valid_referrals: counts.get(id) ?? 0
      };
    }).sort((a, b) => b.valid_referrals - a.valid_referrals || a.telegram_id.localeCompare(b.telegram_id));
    const myIndex = ranked.findIndex(entry => entry.telegram_id === telegramId);
    const leaderboard = ranked.slice(0, 100).map((entry, index) => ({
      rank: index + 1, name: entry.name, valid_referrals: entry.valid_referrals
    }));
    return json(200, { leaderboard, my_rank: myIndex >= 0 ? myIndex + 1 : null });
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    const status = message.startsWith("INVALID_") || message.startsWith("EXPIRED_") ? 401 : 500;
    return json(status, { error: message });
  }
});
