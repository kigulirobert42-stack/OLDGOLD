"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ORDER_STATUSES } from "@/lib/constants";

type Order = {
  id: string;
  status: (typeof ORDER_STATUSES)[number];
  total_amount: number;
  created_at: string;
};

export default function OrdersPage() {
  const supabase = createClient();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    supabase
      .from("orders")
      .select("id,status,total_amount,created_at")
      .order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) || []));
  }, [supabase]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-black text-gold-300">Order Tracking</h1>
      <div className="mt-4 space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border border-gold-700/40 bg-zinc-950 p-4">
            <p className="text-sm text-gold-400">Order #{order.id.slice(0, 8)}</p>
            <p className="font-bold text-gold">${order.total_amount}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ORDER_STATUSES.map((status) => (
                <span
                  key={status}
                  className={`rounded-full border px-2 py-1 text-xs ${
                    status === order.status
                      ? "border-gold bg-gold/20 text-gold-300"
                      : "border-gold-700 text-gold-700"
                  }`}
                >
                  {status}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
