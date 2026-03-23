import type React from "react";
import { cn } from "@/lib/utils";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export function Input(props: Props) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-gold-700 bg-black px-4 py-2 text-sm text-gold-300 placeholder:text-gold-700/70 focus:border-gold focus:outline-none",
        props.className
      )}
    />
  );
}
