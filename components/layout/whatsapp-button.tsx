"use client";

/**
 * WhatsApp floating button
 *
 * Mobilde bottom nav'ın üzerinde konumlanır (bottom: 80px + safe-area).
 * Desktop'ta sağ alt köşede sabit.
 */

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { whatsappLink } from "@/lib/utils";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        siteConfig.contact.whatsapp,
        `Merhaba, ${siteConfig.name} hakkında bilgi almak istiyorum.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp destek"
      className="fixed right-4 md:right-6 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg active:scale-95 hover:scale-105 hover:shadow-xl transition-all flex items-center justify-center group bottom-[calc(var(--bottom-nav-h)+16px+var(--safe-bottom))] md:bottom-6"
    >
      <MessageCircle className="h-6 w-6" fill="currentColor" />
      <span className="hidden md:block absolute right-full mr-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        WhatsApp ile yaz
      </span>
    </a>
  );
}
