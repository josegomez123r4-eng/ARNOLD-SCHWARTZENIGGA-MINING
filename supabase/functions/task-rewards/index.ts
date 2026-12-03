import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const BOT_TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SECRET_KEYS = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? SECRET_KEYS.default ?? "";
const CHANNEL = "@arnoldschwartzenigganews";
const SUPPORT_CHANNEL = "@arnoldchatsupport";
const BOOST_GROUP = "@arnoldchatsupport";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const db = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}
async function hmac(key: Uint8Array, message: string): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(message)));
}
function hex(bytes: Uint8Array) {
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}
async function verifyInitData(initData: string): Promise<string> {
  if (!BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN_MISSING");
  const params = new URLSearchParams(initData);
  const suppliedHash = params.get("hash");
  if (!suppliedHash) throw new Error("INVALID_TELEGRAM_DATA");
  params.delete("hash");
  const checkString = Array.from(params.entries()).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => key + "=" + value).join("\n");
  const secret = await hmac(new TextEncoder().encode("WebAppData"), BOT_TOKEN);
  const calculated = hex(await hmac(secret, checkString));
  if (calculated.length !== suppliedHash.length) throw new Error("INVALID_TELEGRAM_SIGNATURE");
  let difference = 0;
  for (let i = 0; i < calculated.length; i++) difference |= calculated.charCodeAt(i) ^ suppliedHash.charCodeAt(i);
  if (difference !== 0) throw new Error("INVALID_TELEGRAM_SIGNATURE");
  const authDate = Number(params.get("auth_date") ?? 0);
  const nowSeconds = Date.now() / 1000;
  if (!authDate || nowSeconds - authDate > 86400 || authDate > nowSeconds + 60) throw new Error("EXPIRED_TELEGRAM_DATA");
  const rawUser = params.get("user");
  if (!rawUser) throw new Error("TELEGRAM_USER_MISSING");
  const user = JSON.parse(rawUser);
  if (!user?.id || !/^\d{1,20}$/.test(String(user.id))) throw new Error("TELEGRAM_USER_MISSING");
  return String(user.id);
}
async function isChannelMember(telegramUserId: string, chatId: string): Promise<boolean> {
  const response = await fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/getChatMember", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, user_id: Number(telegramUserId) }),
    signal: AbortSignal.timeout(8000),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result?.ok !== true) throw new Error("TELEGRAM_MEMBERSHIP_CHECK_FAILED");
  const member = result.result;
  return ["creator", "administrator", "member"].includes(String(member?.status))
    || (member?.status === "restricted" && member?.is_member === true);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "METHOD_NOT_ALLOWED" });
  try {
    if (!SUPABASE_URL || !SERVICE_KEY) return json(503, { error: "BACKEND_NOT_CONFIGURED" });
    if (!BOT_TOKEN) return json(503, { error: "TELEGRAM_BOT_TOKEN_MISSING" });

    const body = await req.json();
    const telegramUserId = await verifyInitData(String(body.initData ?? ""));
    const action = String(body.action ?? "");
    if (!["status", "claim_channel", "claim_support", "claim_checkin", "claim_x", "claim_boost"].includes(action)) return json(400, { error: "UNKNOWN_ACTION" });


    if (action === "claim_x") {
      const { data, error } = await db.rpc("claim_arnold_x_task_reward", { p_telegram_user_id: telegramUserId });
      if (error) throw error;
      if (!data?.claimed) return json(409, data);
      return json(200, data);
    }
    let boostStatus: { ready: boolean; count: number; error?: string } = { ready: false, count: 0 };
    if (action === "claim_boost" || action === "status") {
      const boostsResponse = await fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/getUserChatBoosts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: BOOST_GROUP, user_id: Number(telegramUserId) }),
        signal: AbortSignal.timeout(8000),
      });
      const boostsResult = await boostsResponse.json().catch(() => ({}));
      if (boostsResponse.ok && boostsResult?.ok === true) {
        const { data: config, error: configError } = await db.from("task_boost_reward_config").select("enabled_at").eq("singleton", true).single();
        if (configError) throw configError;
        const boosts = Array.isArray(boostsResult?.result?.boosts) ? boostsResult.result.boosts : [];
        const eligibleBoosts = boosts.filter((boost: any) =>
          String(boost?.source?.user?.id ?? "") === telegramUserId &&
          Number(boost?.add_date) * 1000 >= new Date(config.enabled_at).getTime() &&
          Number(boost?.expiration_date) * 1000 > Date.now()
        );
        boostStatus = { ready: true, count: eligibleBoosts.length };
        if (action === "claim_boost") {
          let claimed = 0;
          for (const boost of eligibleBoosts) {
            const { data, error } = await db.rpc("claim_arnold_boost_task_reward", {
              p_telegram_user_id: telegramUserId,
              p_boost_id: String(boost.boost_id),
              p_add_date: Number(boost.add_date),
            });
            if (error) throw error;
            if (data?.claimed) claimed += Number(data.amount ?? 10);
          }
          if (!claimed) return json(409, { claimed: false, error: eligibleBoosts.length ? "BOOST_ALREADY_REWARDED" : "NO_NEW_BOOST_FOUND" });
          return json(200, { claimed: true, amount: claimed });
        }
      } else {
        const description = String(boostsResult?.description ?? "");
        const code = description.toLowerCase().includes("not enough rights") || description.toLowerCase().includes("administrator") ? "BOOST_ADMIN_REQUIRED" : "BOOST_VERIFICATION_UNAVAILABLE";
        boostStatus = { ready: false, count: 0, error: code };
        if (action === "claim_boost") return json(503, { error: code, detail: description || "Telegram boost verification failed" });
      }
    }

    const now = new Date();
    const today = now.toISOString().slice(0, 10);
    const yesterday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1)).toISOString().slice(0, 10);
    const tomorrow = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)).toISOString();

    // Channel membership is only required for the channel task.
    // A Telegram getChatMember outage must never block the independent daily check-in.
    let membership = false;
    let supportMembership = false;
    if (action !== "claim_checkin") {
      try {
        membership = await isChannelMember(telegramUserId, CHANNEL);
      } catch (membershipError) {
        if (action === "claim_channel") throw membershipError;
        membership = false;
      }
      try {
        supportMembership = await isChannelMember(telegramUserId, SUPPORT_CHANNEL);
      } catch (membershipError) {
        if (action === "claim_support") throw membershipError;
        supportMembership = false;
      }
    }
    const [channelResult, supportResult, checkinResult] = await Promise.all([
      db.from("task_reward_claims").select("claimed_at").eq("telegram_user_id", telegramUserId)
        .eq("task_key", "channel_join").order("claimed_at", { ascending: false }).limit(1).maybeSingle(),
      db.from("task_reward_claims").select("claimed_at").eq("telegram_user_id", telegramUserId)
        .eq("task_key", "support_channel_join").order("claimed_at", { ascending: false }).limit(1).maybeSingle(),
      db.from("task_checkin_state").select("current_streak,last_claim_date")
        .eq("telegram_user_id", telegramUserId).maybeSingle(),
    ]);
    if (channelResult.error) throw channelResult.error;
    if (supportResult.error) throw supportResult.error;
    if (checkinResult.error) throw checkinResult.error;

    const lastChannelClaim = channelResult.data?.claimed_at ? new Date(channelResult.data.claimed_at) : null;
    const nextChannel = lastChannelClaim ? new Date(lastChannelClaim.getTime() + 48 * 60 * 60 * 1000) : null;
    const channelAvailableAt = nextChannel && nextChannel.getTime() > now.getTime() ? nextChannel.toISOString() : null;
    const lastSupportClaim = supportResult.data?.claimed_at ? new Date(supportResult.data.claimed_at) : null;
    const nextSupport = lastSupportClaim ? new Date(lastSupportClaim.getTime() + 48 * 60 * 60 * 1000) : null;
    const supportAvailableAt = nextSupport && nextSupport.getTime() > now.getTime() ? nextSupport.toISOString() : null;
    const lastCheckinDate = checkinResult.data?.last_claim_date ?? null;
    const currentStreak = lastCheckinDate === today || lastCheckinDate === yesterday
      ? Number(checkinResult.data?.current_streak ?? 0) : 0;

    if (action === "status") {

      const { data: xResult, error: xError } = await db.from("task_reward_claims").select("claimed_at")
        .eq("telegram_user_id", telegramUserId).eq("task_key", "x_follow_48h")
        .order("claimed_at", { ascending: false }).limit(1).maybeSingle();
      if (xError) throw xError;
      const xLast = xResult?.claimed_at ? new Date(xResult.claimed_at) : null;
      const xNext = xLast ? new Date(xLast.getTime() + 48 * 60 * 60 * 1000) : null;
      const xAvailableAt = xNext && xNext.getTime() > now.getTime() ? xNext.toISOString() : null;

      return json(200, {
        channel_member: membership,
        channel_next_available_at: channelAvailableAt,
        support_channel_member: supportMembership,
        support_channel_next_available_at: supportAvailableAt,
        checkin_streak: currentStreak,
        checkin_claimed_today: lastCheckinDate === today,
        checkin_next_available_at: tomorrow,
        channel_url: "https://t.me/arnoldschwartzenigganews",
        support_channel_url: "https://t.me/arnoldchatsupport",
        x_next_available_at: xAvailableAt,
        boost_verification_ready: boostStatus.ready,
        boosts_available: boostStatus.count,
        boost_verification_error: boostStatus.error ?? null,
      });
    }

    const taskKey = action === "claim_channel" ? "channel_join" : action === "claim_support" ? "support_channel_join" : "daily_checkin";
    if (taskKey === "channel_join" && !membership) return json(403, { error: "CHANNEL_MEMBERSHIP_REQUIRED" });
    if (taskKey === "support_channel_join" && !supportMembership) return json(403, { error: "SUPPORT_CHANNEL_MEMBERSHIP_REQUIRED" });

    const { data, error } = await db.rpc("claim_arnold_task_reward", {
      p_telegram_user_id: telegramUserId,
      p_task_key: taskKey,
      p_channel_verified: taskKey === "support_channel_join" ? supportMembership : membership,
    });
    if (error) throw error;
    if (!data?.claimed) {
      const status = data?.error === "CHANNEL_MEMBERSHIP_REQUIRED" ? 403
        : ["CHANNEL_COOLDOWN", "SUPPORT_CHANNEL_COOLDOWN", "CHECKIN_ALREADY_CLAIMED"].includes(data?.error) ? 409 : 400;
      return json(status, data);
    }
    return json(200, data);
  } catch (error) {
    const message = error instanceof Error ? error.message : (error && typeof error === "object" && "message" in error ? String((error as { message: unknown }).message) : String(error ?? "UNKNOWN_ERROR"));
    const status = message.startsWith("INVALID_") || message.startsWith("EXPIRED_") ? 401
      : message === "TELEGRAM_MEMBERSHIP_CHECK_FAILED" ? 503 : 500;
    return json(status, { error: message });
  }
});
