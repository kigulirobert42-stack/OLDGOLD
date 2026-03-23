"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      toastOptions={{
        style: {
          background: "#0A0A0A",
          color: "#D4AF37",
          border: "1px solid #7A5A08"
        }
      }}
    />
  );
}
