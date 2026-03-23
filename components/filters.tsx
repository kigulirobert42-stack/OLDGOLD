"use client";

import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/lib/constants";

type Props = {
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
};

export function Filters(props: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-gold-700/40 bg-zinc-950 p-4 md:grid-cols-4">
      <Input
        placeholder="Search title..."
        value={props.query}
        onChange={(e) => props.setQuery(e.target.value)}
      />
      <select
        value={props.category}
        onChange={(e) => props.setCategory(e.target.value)}
        className="rounded-xl border border-gold-700 bg-black px-3 py-2 text-gold-300"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <Input
        placeholder="Location"
        value={props.location}
        onChange={(e) => props.setLocation(e.target.value)}
      />
      <Input
        type="number"
        min={0}
        placeholder="Max price"
        value={props.maxPrice || ""}
        onChange={(e) => props.setMaxPrice(Number(e.target.value || 0))}
      />
    </div>
  );
}
