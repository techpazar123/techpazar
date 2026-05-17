"use client";

/**
 * Mobile-first Product Card
 *
 * - Mobilde 2 sütunlu grid'e uyumlu (kompakt padding)
 * - Tüm kart tıklanabilir (Link), iç butonlar event.preventDefault yapar
 * - Sepete ekle ve favori butonları mobilde de görünür (hover gerektirmez)
 * - Touch alanları ≥ 36-44px
 * - Stokta yok / İndirim / Yeni etiketleri
 */

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { Badge } from "@/components/ui/card";
import { calculateDiscount, formatPrice, cn } from "@/lib/utils";
import { getProductImage, DEFAULT_PRODUCT_IMAGE } from "@/lib/image-utils";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { toast } from "sonner";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imgError, setImgError] = useState(false);

  const imgSrc = imgError ? DEFAULT_PRODUCT_IMAGE : getProductImage(product.images);

  const fav = isFavorite(product.id);
  const discount = calculateDiscount(product.price, product.discountPrice);
  const isNew =
    new Date(product.createdAt).getTime() >
    Date.now() - 30 * 24 * 60 * 60 * 1000;
  const inStock = product.stock > 0;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock) return;
    addItem(product);
    toast.success("Sepete eklendi", {
      description: product.name,
    });
  }

  function handleToggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
    toast(fav ? "Favorilerden çıkarıldı" : "Favorilere eklendi", {
      description: product.name,
    });
  }

  return (
    <Link
      href={`/urun/${product.slug}`}
      className={cn(
        "group relative bg-white rounded-xl md:rounded-2xl border border-slate-200 overflow-hidden shadow-card hover:shadow-soft hover:border-brand-200 transition-all active:scale-[0.98]",
        className,
      )}
    >
      {/* Resim alanı */}
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        {imgSrc.startsWith("data:") ? (
          // Base64 görseller — next/image yerine düz <img>
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgSrc}
            alt={product.name}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105",
              !inStock && "grayscale opacity-60",
            )}
            onError={() => setImgError(true)}
          />
        ) : (
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover transition-transform duration-300 group-hover:scale-105",
              !inStock && "grayscale opacity-60",
            )}
            onError={() => setImgError(true)}
          />
        )}

        {/* Etiketler (sol üst) — mobilde daha küçük */}
        <div className="absolute top-2 left-2 md:top-3 md:left-3 flex flex-col gap-1">
          {!inStock && <Badge variant="soldout">Stokta Yok</Badge>}
          {inStock && discount > 0 && (
            <Badge variant="discount">%{discount}</Badge>
          )}
          {inStock && isNew && discount === 0 && (
            <Badge variant="new">YENİ</Badge>
          )}
        </div>

        {/* Favori butonu (sağ üst) — büyük dokunma alanı */}
        <button
          type="button"
          onClick={handleToggleFavorite}
          className={cn(
            "absolute top-1.5 right-1.5 md:top-2 md:right-2",
            "h-9 w-9 md:h-10 md:w-10 rounded-full flex items-center justify-center",
            "bg-white/95 backdrop-blur-sm shadow-sm active:scale-90 transition-transform",
            fav ? "text-rose-500" : "text-slate-600",
          )}
          aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"}
        >
          <Heart
            className="h-4 w-4 md:h-5 md:w-5"
            fill={fav ? "currentColor" : "none"}
            strokeWidth={2.2}
          />
        </button>
      </div>

      {/* İçerik */}
      <div className="p-2.5 md:p-4">
        {/* Ad — 2 satıra clamp (mobilde uzun adlar düzgün hizalansın) */}
        <h3 className="font-medium text-slate-900 text-[13px] md:text-sm leading-snug line-clamp-2 min-h-[2.4em] group-hover:text-brand-700 transition-colors">
          {product.name}
        </h3>

        {/* Fiyat + buton */}
        <div className="mt-2 md:mt-3 flex items-end justify-between gap-2">
          <div className="flex flex-col min-w-0">
            {product.discountPrice ? (
              <>
                <span className="text-[11px] text-slate-400 line-through leading-none">
                  {formatPrice(product.price)}
                </span>
                <span className="font-display font-bold text-base md:text-lg text-brand-700 leading-tight truncate">
                  {formatPrice(product.discountPrice)}
                </span>
              </>
            ) : (
              <span className="font-display font-bold text-base md:text-lg text-slate-900 leading-tight truncate">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Sepete ekle — mobilde + desktop'ta görünür */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!inStock}
            className={cn(
              "h-9 w-9 md:h-10 md:w-10 rounded-lg flex items-center justify-center shrink-0 transition-all active:scale-90",
              inStock
                ? "bg-brand-600 text-white shadow-sm hover:bg-brand-700"
                : "bg-slate-100 text-slate-300 cursor-not-allowed",
            )}
            aria-label="Sepete ekle"
          >
            <ShoppingCart className="h-4 w-4 md:h-[18px] md:w-[18px]" />
          </button>
        </div>
      </div>
    </Link>
  );
}

/* Skeleton */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl md:rounded-2xl border border-slate-200 overflow-hidden">
      <div className="aspect-square bg-slate-100 animate-pulse" />
      <div className="p-2.5 md:p-4 space-y-2 md:space-y-3">
        <div className="h-4 bg-slate-100 rounded animate-pulse" />
        <div className="h-4 w-2/3 bg-slate-100 rounded animate-pulse" />
        <div className="h-6 w-24 bg-slate-100 rounded animate-pulse" />
      </div>
    </div>
  );
}
