"use client";

import Link from "next/link";
import { useCart } from "@/components/providers/cart-provider";
import { MotionButton } from "@/components/ui/motion-button";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, total } = useCart();

  return (
    <main className="mx-auto max-w-4xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-black text-gold-300">Cart</h1>
      {items.length === 0 ? <p className="text-gold-400">Your cart is empty.</p> : null}
      {items.map((item) => (
        <div key={item.id} className="flex items-center justify-between rounded-xl border border-gold-700/40 bg-zinc-950 p-4">
          <div>
            <h2 className="font-semibold text-gold-300">{item.title}</h2>
            <p className="text-sm text-gold-400">
              {item.quantity} x {formatCurrency(item.price)}
            </p>
          </div>
          <button className="text-sm text-gold-400" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
      <div className="rounded-xl border border-gold-700/40 bg-zinc-950 p-4">
        <p className="text-lg font-bold text-gold">Total: {formatCurrency(total)}</p>
        <Link href="/checkout">
          <MotionButton className="mt-3 w-full">Proceed to Checkout</MotionButton>
        </Link>
      </div>
    </main>
  );
}
