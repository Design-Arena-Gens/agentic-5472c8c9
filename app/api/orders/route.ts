import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, deliveryDate } = body ?? {};
    if (!Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: "No items" }), { status: 400 });
    }
    const orderId = (globalThis as any).crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
    const createdAt = new Date().toISOString();
    return new Response(
      JSON.stringify({ ok: true, orderId, createdAt, items, deliveryDate: deliveryDate ?? null }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400 });
  }
}
