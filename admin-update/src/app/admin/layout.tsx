"use client";

/**
 * Admin Panel Layout
 *
 * - Sol kenar çubuğu (sidebar) ile navigasyon
 * - /admin/login dışında tüm admin sayfalarını korur
 * - Kimlik doğrulama yoksa /admin/login'e yönlendirir
 *
 * NOT: Bu auth guard client-side'dır. Üretimde middleware + httpOnly cookie
 * ile sunucu tarafında doğrulama yapılmalıdır.
 */

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  LogOut,
  Store,
  Menu,
  X,
} from "lucide-react";
import { isAdminAuthenticated, logoutAdmin } from "@/lib/auth";
import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Ürünler", icon: Package },
  { href: "/admin/orders", label: "Siparişler", icon: ShoppingBag },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authChecked, setAuthChecked] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setAuthChecked(true);
      setAuthorized(true);
      return;
    }
    const ok = isAdminAuthenticated();
    if (!ok) {
      router.replace("/admin/login");
      return;
    }
    setAuthorized(true);
    setAuthChecked(true);
  }, [isLoginPage, pathname, router]);

  function handleLogout() {
    logoutAdmin();
    router.replace("/admin/login");
  }

  // Login sayfası kendi tasarımına sahip - layout chrome'u olmadan render et
  if (isLoginPage) {
    return <div className="min-h-screen bg-slate-50">{children}</div>;
  }

  if (!authChecked || !authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-500">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-brand-950 text-white px-4 py-3 flex items-center justify-between shadow">
        <Link href="/admin" className="flex items-center gap-2 font-display font-bold">
          <Store className="h-5 w-5" />
          {siteConfig.name} Admin
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2"
          aria-label="Menüyü aç"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="lg:flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "lg:sticky lg:top-0 lg:h-screen lg:w-64 bg-brand-950 text-white flex-col",
            mobileOpen ? "flex" : "hidden lg:flex",
          )}
        >
          <div className="hidden lg:flex items-center gap-2 px-6 py-6 border-b border-white/10">
            <Store className="h-6 w-6 text-brand-300" />
            <div>
              <div className="font-display font-bold text-lg">{siteConfig.name}</div>
              <div className="text-xs text-white/60">Yönetim Paneli</div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="px-3 py-4 border-t border-white/10 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              <LayoutDashboard className="h-4 w-4" />
              Siteyi Görüntüle
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-rose-300 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Çıkış Yap
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
