"use client";

/**
 * Mobil Bottom Navigation
 *
 * Sadece md ekran altında görünür. Shopier benzeri sade tarz.
 * Ana sayfa / Kategoriler / Sepet / Favoriler / Hesap kısayolları.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingCart, Heart, User } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: typeof Home;
  // Aktif olma kuralı
  match: (path: string) => boolean;
}

const items: NavItem[] = [
  {
    href: "/",
    label: "Ana Sayfa",
    icon: Home,
    match: (p) => p === "/",
  },
  {
    href: "/urunler",
    label: "Kategoriler",
    icon: LayoutGrid,
    match: (p) => p.startsWith("/urunler") || p.startsWith("/urun/"),
  },
  {
    href: "/sepet",
    label: "Sepet",
    icon: ShoppingCart,
    match: (p) => p.startsWith("/sepet") || p.startsWith("/odeme"),
  },
  {
    href: "/favoriler",
    label: "Favoriler",
    icon: Heart,
    match: (p) => p.startsWith("/favoriler"),
  },
];

export function BottomNav() {
  const pathname = usePathname() || "/";
  const { totalItems } = useCart();
  const { favorites } = useFavorites();

  return (
    <nav
      aria-label="Alt navigasyon"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200"
      style={{
        paddingBottom: "var(--safe-bottom)",
        boxShadow: "0 -4px 16px rgba(0, 0, 0, 0.04)",
      }}
    >
      <ul className="grid grid-cols-4 h-16">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          const badge =
            item.href === "/sepet"
              ? totalItems
              : item.href === "/favoriler"
              ? favorites.length
              : 0;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "h-full flex flex-col items-center justify-center gap-0.5 relative transition-colors",
                  active
                    ? "text-brand-700"
                    : "text-slate-500 active:text-brand-700",
                )}
              >
                <div className="relative">
                  <Icon
                    className={cn(
                      "h-5 w-5 transition-transform",
                      active && "scale-110",
                    )}
                    strokeWidth={active ? 2.5 : 2}
                  />
                  {badge > 0 && (
                    <span
                      className={cn(
                        "absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center text-white",
                        item.href === "/favoriler"
                          ? "bg-rose-500"
                          : "bg-brand-600",
                      )}
                    >
                      {badge > 99 ? "99+" : badge}
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] leading-none",
                    active ? "font-semibold" : "font-medium",
                  )}
                >
                  {item.label}
                </span>
                {/* Aktif gösterge çizgisi (üstte) */}
                {active && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-brand-700" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
