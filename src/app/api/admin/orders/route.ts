import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

// Admin reads/updates orders. Uses the Supabase SECRET key, which bypasses RLS
// (the public insert-only policy can't read), so this key stays server-only.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
);

const STATUSES = ["placed", "packed", "shipped", "delivered", "cancelled"];

function authed(req: Request) {
  const pass = req.headers.get("authorization")?.replace("Bearer ", "");
  return !!pass && pass === process.env.ADMIN_PASSWORD;
}

export async function GET(req: Request) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data, error } = await supabase
    .from("orders").select("*").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ orders: data });
}

export async function PATCH(req: Request) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, status } = await req.json();
  if (!id || !STATUSES.includes(status))
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
