import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const orderParam = request.nextUrl.searchParams.get("order");
  const orderNumber = orderParam ? Number(orderParam) : null;
  const phone = (request.nextUrl.searchParams.get("phone") || "").replace(/[^0-9]/g, "");
  if (phone.length < 7 || (orderParam && (!Number.isInteger(orderNumber) || Number(orderNumber) <= 0))) {
    return NextResponse.json({ error: "Enter a valid phone number and, if tracking one order, a valid order number." }, { status: 400 });
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Order tracking is temporarily unavailable." }, { status: 503 });
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  if (orderNumber) {
    const { data, error } = await db.from("orders").select("order_number,customer_phone,created_at,pickup_at,status,items,subtotal").eq("order_number", orderNumber).maybeSingle();
    if (error) return NextResponse.json({ error: "Could not retrieve this order." }, { status: 500 });
    if (!data || String(data.customer_phone).replace(/[^0-9]/g, "") !== phone) {
      return NextResponse.json({ error: "We couldn't find an order matching those details." }, { status: 404 });
    }
    return NextResponse.json({ order: data });
  }
  const { data, error } = await db.from("orders").select("order_number,customer_phone,created_at,pickup_at,status,items,subtotal").order("created_at", { ascending: false }).limit(500);
  if (error) return NextResponse.json({ error: "Could not retrieve your orders." }, { status: 500 });
  const orders = (data || []).filter((item) => String(item.customer_phone || "").replace(/[^0-9]/g, "") === phone).slice(0, 100);
  if (!orders.length) return NextResponse.json({ error: "No orders were found for that phone number. Check the number you used at checkout." }, { status: 404 });
  return NextResponse.json({ orders });
}
