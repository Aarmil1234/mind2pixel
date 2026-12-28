"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** One listener covers every WhatsApp, phone and email link on the site. */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element).closest?.("a")?.href;
      if (!href) return;
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
