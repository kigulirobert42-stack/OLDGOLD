"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { useCart } from "@/components/providers/cart-provider";
import { formatCurrency } from "@/lib/utils";
import { MotionButton } from "@/components/ui/motion-button";

export default function ProductDetailPage() {
  const params = useParams();
  const supabase = createClient();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : "";
    if (!id) return;
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (error) return;
        setProduct((data as Product) ?? null);
      });
  }, [params, supabase]);

  if (!product) {
    return <main className="p-8 text-gold-300">Loading product...</main>;
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-2">
      <div className="relative h-96 overflow-hidden rounded-2xl border border-gold-700/40">
        <Image
          src={product.image_urls[0] || "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"}
          fill
          alt={product.title}
          className="object-cover"
        />
      </div>
      <div className="space-y-3 rounded-2xl border border-gold-700/40 bg-zinc-950 p-5">
        <h1 className="text-3xl font-black text-gold-300">{product.title}</h1>
        <p className="text-sm text-gold-400">{product.category}</p>
        <p className="text-xl font-bold text-gold">{formatCurrency(product.price)}</p>
        <p className="text-gold-300">{product.description}</p>
        <p className="text-sm text-gold-400">Seller: Verified Seller ({product.seller_name})</p>
        <MotionButton
          className="w-full"
          onClick={() => {
            addItem(product);
            toast.success("Added to cart");
          }}
        >
          Add to Cart
        </MotionButton>
      </div>
    </main>
  );
}
