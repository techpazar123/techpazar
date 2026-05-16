"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { getFeaturedProducts } from "@/lib/products-store";
import {
  ProductCard,
  ProductCardSkeleton,
} from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/**
 * Öne çıkan ürünler — Mobile-first
 *
 * Mobilde: 2 sütun, kompakt başlık, alt "Tümünü Gör" butonu
 * Desktop: 4 sütun, sağ üst köşe "Tümünü Gör" linki
 */
export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProducts(getFeaturedProducts(8));
    setLoading(false);
  }, []);

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="flex items-end justify-between mb-5 md:mb-10 gap-3">
          <div>
            <p className="text-xs md:text-sm font-medium text-brand-700 mb-1 md:mb-2">
              Editörün seçtikleri
            </p>
            <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
              Öne Çıkan Ürünler
            </h2>
          </div>
          <Link
            href="/urunler"
            className="text-xs md:text-sm font-medium text-brand-700 hover:text-brand-900 whitespace-nowrap"
          >
            Tümü →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        <div className="mt-6 md:mt-8 text-center md:hidden">
          <Link href="/urunler" className="inline-block">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Tüm Ürünleri Gör
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
