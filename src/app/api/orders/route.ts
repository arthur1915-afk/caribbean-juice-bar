import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ saved: false, message: "Online order storage is not configured yet." }, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim().slice(0,120) : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim().slice(0,40) : "";
  const pickup = typeof body?.pickup === "string" ? body.pickup : "";
  const notes = typeof body?.notes === "string" ? body.notes.trim().slice(0,1000) : "";
  const items = Array.isArray(body?.items) ? body.items.slice(0,40) : [];
  if (!name || !phone || !pickup || items.length === 0) return NextResponse.json({ error: "Please provide customer details and at least one item." }, { status: 400 });
  const pickupDate = new Date(pickup);
  if (Number.isNaN(pickupDate.getTime())) return NextResponse.json({ error: "Please provide a valid collection time." }, { status: 400 });
  const safeItems = items.map((item: {id?:unknown;name?:unknown;price?:unknown;qty?:unknown;category?:unknown}) => ({
    id: String(item.id || "").slice(0,120),
    name: String(item.name || "").slice(0,160),
    category: String(item.category || "").slice(0,80),
    price: Math.max(0, Math.min(10000, Number(item.price) || 0)),
    qty: Math.max(1, Math.min(30, Math.floor(Number(item.qty) || 1)))
  })).filter((item: {id:string;name:string;price:number;qty:number}) => item.id && item.name && item.price > 0);
  if (!safeItems.length) return NextResponse.json({ error: "Your order items could not be validated." }, { status: 400 });
  const subtotal = safeItems.reduce((sum: number, item: {price:number;qty:number}) => sum + item.price * item.qty, 0);
  const db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.from("orders").insert({
    customer_name: name, customer_phone: phone, pickup_at: pickupDate.toISOString(),
    notes, items: safeItems, subtotal, status: "pending", source: "website"
  }).select("id,order_number").single();
  if (error) return NextResponse.json({ error: "We couldn't save your order request. Please try again or contact us on WhatsApp." }, { status: 500 });
  return NextResponse.json({ saved: true, order: data });
}
