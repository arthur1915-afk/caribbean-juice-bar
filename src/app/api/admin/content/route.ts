import { NextRequest, NextResponse } from "next/server";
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
  const orderColumn = table === "site_content" ? "content_key" : "sort_order";
  let query = auth.db.from(table).select("*");
  if (table !== "site_content") query = query.order(orderColumn, { ascending: true }).order("created_at", { ascending: false });
  else query = query.order(orderColumn, { ascending: true });
  const { data, error } = await query.limit(500);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data || [] });
}
export async function POST(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (!validTable(body?.table) || !body?.item || typeof body.item !== "object") return NextResponse.json({ error: "A valid section and item are required." }, { status: 400 });
  const allowed = body.table === "menu_items"
    ? ["name","category","description","price","image_url","is_available","sort_order"]
    : body.table === "gallery_items"
    ? ["title","caption","media_url","media_type","is_published","sort_order"]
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
    ? ["name","category","description","price","image_url","is_available","sort_order"]
    : body.table === "gallery_items"
    ? ["title","caption","media_url","media_type","is_published","sort_order"]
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
