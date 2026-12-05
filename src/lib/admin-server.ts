import { createClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";

export function getAdminSupabase(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const allowed = (process.env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  if (!url || !anonKey || !serviceKey) {
    return { error: "Supabase is not configured. Add the required environment variables in Vercel.", status: 503 as const };
  }
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return { error: "Please sign in as an administrator.", status: 401 as const };
  return { url, anonKey, serviceKey, allowed, token };
}

export async function verifyAdmin(request: NextRequest) {
  const config = getAdminSupabase(request);
  if (config.error) return { error: config.error, status: config.status! };
  const authClient = createClient(config.url, config.anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await authClient.auth.getUser(config.token);
  const email = data.user?.email?.toLowerCase();
  if (error || !email) return { error: "Your session is invalid. Please sign in again.", status: 401 as const };
  if (!config.allowed.includes(email)) return { error: "This account is not authorised to access the order dashboard.", status: 403 as const };
  const db = createClient(config.url, config.serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  return { db, email };
}
