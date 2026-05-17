/**
 * 404 - Sayfa Bulunamadı
 *
 * Next.js App Router otomatik olarak bilinmeyen rotalarda bu sayfayı gösterir.
 */

import Link from "next/link";
import { Home, Search, PackageX } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-xl mx-auto text-center">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-brand-100 rounded-full blur-2xl opacity-60" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-600 to-brand-900 flex items-center justify-center shadow-glow">
              <PackageX className="h-12 w-12 text-white" />
            </div>
          </div>

          <p className="text-sm font-semibold text-brand-700 tracking-widest uppercase mb-2">
            Hata 404
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-950 mb-4">
            Sayfa Bulunamadı
          </h1>
          <p className="text-slate-600 mb-8 md:text-lg">
            Aradığınız sayfa kaldırılmış, taşınmış veya hiç var olmamış olabilir.
            Endişelenmeyin, aşağıdan tekrar yolunuzu bulabilirsiniz.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button variant="primary" size="lg">
                <Home className="h-4 w-4 mr-2" />
                Ana Sayfaya Dön
              </Button>
            </Link>
            <Link href="/urunler">
              <Button variant="outline" size="lg">
                <Search className="h-4 w-4 mr-2" />
                Ürünleri Keşfet
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
