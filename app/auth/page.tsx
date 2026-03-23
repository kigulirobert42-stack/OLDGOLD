"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { MotionButton } from "@/components/ui/motion-button";

export default function AuthPage() {
  const supabase = createClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    password: ""
  });

  async function signUp() {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth`,
        data: {
          full_name: form.fullName,
          phone: form.phone,
          location: form.location
        }
      }
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Verification email sent. Check your inbox.");
  }

  async function signIn() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
    router.push(redirect);
  }

  return (
    <main className="mx-auto grid min-h-screen max-w-xl place-items-center px-4">
      <div className="w-full space-y-3 rounded-2xl border border-gold-700/40 bg-zinc-950 p-6">
        <h1 className="text-2xl font-black text-gold-300">Account Access</h1>
        <Input
          placeholder="Full name"
          value={form.fullName}
          onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
        />
        <Input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
        />
        <Input
          placeholder="Phone number"
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
        />
        <Input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
        />
        <Input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
        />
        <div className="flex gap-3">
          <MotionButton className="flex-1" onClick={signUp} disabled={loading}>
            Sign Up
          </MotionButton>
          <MotionButton className="flex-1 bg-black text-gold-300" onClick={signIn} disabled={loading}>
            Sign In
          </MotionButton>
        </div>
      </div>
    </main>
  );
}
