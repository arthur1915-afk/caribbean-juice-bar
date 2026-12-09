import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const orderNumber = Number(request.nextUrl.searchParams.get("order"));
  const phone = (request.nextUrl.searchParams.get("phone") || "").replace(/[^0-9]/g, "");
  if (!Number.isInteger(orderNumber) || orderNumber <= 0 || phone.length < 7) {
    return NextResponse.json({ error: "Enter a valid order number and phone number." }, { status: 400 });
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Order tracking is temporarily unavailable." }, { status: 503 });
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.from("orders").select("order_number,customer_phone,created_at,pickup_at,status,items,subtotal").eq("order_number", orderNumber).maybeSingle();
  if (error) return NextResponse.json({ error: "Could not retrieve this order." }, { status: 500 });
  if (!data || String(data.customer_phone).replace(/[^0-9]/g, "") !== phone) {
    return NextResponse.json({ error: "We couldn't find an order matching those details." }, { status: 404 });
  }
  return NextResponse.json({ order: data });
}
