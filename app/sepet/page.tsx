"use client";

/**
 * Sepet — Mobile-first
 *
 * Mobilde:
 *  - Üstte başlık + ürün sayısı
 *  - Liste: kompakt ürün kartları, büyük adet/sil butonları
 *  - Ücretsiz kargo barı (progress göstergesi)
 *  - Ödeme özeti
 *  - ALT: Sticky CTA çubuğu (toplam fiyat + "Satın Al" butonu)
 *
 * Desktop'ta:
 *  - 2 sütunlu grid: ürünler + sticky sağ panel (klasik özet)
 */

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { getProductImage } from "@/lib/image-utils";

const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_FEE = 49.9;

export default function CartPage() {
  const router = useRouter();
  const {
    itemsWithProduct,
    totalItems,
    totalPrice,
    updateQuantity,
    removeItem,
  } = useCart();

  const shipping =
    totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0
      ? 0
      : SHIPPING_FEE;
  const grandTotal = totalPrice + shipping;
  const freeShippingRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - totalPrice,
  );
  const freeShippingProgress = Math.min(
    100,
    (totalPrice / FREE_SHIPPING_THRESHOLD) * 100,
  );

  // Boş sepet
  if (itemsWithProduct.length === 0) {
    return (
      <SiteShell>
        <div className="container py-12 md:py-24">
          <div className="max-w-md mx-auto text-center">
            <div className="h-20 w-20 md:h-24 md:w-24 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-5">
              <ShoppingBag className="h-10 w-10 md:h-12 md:w-12 text-slate-400" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
              Sepetiniz boş
            </h1>
            <p className="text-slate-600 mt-2 text-sm md:text-base">
              Hemen alışverişe başlayın ve en yeni teknolojik ürünleri
              keşfedin.
            </p>
            <Link href="/urunler" className="inline-block mt-6">
              <Button size="xl" variant="primary">
                Alışverişe Başla
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell extraBottomPadding>
      <div className="container py-4 md:py-8 lg:py-12">
        {/* Başlık */}
        <div className="mb-4 md:mb-8">
          <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
            Sepetim
          </h1>
          <p className="text-slate-500 text-sm mt-1">{totalItems} ürün</p>
        </div>

        {/* Ücretsiz kargo progress (mobilde de görünür) */}
        {shipping > 0 && (
          <div className="mb-4 md:mb-6 bg-amber-50 border border-amber-200 rounded-xl p-3 md:p-4">
            <div className="flex items-start gap-2.5 mb-2">
              <Truck className="h-4 w-4 md:h-5 md:w-5 text-amber-700 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-900">
                Ücretsiz kargo için{" "}
                <strong>{formatPrice(freeShippingRemaining)}</strong> daha
                eklemeniz yeterli!
              </p>
            </div>
            <div className="h-1.5 bg-amber-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-600 rounded-full transition-all"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}
        {shipping === 0 && totalPrice > 0 && (
          <div className="mb-4 md:mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-3 md:p-4 flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
            <p className="text-sm text-emerald-900 font-medium">
              Tebrikler! Kargonuz ücretsiz.
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_380px] gap-6 lg:gap-8">
          {/* Ürün listesi */}
          <div className="space-y-3">
            {itemsWithProduct.map((item) => {
              const price = item.product.discountPrice ?? item.product.price;
              const subtotal = price * item.quantity;
              const canIncrease = item.quantity < item.product.stock;
              return (
                <div
                  key={item.productId}
                  className="bg-white rounded-xl md:rounded-2xl border border-slate-200 p-3 md:p-4 flex gap-3 md:gap-4"
                >
                  {/* Resim */}
                  <Link
                    href={`/urun/${item.product.slug}`}
                    className="relative h-20 w-20 md:h-28 md:w-28 shrink-0 rounded-lg overflow-hidden bg-slate-50"
                  >
                    <Image
                      src={getProductImage(item.product.images)}
                      alt={item.product.name}
                      fill
                      sizes="(max-width: 768px) 80px, 120px"
                      className="object-cover"
                    />
                  </Link>

                  {/* İçerik */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/urun/${item.product.slug}`}
                        className="font-medium text-slate-900 hover:text-brand-700 line-clamp-2 text-sm md:text-base leading-snug"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="h-8 w-8 -mt-1 -mr-1 flex items-center justify-center rounded-lg text-slate-400 active:text-rose-600 active:bg-rose-50 shrink-0"
                        aria-label="Ürünü sil"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-display font-bold text-brand-700 text-sm md:text-base">
                        {formatPrice(price)}
                      </span>
                      {item.product.discountPrice && (
                        <span className="text-[11px] md:text-xs text-slate-400 line-through">
                          {formatPrice(item.product.price)}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto pt-2.5 md:pt-3 flex items-center justify-between gap-2">
                      {/* Adet kontrolü — büyük dokunma alanı */}
                      <div className="inline-flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="h-10 w-10 md:h-9 md:w-9 flex items-center justify-center active:bg-slate-200"
                          aria-label="Azalt"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 md:w-9 text-center font-semibold text-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          disabled={!canIncrease}
                          className="h-10 w-10 md:h-9 md:w-9 flex items-center justify-center active:bg-slate-200 disabled:opacity-30"
                          aria-label="Arttır"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] md:text-xs text-slate-500 leading-none">
                          Ara toplam
                        </p>
                        <p className="font-display font-bold text-slate-900 text-sm md:text-base mt-0.5">
                          {formatPrice(subtotal)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sağ panel — desktop'ta sticky özet */}
          <div className="hidden lg:block">
            <div className="lg:sticky lg:top-28 bg-white rounded-2xl border border-slate-200 p-6 shadow-card">
              <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
                Sipariş Özeti
              </h2>

              <dl className="space-y-3 pb-4 border-b border-slate-100">
                <div className="flex justify-between text-sm">
                  <dt className="text-slate-600">
                    Ara toplam ({totalItems} ürün)
                  </dt>
                  <dd className="font-medium text-slate-900">
                    {formatPrice(totalPrice)}
                  </dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-slate-600">Kargo</dt>
                  <dd className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-emerald-600">Ücretsiz</span>
                    ) : (
                      <span className="text-slate-900">
                        {formatPrice(shipping)}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="py-4 flex justify-between items-baseline">
                <span className="font-semibold text-slate-900">Toplam</span>
                <span className="font-display text-2xl font-bold text-brand-700">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <Button
                size="xl"
                variant="primary"
                className="w-full"
                onClick={() => router.push("/odeme")}
              >
                Satın Al
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>

              <div className="mt-5 pt-5 border-t border-slate-100 space-y-2.5">
                <TrustLine icon={ShieldCheck} color="emerald">
                  SSL ile güvenli ödeme
                </TrustLine>
                <TrustLine icon={Truck} color="brand">
                  Aynı gün kargo, 1-3 iş günü teslim
                </TrustLine>
                <TrustLine icon={Tag} color="rose">
                  14 gün koşulsuz iade
                </TrustLine>
              </div>
            </div>
          </div>

          {/* Mobil özet kart — sticky CTA'nın üstünde detayları gösterir */}
          <div className="lg:hidden bg-white rounded-xl border border-slate-200 p-4">
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Ara toplam</dt>
                <dd className="font-medium text-slate-900">
                  {formatPrice(totalPrice)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Kargo</dt>
                <dd className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-emerald-600">Ücretsiz</span>
                  ) : (
                    <span className="text-slate-900">
                      {formatPrice(shipping)}
                    </span>
                  )}
                </dd>
              </div>
            </dl>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              SSL korumalı, güvenli ödeme
            </div>
          </div>
        </div>
      </div>

      {/* Mobilde sticky alt CTA */}
      <div className="lg:hidden sticky-bottom-cta" style={{ bottom: "var(--bottom-nav-h)" }}>
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-slate-500 leading-none">
              Toplam ({totalItems} ürün)
            </p>
            <p className="font-display font-bold text-xl text-brand-700 leading-tight mt-0.5">
              {formatPrice(grandTotal)}
            </p>
          </div>
          <Button
            size="xl"
            variant="primary"
            onClick={() => router.push("/odeme")}
            className="flex-shrink-0"
          >
            Satın Al
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}

function TrustLine({
  icon: Icon,
  color,
  children,
}: {
  icon: typeof ShieldCheck;
  color: "emerald" | "brand" | "rose";
  children: React.ReactNode;
}) {
  const colorClasses = {
    emerald: "text-emerald-600",
    brand: "text-brand-600",
    rose: "text-rose-600",
  };
  return (
    <div className="flex items-center gap-2 text-xs text-slate-600">
      <Icon className={`h-4 w-4 ${colorClasses[color]}`} />
      <span>{children}</span>
    </div>
  );
}
