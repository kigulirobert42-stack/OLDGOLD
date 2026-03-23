"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";
import { MotionButton } from "@/components/ui/motion-button";

export default function DashboardPage() {
  const supabase = createClient();
  const [products, setProducts] = useState<Product[]>([]);
  const [profile, setProfile] = useState<{ full_name?: string; phone?: string; location?: string }>({});

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const user = data.user;
      if (!user) return;
      setProfile({
        full_name: user.user_metadata.full_name,
        phone: user.user_metadata.phone,
        location: user.user_metadata.location
      });
      const { data: listings } = await supabase.from("products").select("*").eq("seller_id", user.id);
      setProducts((listings as Product[]) || []);
    });
  }, [supabase]);

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-8">
      <h1 className="text-2xl font-black text-gold-300">Dashboard</h1>
      <section className="rounded-2xl border border-gold-700/40 bg-zinc-950 p-4">
        <h2 className="font-semibold text-gold-300">Profile</h2>
        <p className="text-sm text-gold-400">{profile.full_name || "No name set"}</p>
        <p className="text-sm text-gold-400">{profile.phone || "No phone set"}</p>
        <p className="text-sm text-gold-400">{profile.location || "No location set"}</p>
      </section>
      <section className="rounded-2xl border border-gold-700/40 bg-zinc-950 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold text-gold-300">My Products</h2>
          <Link href="/post">
            <MotionButton>New Listing</MotionButton>
          </Link>
        </div>
        <div className="space-y-2">
          {products.map((product) => (
            <div key={product.id} className="rounded border border-gold-700 p-2 text-gold-300">
              {product.title} - ${product.price}
            </div>
          ))}
        </div>
      </section>
      <Link href="/orders">
        <MotionButton className="w-full">Track Orders</MotionButton>
      </Link>
    </main>
  );
}
