"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingCart, UserCircle2 } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { useCart } from "@/components/providers/cart-provider";

type Props = {
  products: Product[];
};

export function Navbar({ products }: Props) {
  const { items } = useCart();
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => {
    if (!query) return [];
    return products
      .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }, [query, products]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-700/30 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" className="text-xl font-black tracking-tight text-gold-300">
          OldGold
        </Link>
        <select className="rounded-lg border border-gold-700 bg-black px-3 py-2 text-sm text-gold-300">
          <option>All Categories</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <div className="relative flex-1">
          <Input
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {suggestions.length > 0 ? (
            <div className="absolute top-11 w-full rounded-lg border border-gold-700 bg-zinc-950 p-2">
              {suggestions.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="block rounded px-2 py-1 text-sm text-gold-300 hover:bg-zinc-900"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
        <Link href="/cart" className="relative rounded-lg p-2 text-gold-300 hover:bg-zinc-900">
          <ShoppingCart />
          <span className="absolute -right-1 -top-1 rounded-full bg-gold px-1.5 text-xs font-bold text-black">
            {items.length}
          </span>
        </Link>
        <Link href="/dashboard" className="rounded-lg p-2 text-gold-300 hover:bg-zinc-900">
          <UserCircle2 />
        </Link>
      </nav>
    </header>
  );
}
