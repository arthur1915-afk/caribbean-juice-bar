import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "../../../../lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const { data, error } = await auth.db.from("loyalty_coupons").select("id,coupon_code,reward_name,status,issued_at,expires_at,redeemed_at,redeemed_by,loyalty_customers(id,full_name,phone,email,date_of_birth,created_at)").order("issued_at", { ascending: false }).limit(2000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const now = new Date();
  const coupons = (data || []).map((row: any) => {
    const expired = row.status === "active" && new Date(row.expires_at) <= now;
    return { ...row, status: expired ? "expired" : row.status, customer: Array.isArray(row.loyalty_customers) ? row.loyalty_customers[0] : row.loyalty_customers };
  });
  return NextResponse.json({ coupons });
}

export async function PATCH(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  if (typeof body?.id !== "string" || !["redeemed","active"].includes(body?.status)) return NextResponse.json({ error: "A valid coupon and status are required." }, { status: 400 });
  const { data: current, error: readError } = await auth.db.from("loyalty_coupons").select("id,status,expires_at").eq("id", body.id).single();
  if (readError || !current) return NextResponse.json({ error: "Coupon not found." }, { status: 404 });
  if (body.status === "redeemed" && (current.status !== "active" || new Date(current.expires_at) <= new Date())) return NextResponse.json({ error: "Only active, unexpired coupons can be redeemed." }, { status: 409 });
  const update = body.status === "redeemed" ? { status: "redeemed", redeemed_at: new Date().toISOString(), redeemed_by: auth.email } : { status: "active", redeemed_at: null, redeemed_by: null };
  const { data, error } = await auth.db.from("loyalty_coupons").update(update).eq("id", body.id).select("id,status,redeemed_at,redeemed_by").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ coupon: data });
}
