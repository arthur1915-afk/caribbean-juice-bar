import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "../../../../lib/admin-server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });

  // Supabase projects commonly cap a single response at 1,000 rows.
  // Page through the table so the dashboard's totals are not based on an arbitrary latest-200 sample.
  const pageSize = 1000;
  const maxRows = 20000;
  const orders: Record<string, unknown>[] = [];
  for (let offset = 0; offset < maxRows; offset += pageSize) {
    const { data, error } = await auth.db
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .range(offset, offset + pageSize - 1);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const page = data || [];
    orders.push(...page);
    if (page.length < pageSize) {
      return NextResponse.json({ orders, isComplete: true, loadedCount: orders.length });
    }
  }
  return NextResponse.json({ orders, isComplete: false, loadedCount: orders.length });
}

export async function PATCH(request: NextRequest) {
  const auth = await verifyAdmin(request);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  const status = typeof body?.status === "string" ? body.status : "";
  const allowed = ["pending","confirmed","preparing","ready","completed","cancelled"];
  if (!id || !allowed.includes(status)) return NextResponse.json({ error: "A valid order and status are required." }, { status: 400 });
  const { data, error } = await auth.db.from("orders").update({ status }).eq("id", id).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ order: data });
}
