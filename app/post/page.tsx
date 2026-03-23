"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { CATEGORIES } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { MotionButton } from "@/components/ui/motion-button";
import { Modal } from "@/components/ui/modal";

export default function PostPage() {
  const router = useRouter();
  const supabase = createClient();
  const [openPayment, setOpenPayment] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: 0,
    category: CATEGORIES[0],
    location: ""
  });
  const [files, setFiles] = useState<FileList | null>(null);

  const listingFee = useMemo(() => Number((form.price * 0.02).toFixed(2)), [form.price]);

  async function handlePublish() {
    setLoading(true);
    const {
      data: { user }
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      toast.error("Please sign in first.");
      router.push("/auth?redirect=/post");
      return;
    }

    // Payment is simulated, but this checkpoint is where a real payment gateway would be triggered.
    await new Promise((r) => setTimeout(r, 900));

    const imageUrls: string[] = [];
    if (files?.length) {
      for (const file of Array.from(files)) {
        const path = `${user.id}/${Date.now()}-${file.name}`;
        const { error } = await supabase.storage.from("products").upload(path, file);
        if (!error) {
          const { data } = supabase.storage.from("products").getPublicUrl(path);
          imageUrls.push(data.publicUrl);
        }
      }
    }

    const { error } = await supabase.from("products").insert({
      ...form,
      seller_id: user.id,
      seller_name: (user.user_metadata.full_name as string) || "Seller",
      image_urls: imageUrls
    });

    setLoading(false);
    if (error) return toast.error(error.message);

    toast.success("Product listed successfully.");
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="space-y-3 rounded-2xl border border-gold-700/40 bg-zinc-950 p-5">
        <h1 className="text-2xl font-black text-gold-300">Post Product</h1>
        <Input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
        />
        <textarea
          className="h-32 w-full rounded-xl border border-gold-700 bg-black p-3 text-gold-300"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
        />
        <Input
          type="number"
          placeholder="Price"
          value={form.price || ""}
          onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
        />
        <select
          className="w-full rounded-xl border border-gold-700 bg-black px-3 py-2 text-gold-300"
          value={form.category}
          onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
        >
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <Input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
        />
        <input
          type="file"
          multiple
          onChange={(e) => setFiles(e.target.files)}
          className="w-full rounded-xl border border-gold-700 bg-black p-2 text-sm text-gold-300"
        />
        <p className="text-sm text-gold-400">2% listing fee: ${listingFee}</p>
        <MotionButton className="w-full" onClick={() => setOpenPayment(true)}>
          Continue to Payment
        </MotionButton>
      </div>

      <Modal open={openPayment} title="Listing Fee Payment" onClose={() => setOpenPayment(false)}>
        <p className="mb-3 text-sm text-gold-400">
          Select a payment method to unlock your product listing.
        </p>
        <div className="mb-4 space-y-2">
          <label className="block rounded border border-gold-700 p-2 text-gold-300">Mobile Money</label>
          <label className="block rounded border border-gold-700 p-2 text-gold-300">Card Payment</label>
          <label className="block rounded border border-gold-700 p-2 text-gold-300">Bank Transfer</label>
        </div>
        <MotionButton className="w-full" onClick={handlePublish} disabled={loading}>
          {loading ? "Processing..." : `Pay $${listingFee} and Publish`}
        </MotionButton>
      </Modal>
    </main>
  );
}
