"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Filters } from "@/components/filters";
import { ProductCard } from "@/components/product-card";
import { ProductSkeleton } from "@/components/ui/product-skeleton";
import type { Product } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "iPhone 13 Pro 256GB",
    description: "Excellent condition, battery 88%",
    price: 680,
    category: "Phones",
    location: "Accra",
    seller_name: "Kwame",
    image_urls: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab"],
    created_at: new Date().toISOString()
  },
  {
    id: "2",
    title: "Dell XPS 13 (2022)",
    description: "Lightweight laptop for work and school",
    price: 740,
    category: "Laptops",
    location: "Kumasi",
    seller_name: "Ama",
    image_urls: ["https://images.unsplash.com/photo-1517336714739-489689fd1ca8"],
    created_at: new Date().toISOString()
  }
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [maxPrice, setMaxPrice] = useState(0);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setProducts((data as Product[]) || FALLBACK_PRODUCTS);
        setLoading(false);
      })
      .catch(() => {
        setProducts(FALLBACK_PRODUCTS);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const byQuery = product.title.toLowerCase().includes(query.toLowerCase());
      const byCategory = !category || product.category === category;
      const byLocation = !location || product.location.toLowerCase().includes(location.toLowerCase());
      const byPrice = !maxPrice || product.price <= maxPrice;
      return byQuery && byCategory && byLocation && byPrice;
    });
  }, [products, query, category, location, maxPrice]);

  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="pb-16">
      <Navbar products={products} />
      <Hero />
      <section className="mx-auto mt-8 max-w-7xl space-y-4 px-4">
        <Filters
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          location={location}
          setLocation={setLocation}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, idx) => <ProductSkeleton key={idx} />)
            : filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </motion.main>
  );
}
