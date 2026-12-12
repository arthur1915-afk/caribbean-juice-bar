import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomBytes } from "crypto";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return NextResponse.json({ error: "Reward registration is temporarily unavailable. Please contact the bar team." }, { status: 503 });

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const birthday = typeof body?.birthday === "string" ? body.birthday : "";
  if (name.length < 2 || name.length > 120 || phone.length < 7 || phone.length > 30 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !/^\d{4}-\d{2}-\d{2}$/.test(birthday)) {
    return NextResponse.json({ error: "Please check your name, phone, email and date of birth." }, { status: 400 });
  }
  const birth = new Date(birthday + "T00:00:00Z");
  if (Number.isNaN(birth.getTime()) || birth.toISOString().slice(0,10) !== birthday || birth > new Date()) {
    return NextResponse.json({ error: "Please enter a valid date of birth." }, { status: 400 });
  }
  const phoneNormalized = phone.replace(/[^+\d]/g, "");
  if (phoneNormalized.replace(/\D/g, "").length < 7) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });

  const db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const emailNormalized = email;
  const emailCheck = await db.from("loyalty_customers").select("id").eq("email_normalized", emailNormalized).limit(1);
  const phoneCheck = await db.from("loyalty_customers").select("id").eq("phone_normalized", phoneNormalized).limit(1);
  if (emailCheck.error || phoneCheck.error) return NextResponse.json({ error: "We couldn't complete registration. Please try again later." }, { status: 500 });
  if (emailCheck.data?.length || phoneCheck.data?.length) return NextResponse.json({ error: "A loyalty registration already exists with this email address or phone number. Please contact our team if you need help." }, { status: 409 });

  const { data: customer, error: customerError } = await db.from("loyalty_customers").insert({
    full_name: name, phone, phone_normalized: phoneNormalized, email, email_normalized: emailNormalized, date_of_birth: birthday
  }).select("id").single();
  if (customerError || !customer) return NextResponse.json({ error: "We couldn't save your registration. Please try again." }, { status: 500 });

  const code = "CJB-" + randomBytes(5).toString("hex").toUpperCase();
  const issuedAt = new Date();
  const expiresAt = new Date(issuedAt);
  const originalDay = expiresAt.getDate();
  expiresAt.setDate(1);
  expiresAt.setMonth(expiresAt.getMonth() + 1);
  const lastDay = new Date(expiresAt.getFullYear(), expiresAt.getMonth() + 1, 0).getDate();
  expiresAt.setDate(Math.min(originalDay, lastDay));
  const { data: coupon, error: couponError } = await db.from("loyalty_coupons").insert({
    customer_id: customer.id, coupon_code: code, reward_name: "Free Smoothie", issued_at: issuedAt.toISOString(), expires_at: expiresAt.toISOString()
  }).select("coupon_code,expires_at,reward_name").single();
  if (couponError || !coupon) {
    await db.from("loyalty_customers").delete().eq("id", customer.id);
    return NextResponse.json({ error: "Your registration could not be completed. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ success: true, coupon: { code: coupon.coupon_code, reward: coupon.reward_name, expiresAt: coupon.expires_at } }, { status: 201 });
}
