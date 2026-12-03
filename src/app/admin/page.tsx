"use client";

import { useState } from "react";
import { inr } from "@/lib/products";

const STATUSES = ["placed", "packed", "shipped", "delivered", "cancelled"];

type Order = {
  id: string; created_at: string; customer_name: string; email: string;
  phone: string | null; address: string; coupon: string | null;
  items: { name: string; ml: number; qty: number }[];
  total: number; payment_method: string; payment_status: string; status: string;
};

export default function AdminPage() {
  const [pass, setPass] = useState("");
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/admin/orders", { headers: { Authorization: `Bearer ${pass}` } });
      if (!res.ok) throw new Error(res.status === 401 ? "Wrong password" : "Failed to load");
      setOrders((await res.json()).orders);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error"); setOrders(null);
    } finally { setLoading(false); }
  };

  const setStatus = async (id: string, status: string) => {
    setOrders((os) => os && os.map((o) => (o.id === id ? { ...o, status } : o)));
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${pass}` },
      body: JSON.stringify({ id, status }),
    });
  };

  if (!orders) {
    return (
      <div className="wrap section max-w-sm mx-auto">
        <h1 className="serif text-4xl mb-6">Admin</h1>
        <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex flex-col gap-3">
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)}
            placeholder="Admin password"
            className="border border-obsidian/20 px-4 py-3 bg-transparent outline-none text-sm" />
          <button className="btn btn-solid" disabled={loading}>{loading ? "…" : "Sign in"}</button>
          {error && <p className="text-xs text-red-700">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="wrap section">
      <div className="flex justify-between items-center mb-6">
        <h1 className="serif text-4xl">Orders ({orders.length})</h1>
        <button onClick={load} className="btn btn-outline !py-2">Refresh</button>
      </div>
      {orders.length === 0 && <p className="text-stone">No orders yet.</p>}
      <div className="flex flex-col gap-4">
        {orders.map((o) => (
          <div key={o.id} className="border border-obsidian/15 p-5 text-sm">
            <div className="flex justify-between flex-wrap gap-2">
              <b className="text-base">#{o.id}</b>
              <span className="text-stone">{new Date(o.created_at).toLocaleString("en-IN")}</span>
            </div>
            <p className="mt-1">{o.customer_name} · {o.phone} · {o.email}</p>
            <p className="text-stone">{o.address}</p>
            <p className="mt-2">{o.items.map((i) => `${i.name} ${i.ml}ml ×${i.qty}`).join(", ")}</p>
            <p className="mt-1 font-semibold">{inr(o.total)} · {o.payment_method}{o.coupon ? ` · ${o.coupon}` : ""}</p>
            <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}
              className="mt-3 border border-obsidian/20 px-2 py-1 text-xs">
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
