"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useCart } from "@/components/providers/cart-provider";
import { MotionButton } from "@/components/ui/motion-button";
import { formatCurrency } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const supabase = createClient();
  const { items, total, clearCart } = useCart();
  const [method, setMethod] = useState("Mobile Money");
  const [loading, setLoading] = useState(false);

  const summary = useMemo(
    () => items.map((item) => `${item.title} x${item.quantity}`).join(", "),
    [items]
  );

  async function placeOrder() {
    setLoading(true);
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      toast.error("Please sign in before checkout.");
      router.push("/auth?redirect=/checkout");
      return;
    }

    const { error } = await supabase.from("orders").insert({
      user_id: user.id,
      total_amount: total,
      payment_method: method,
      status: "Paid",
      items: items
    });
    if (error) {
      setLoading(false);
      return toast.error(error.message);
    }

    // This is where transactional email logic can be replaced by a Supabase Edge Function trigger.
    console.info("Mock email confirmation sent with order summary:", summary);

    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233200000000";
    const message = encodeURIComponent(
      `Hello, I have completed payment for: ${summary}. Total: ${formatCurrency(total)}`
    );
    clearCart();
    setLoading(false);

    // Buyer is redirected to WhatsApp for final fulfillment communication.
    window.location.href = `https://wa.me/${number}?text=${message}`;
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-4 px-4 py-8 md:grid-cols-2">
      <section className="rounded-2xl border border-gold-700/40 bg-zinc-950 p-4">
        <h2 className="text-xl font-bold text-gold-300">Order Summary</h2>
        <ul className="mt-3 space-y-2">
          {items.map((item) => (
            <li key={item.id} className="text-sm text-gold-400">
              {item.title} x{item.quantity}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-lg font-black text-gold">{formatCurrency(total)}</p>
      </section>
      <section className="rounded-2xl border border-gold-700/40 bg-zinc-950 p-4">
        <h2 className="text-xl font-bold text-gold-300">Payment Method</h2>
        <div className="mt-3 space-y-2">
          {["Mobile Money", "Card", "Bank Transfer"].map((option) => (
            <label key={option} className="block rounded border border-gold-700 p-2 text-gold-300">
              <input
                type="radio"
                checked={method === option}
                onChange={() => setMethod(option)}
                className="mr-2"
              />
              {option}
            </label>
          ))}
        </div>
        <MotionButton className="mt-4 w-full" onClick={placeOrder} disabled={loading}>
          {loading ? "Processing..." : "Pay & Complete"}
        </MotionButton>
      </section>
    </main>
  );
}
