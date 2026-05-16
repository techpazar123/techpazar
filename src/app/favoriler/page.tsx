"use client";

/**
 * Favoriler Sayfası
 *
 * Kullanıcının favori olarak işaretlediği ürünleri listeler.
 */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductCard } from "@/components/product/product-card";
import { useFavorites } from "@/context/favorites-context";
import { getAllProducts } from "@/lib/products-store";
import { Product } from "@/types";

export default function FavorilerPage() {
  const { favorites, clearFavorites } = useFavorites();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAllProducts(getAllProducts());
    setHydrated(true);
  }, []);

  const favoriteProducts = useMemo(() => {
    return favorites
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [favorites, allProducts]);

  function handleClearAll() {
    if (
      !confirm("Tüm favoriler listenizden çıkarılsın mı?")
    )
      return;
    clearFavorites();
    toast.success("Favoriler temizlendi.");
  }

  return (
    <SiteShell>
      <div className="container mx-auto px-4 py-4 md:py-12">
        {/* Başlık */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 md:mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-display font-bold text-brand-950 flex items-center gap-2 md:gap-3">
              <Heart className="h-6 w-6 md:h-7 md:w-7 text-rose-500 fill-rose-500" />
              Favorilerim
            </h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base">
              {hydrated && favoriteProducts.length > 0
                ? `${favoriteProducts.length} ürün favorilerinizde`
                : "Beğendiğiniz ürünleri buradan takip edebilirsiniz."}
            </p>
          </div>
          {hydrated && favoriteProducts.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleClearAll}>
              <Trash2 className="h-4 w-4 mr-2" />
              Tümünü Temizle
            </Button>
          )}
        </div>

        {/* İçerik */}
        {!hydrated ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="h-64 md:h-72 animate-pulse bg-slate-100" />
            ))}
          </div>
        ) : favoriteProducts.length === 0 ? (
          <Card className="p-8 md:p-16 text-center">
            <div className="inline-flex w-16 h-16 md:w-20 md:h-20 rounded-full bg-rose-50 items-center justify-center mb-4">
              <Heart className="h-8 w-8 md:h-10 md:w-10 text-rose-300" />
            </div>
            <h2 className="text-lg md:text-2xl font-display font-semibold text-brand-950 mb-2">
              Henüz favori ürününüz yok
            </h2>
            <p className="text-slate-600 mb-5 md:mb-6 max-w-md mx-auto text-sm md:text-base">
              Beğendiğiniz ürünlerin yanındaki kalp simgesine tıklayarak
              favorilerinize ekleyebilir, daha sonra kolayca bulabilirsiniz.
            </p>
            <Link href="/urunler" className="inline-block">
              <Button variant="primary" size="lg">
                Ürünleri Keşfet
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
