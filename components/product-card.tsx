"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { MotionButton } from "@/components/ui/motion-button";
import { useCart } from "@/components/providers/cart-provider";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl border border-gold-700/40 bg-zinc-950"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative h-44 w-full">
          <Image
            src={product.image_urls[0] || "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"}
            fill
            alt={product.title}
            className="object-cover"
          />
        </div>
      </Link>
      <div className="space-y-2 p-3">
        <h3 className="line-clamp-1 font-semibold text-gold-300">{product.title}</h3>
        <p className="text-sm text-gold-400">{product.location}</p>
        <p className="text-lg font-black text-gold">{formatCurrency(product.price)}</p>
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
    </motion.div>
  );
}
