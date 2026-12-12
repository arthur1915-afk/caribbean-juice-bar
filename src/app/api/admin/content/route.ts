import { defaultMenuItems } from "../../../../lib/default-menu-items";
import { defaultGalleryItems } from "../../../../lib/default-gallery-items";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdmin } from "../../../../lib/admin-server";

export const dynamic = "force-dynamic";
const tables = ["menu_items", "gallery_items", "events", "site_content"] as const;
type Table = typeof tables[number];
function validTable(value: unknown): value is Table {
  return typeof value === "string" && (tables as readonly string[]).includes(value);
}
export async function GET(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const table = request.nextUrl.searchParams.get("table");
  if (!validTable(table)) return NextResponse.json({ error: "Unknown content section." }, { status: 400 });
  // Do not assume legacy content tables have optional ordering columns.
  // Fetch first, then sort in memory so schema differences cannot hide the
  // entire admin menu before we can report or repair them.
  let { data, error } = await auth.db.from(table).select("*").limit(500);
  if (!error && Array.isArray(data)) {
    const sortKey = table === "site_content" ? "content_key" : "sort_order";
    data.sort((a: any, b: any) => {
      const av = a?.[sortKey]; const bv = b?.[sortKey];
      if (sortKey === "content_key") return String(av || "").localeCompare(String(bv || ""));
      return (Number(av) || 0) - (Number(bv) || 0);
    });
  }
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (table === "gallery_items" && request.nextUrl.searchParams.get("seedDefaults") === "true") {
    const existingUrls = new Set((data || []).map((row: any) => String(row.media_url || "")));
    // Seed the original hard-coded website photos using only legacy gallery
    // columns. Older databases may not yet have category/image_position; the
    // pictures must still appear in Admin while the optional migration is pending.
    const missing = defaultGalleryItems.filter((row) => !existingUrls.has(row.media_url)).map((row) => ({
      title: row.title,
      caption: row.caption,
      media_url: row.media_url,
      media_type: row.media_type,
      is_published: row.is_published,
      sort_order: row.sort_order,
    }));
    if (missing.length) {
      const { error: seedError } = await auth.db.from("gallery_items").insert(missing);
      if (seedError) return NextResponse.json({ error: "Could not initialise existing gallery photos: " + seedError.message }, { status: 500 });
      const refreshed = await auth.db.from("gallery_items").select("*").limit(500);
      if (refreshed.error) return NextResponse.json({ error: refreshed.error.message }, { status: 500 });
      data = refreshed.data || [];
      data.sort((a: any, b: any) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0));
    }
  }
  // The original customer menu was hard-coded. Ensure every original item has
  // a database row so it can be edited and switched in/out of stock in admin.
  if (table === "menu_items" && request.nextUrl.searchParams.get("seedDefaults") === "true") {
    const existingNames = new Set((data || []).map((row: any) => String(row.name || "").trim().toLowerCase()));
    const missing = defaultMenuItems.filter((row) => !existingNames.has(row.name.toLowerCase()));
    if (missing.length) {
      const { error: seedError } = await auth.db.from("menu_items").insert(missing);
      if (seedError) return NextResponse.json({ error: "Could not initialise missing menu items: " + seedError.message }, { status: 500 });
      const refreshed = await auth.db.from("menu_items").select("*").limit(500);
      if (refreshed.error) return NextResponse.json({ error: refreshed.error.message }, { status: 500 });
      data = refreshed.data || [];
      data.sort((a: any, b: any) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0));
    }
  }
  return NextResponse.json({ items: data || [] });
}
export async function PUT(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.items)) return NextResponse.json({ error: "Homepage content items are required." }, { status: 400 });
  const results = [];
  for (const entry of body.items) {
    if (typeof entry?.content_key !== "string" || typeof entry?.content_value !== "string") {
      return NextResponse.json({ error: "Each homepage entry needs a content key and text value." }, { status: 400 });
    }
    const { data: existing, error: lookupError } = await auth.db.from("site_content").select("id").eq("content_key", entry.content_key).limit(1).maybeSingle();
    if (lookupError) return NextResponse.json({ error: lookupError.message }, { status: 500 });
    const query = existing?.id
      ? auth.db.from("site_content").update({ content_value: entry.content_value, updated_at: new Date().toISOString() }).eq("id", existing.id)
      : auth.db.from("site_content").insert({ content_key: entry.content_key, content_value: entry.content_value });
    const { data, error } = await query.select("*").single();
    if (error) return NextResponse.json({ error: "Could not save " + entry.content_key + ": " + error.message }, { status: 500 });
    results.push(data);
  }
  // Invalidate the public homepage after every successful content publish.
  revalidatePath("/");
  return NextResponse.json({ items: results });
}
export async function POST(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (!validTable(body?.table) || !body?.item || typeof body.item !== "object") return NextResponse.json({ error: "A valid section and item are required." }, { status: 400 });
  const allowed = body.table === "menu_items"
    ? ["name","category","description","price","image_url","image_position","is_available","sort_order"]
    : body.table === "gallery_items"
    ? ["title","caption","media_url","media_type","category","image_position","is_published","sort_order"]
    : body.table === "events"
    ? ["title","description","event_date","end_date","image_url","event_type","location","is_published","sort_order"]
    : ["content_key","content_value"];
  const item: Record<string, unknown> = {};
  for (const key of allowed) if (key in body.item) item[key] = body.item[key];
  if (body.table === "site_content" && typeof item.content_key !== "string") return NextResponse.json({ error: "A content key is required." }, { status: 400 });
  const { data, error } = await auth.db.from(body.table).insert(item).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}
export async function PATCH(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (!validTable(body?.table) || typeof body?.id !== "string" || !body?.item || typeof body.item !== "object") return NextResponse.json({ error: "A valid section, item ID and update are required." }, { status: 400 });
  const allowed = body.table === "menu_items"
    ? ["name","category","description","price","image_url","image_position","is_available","sort_order"]
    : body.table === "gallery_items"
    ? ["title","caption","media_url","media_type","category","image_position","is_published","sort_order"]
    : body.table === "events"
    ? ["title","description","event_date","end_date","image_url","event_type","location","is_published","sort_order"]
    : ["content_key","content_value"];
  const item: Record<string, unknown> = {};
  if (body.table === "menu_items" || body.table === "site_content") item.updated_at = new Date().toISOString();
  for (const key of allowed) if (key in body.item) item[key] = body.item[key];
  if (body.table === "events" && item.end_date === "") item.end_date = null;
  const { data, error } = await auth.db.from(body.table).update(item).eq("id", body.id).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}
export async function DELETE(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (!validTable(body?.table) || typeof body?.id !== "string") return NextResponse.json({ error: "A valid section and item ID are required." }, { status: 400 });
  const { error } = await auth.db.from(body.table).delete().eq("id", body.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
