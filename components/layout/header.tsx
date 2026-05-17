"use client";

/**
 * Mobile-first Header
 *
 * Mobilde:
 * - Sade üst çubuk: logo + arama ikonu + hamburger
 * - Arama ikonuna basınca tam genişlikte arama açılır
 * - Hamburger ile tam ekran drawer (kategoriler, hızlı linkler, iletişim)
 *
 * Desktop'ta (lg+):
 * - Klasik üst çubuk: logo + nav + arama + ikonlar
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronRight,
  Zap,
  Phone,
  Mail,
  Headphones,
  ShoppingCart,
  Heart,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { categories } from "@/data/categories";
import { siteConfig } from "@/lib/config";
import { cn, whatsappLink } from "@/lib/utils";

export function Header() {
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // Drawer / arama açıkken body scroll'u kilitle
  useEffect(() => {
    const locked = mobileMenuOpen || mobileSearchOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, mobileSearchOpen]);

  // Route değişimini engellemeden drawer'ı kapatmak için
  function closeAll() {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full bg-white border-b border-slate-200"
        style={{ paddingTop: "var(--safe-top)" }}
      >
        {/* Mobil için kompakt üst duyuru — sadece md+ */}
        <div className="hidden md:block hero-gradient text-white text-xs">
          <div className="container flex items-center justify-between h-8">
            <div className="flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              <span>Aynı gün kargo · 1.500 ₺ üzeri ücretsiz teslimat</span>
            </div>
            <div className="flex items-center gap-4 text-slate-200">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="hover:text-white"
              >
                {siteConfig.contact.phone}
              </a>
              <Link href="/admin/login" className="hover:text-white">
                Yönetim
              </Link>
            </div>
          </div>
        </div>

        {/* Ana çubuk */}
        <div className="container">
          <div className="flex items-center gap-3 h-14 md:h-16 lg:h-20">
            {/* Hamburger - sadece mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden touch-target -ml-2 flex items-center justify-center rounded-lg text-slate-700 active:bg-slate-100"
              aria-label="Menüyü aç"
            >
              <Menu className="h-6 w-6" strokeWidth={2.25} />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0"
              aria-label={siteConfig.name}
            >
              <div className="h-8 w-8 md:h-9 md:w-9 lg:h-10 lg:w-10 rounded-xl hero-gradient flex items-center justify-center shadow-glow">
                <Zap
                  className="h-4 w-4 md:h-5 md:w-5 text-white"
                  fill="currentColor"
                />
              </div>
              <span className="font-display font-bold text-lg md:text-xl lg:text-2xl text-brand-950 tracking-tight">
                {siteConfig.name}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 ml-4">
              <Link
                href="/"
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 rounded-md hover:bg-slate-50"
              >
                Ana Sayfa
              </Link>
              <Link
                href="/urunler"
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 rounded-md hover:bg-slate-50"
              >
                Tüm Ürünler
              </Link>
            </nav>

            {/* Desktop arama */}
            <form
              action="/urunler"
              method="GET"
              className="hidden md:flex flex-1 max-w-md mx-auto"
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="q"
                  placeholder="Ürün, marka veya kategori ara..."
                  className="w-full h-10 pl-10 pr-4 rounded-full bg-slate-100 border border-transparent focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>
            </form>

            {/* Sağ aksiyonlar */}
            <div className="flex items-center gap-1 ml-auto">
              {/* Mobil arama ikonu */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen(true)}
                className="md:hidden touch-target flex items-center justify-center rounded-lg text-slate-700 active:bg-slate-100"
                aria-label="Ara"
              >
                <Search className="h-5 w-5" strokeWidth={2.25} />
              </button>

              {/* Favoriler - desktop only (mobilde bottom nav var) */}
              <Link
                href="/favoriler"
                className="hidden md:flex relative touch-target items-center justify-center text-slate-700 hover:text-brand-700 hover:bg-slate-50 rounded-lg transition-colors"
                aria-label="Favoriler"
              >
                <Heart className="h-5 w-5" />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Sepet - hep görünür (mobilde de) */}
              <Link
                href="/sepet"
                className="relative touch-target flex items-center justify-center text-slate-700 hover:text-brand-700 hover:bg-slate-50 active:bg-slate-100 rounded-lg transition-colors"
                aria-label="Sepet"
              >
                <ShoppingCart className="h-5 w-5" strokeWidth={2.25} />
                {totalItems > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ───────── MOBİL ARAMA OVERLAY ───────── */}
      {mobileSearchOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-white animate-fade-in"
          style={{ paddingTop: "var(--safe-top)" }}
        >
          <div className="h-14 flex items-center gap-2 px-3 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              className="touch-target flex items-center justify-center rounded-lg active:bg-slate-100"
              aria-label="Kapat"
            >
              <X className="h-6 w-6 text-slate-700" />
            </button>
            <form
              action="/urunler"
              method="GET"
              className="flex-1"
              onSubmit={() => setMobileSearchOpen(false)}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  name="q"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  autoFocus
                  placeholder="Ne aramıştınız?"
                  className="w-full h-11 pl-10 pr-4 rounded-full bg-slate-100 border border-transparent focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>
            </form>
          </div>

          {/* Popüler kategoriler shortcut */}
          <div className="p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-3">
              Popüler Kategoriler
            </p>
            <div className="grid grid-cols-2 gap-2">
              {categories.slice(0, 6).map((c) => (
                <Link
                  key={c.slug}
                  href={`/urunler?kategori=${c.slug}`}
                  onClick={closeAll}
                  className="px-4 py-3 rounded-xl bg-slate-50 active:bg-brand-50 text-sm font-medium text-slate-800 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ───────── MOBİL DRAWER (HAMBURGER) ───────── */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Panel */}
          <aside
            className="lg:hidden fixed inset-y-0 left-0 z-50 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col animate-slide-in"
            style={{ paddingTop: "var(--safe-top)" }}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl hero-gradient flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" fill="currentColor" />
                </div>
                <span className="font-display font-bold text-lg text-brand-950">
                  {siteConfig.name}
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="touch-target flex items-center justify-center rounded-lg active:bg-slate-100"
                aria-label="Kapat"
              >
                <X className="h-5 w-5 text-slate-700" />
              </button>
            </div>

            {/* Nav body — scroll yapılabilir */}
            <div className="flex-1 overflow-y-auto">
              {/* Hızlı linkler */}
              <nav className="p-3 space-y-0.5">
                <DrawerLink href="/" onClick={closeAll}>
                  Ana Sayfa
                </DrawerLink>
                <DrawerLink href="/urunler" onClick={closeAll}>
                  Tüm Ürünler
                </DrawerLink>
                <DrawerLink href="/favoriler" onClick={closeAll}>
                  Favorilerim {favorites.length > 0 && `(${favorites.length})`}
                </DrawerLink>
                <DrawerLink href="/sepet" onClick={closeAll}>
                  Sepetim {totalItems > 0 && `(${totalItems})`}
                </DrawerLink>
                <DrawerLink href="/#iletisim" onClick={closeAll}>
                  İletişim
                </DrawerLink>
              </nav>

              {/* Kategoriler */}
              <div className="border-t border-slate-100 pt-3">
                <p className="px-5 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Kategoriler
                </p>
                <nav className="space-y-0.5 pb-3 px-3">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/urunler?kategori=${cat.slug}`}
                      onClick={closeAll}
                      className="flex items-center justify-between gap-2 px-3 py-3 rounded-lg text-sm text-slate-700 active:bg-brand-50 active:text-brand-700 transition-colors"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    </Link>
                  ))}
                </nav>
              </div>

              {/* İletişim */}
              <div className="border-t border-slate-100 p-3 space-y-0.5">
                <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  İletişim
                </p>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-slate-700 active:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-brand-700 flex-shrink-0" />
                  {siteConfig.contact.phone}
                </a>
                <a
                  href={whatsappLink(
                    siteConfig.contact.whatsapp,
                    "Merhaba, bilgi almak istiyorum.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-slate-700 active:bg-slate-50"
                >
                  <Headphones className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                  WhatsApp Destek
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-slate-700 active:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-brand-700 flex-shrink-0" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
              </div>
            </div>

            {/* Drawer footer */}
            <div
              className="border-t border-slate-100 p-4"
              style={{ paddingBottom: "calc(1rem + var(--safe-bottom))" }}
            >
              <Link
                href="/admin/login"
                onClick={closeAll}
                className="block text-center text-xs text-slate-500 hover:text-brand-700"
              >
                Yönetim Paneli
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

function DrawerLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center justify-between gap-2 px-3 py-3 rounded-lg text-base font-medium text-slate-800",
        "active:bg-brand-50 active:text-brand-700 transition-colors",
      )}
    >
      <span>{children}</span>
      <ChevronRight className="h-4 w-4 text-slate-400" />
    </Link>
  );
}
