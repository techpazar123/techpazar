"use client";

/**
 * Ürün Detay — Mobile-first
 *
 * Mobilde:
 *  - Tam genişlikte ana görsel (swipeable galeri görsel olarak)
 *  - Aşağıda küçük thumbnail satırı
 *  - Tek sütun düzeni
 *  - Sticky alt CTA: fiyat + "Sepete Ekle" + "Hemen Al" butonları
 *
 * Desktop'ta:
 *  - 2 sütun: galeri | bilgi paneli
 */

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  Heart,
  MessageCircle,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  Check,
  ChevronRight,
  Zap,
} from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import {
  getProductBySlug,
  getSimilarProducts,
} from "@/lib/products-store";
import { Product } from "@/types";
import {
  calculateDiscount,
  formatPrice,
  whatsappLink,
  cn,
} from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { getCategoryBySlug } from "@/data/categories";
import { siteConfig } from "@/lib/config";
import {
  sanitizeImages,
  DEFAULT_PRODUCT_IMAGE,
} from "@/lib/image-utils";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.id as string;

  const [product, setProduct] = useState<Product | null | undefined>(undefined);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const p = getProductBySlug(slug);
    setProduct(p ?? null);
    if (p) setSimilar(getSimilarProducts(p, 4));
  }, [slug]);

  // 404
  if (product === null) {
    return (
      <SiteShell>
        <div className="container py-16 md:py-24 text-center">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
            Ürün bulunamadı
          </h1>
          <p className="text-slate-600 mt-3 text-sm md:text-base">
            Aradığınız ürün artık satışta olmayabilir.
          </p>
          <Button
            size="lg"
            variant="primary"
            className="mt-6"
            onClick={() => router.push("/urunler")}
          >
            Ürünlere Dön
          </Button>
        </div>
      </SiteShell>
    );
  }

  // Yükleniyor
  if (product === undefined) {
    return (
      <SiteShell>
        <div className="container py-4 md:py-12">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 animate-pulse">
            <div className="aspect-square bg-slate-100 rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 bg-slate-100 rounded w-3/4" />
              <div className="h-6 bg-slate-100 rounded w-1/3" />
              <div className="h-24 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
      </SiteShell>
    );
  }

  const discount = calculateDiscount(product.price, product.discountPrice);
  const finalPrice = product.discountPrice ?? product.price;
  const inStock = product.stock > 0;
  const fav = isFavorite(product.id);
  const category = getCategoryBySlug(product.category);

  // Görsel listesi — boşsa varsayılan placeholder eklenir
  const safeImages = sanitizeImages(product.images);
  const currentImage = safeImages[activeImage] ?? DEFAULT_PRODUCT_IMAGE;

  function handleAddToCart() {
    if (!product || !inStock) return;
    addItem(product, quantity);
    toast.success("Sepete eklendi", {
      description: `${product.name} (${quantity} adet)`,
    });
  }

  function handleBuyNow() {
    if (!product || !inStock) return;
    addItem(product, quantity);
    router.push("/sepet");
  }

  function handleToggleFav() {
    if (!product) return;
    toggleFavorite(product.id);
    toast(fav ? "Favorilerden çıkarıldı" : "Favorilere eklendi");
  }

  return (
    <SiteShell extraBottomPadding>
      {/* Breadcrumb — mobilde kompakt */}
      <div className="bg-white border-b border-slate-100">
        <div className="container py-2.5 md:py-3 flex items-center gap-1.5 text-[11px] md:text-xs text-slate-500 overflow-x-auto whitespace-nowrap no-scrollbar">
          <Link href="/" className="hover:text-brand-700 shrink-0">
            Ana Sayfa
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href="/urunler" className="hover:text-brand-700 shrink-0">
            Ürünler
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          {category && (
            <>
              <Link
                href={`/urunler?kategori=${category.slug}`}
                className="hover:text-brand-700 shrink-0"
              >
                {category.name}
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" />
            </>
          )}
          <span className="text-slate-900 font-medium truncate">
            {product.name}
          </span>
        </div>
      </div>

      <div className="container py-4 md:py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
          {/* ───── Galeri ───── */}
          <div className="space-y-3">
            <div className="relative aspect-square bg-white rounded-xl md:rounded-2xl overflow-hidden border border-slate-200">
              {currentImage.startsWith("data:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentImage}
                  alt={product.name}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover",
                    !inStock && "grayscale opacity-70",
                  )}
                />
              ) : (
                <Image
                  src={currentImage}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={cn(
                    "object-cover",
                    !inStock && "grayscale opacity-70",
                  )}
                />
              )}
              <div className="absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-1.5">
                {!inStock && <Badge variant="soldout">Stokta Yok</Badge>}
                {inStock && discount > 0 && (
                  <Badge variant="discount">%{discount} İNDİRİM</Badge>
                )}
              </div>
              {/* Sağ üstte favori (mobilde de kolay) */}
              <button
                type="button"
                onClick={handleToggleFav}
                className={cn(
                  "absolute top-3 right-3 md:top-4 md:right-4 h-10 w-10 rounded-full bg-white/95 backdrop-blur-sm shadow flex items-center justify-center active:scale-90 transition-transform",
                  fav ? "text-rose-500" : "text-slate-700",
                )}
                aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"}
              >
                <Heart
                  className="h-5 w-5"
                  fill={fav ? "currentColor" : "none"}
                  strokeWidth={2.2}
                />
              </button>
            </div>

            {/* Thumbnail satırı — yatay scroll mobilde */}
            {safeImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {safeImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "relative h-16 w-16 md:h-20 md:w-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all",
                      activeImage === i
                        ? "border-brand-600 ring-2 ring-brand-100"
                        : "border-slate-200 active:border-slate-300",
                    )}
                    aria-label={`Görsel ${i + 1}`}
                  >
                    {img.startsWith("data:") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt={`${product.name} - ${i + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={img}
                        alt={`${product.name} - ${i + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ───── Bilgi paneli ───── */}
          <div className="space-y-4 md:space-y-6">
            <div>
              {category && (
                <Link
                  href={`/urunler?kategori=${category.slug}`}
                  className="text-[11px] md:text-xs font-medium text-brand-700 uppercase tracking-wide hover:underline"
                >
                  {category.name}
                </Link>
              )}
              <h1 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mt-1.5 leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Fiyat */}
            <div className="py-3 md:py-4 border-y border-slate-100">
              <div className="flex items-end gap-3 flex-wrap">
                <span className="font-display text-3xl md:text-4xl font-bold text-brand-700 leading-none">
                  {formatPrice(finalPrice)}
                </span>
                {product.discountPrice && (
                  <>
                    <span className="text-base md:text-xl text-slate-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                    <Badge variant="discount">%{discount} indirim</Badge>
                  </>
                )}
              </div>
              {product.discountPrice && (
                <p className="text-xs text-emerald-700 mt-2 flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5" />
                  Bu indirim sınırlı süre için geçerlidir!
                </p>
              )}
            </div>

            {/* Stok */}
            <div className="flex items-center gap-2 text-sm">
              {inStock ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-emerald-700 font-medium">
                    Stokta var
                  </span>
                  <span className="text-slate-500">
                    · {product.stock} adet mevcut
                  </span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  <span className="text-rose-700 font-medium">Stokta yok</span>
                </>
              )}
            </div>

            {/* Açıklama */}
            <div>
              <h3 className="font-display font-bold text-slate-900 text-base md:text-lg mb-2">
                Ürün Açıklaması
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {product.description}
              </p>
            </div>

            {/* Adet seçici + Sepete ekle (desktop) */}
            {inStock && (
              <div className="flex items-center gap-4">
                <span className="font-medium text-sm text-slate-700">
                  Adet:
                </span>
                <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-11 w-11 flex items-center justify-center active:bg-slate-100"
                    aria-label="Azalt"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    className="h-11 w-11 flex items-center justify-center active:bg-slate-100"
                    aria-label="Arttır"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Desktop butonlar — mobilde sticky CTA olduğu için gizli */}
            <div className="hidden md:block space-y-3">
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  size="xl"
                  variant="primary"
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={!inStock}
                >
                  <ShoppingCart className="h-5 w-5 mr-1" />
                  Sepete Ekle
                </Button>
                <Button
                  size="xl"
                  variant="default"
                  className="flex-1"
                  onClick={handleBuyNow}
                  disabled={!inStock}
                >
                  Hemen Satın Al
                </Button>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={handleToggleFav}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4 mr-1",
                      fav && "text-rose-500 fill-rose-500",
                    )}
                  />
                  {fav ? "Favorilerde" : "Favorilere Ekle"}
                </Button>
                <a
                  href={whatsappLink(
                    siteConfig.contact.whatsapp,
                    `Merhaba, "${product.name}" ürünü hakkında bilgi almak istiyorum.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" size="lg" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    WhatsApp&apos;tan Sor
                  </Button>
                </a>
              </div>
            </div>

            {/* Mobil için yardımcı butonlar (sticky CTA dışında) */}
            <div className="md:hidden flex gap-2">
              <Button
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={handleToggleFav}
              >
                <Heart
                  className={cn(
                    "h-4 w-4 mr-1",
                    fav && "text-rose-500 fill-rose-500",
                  )}
                />
                {fav ? "Favorilerde" : "Favori"}
              </Button>
              <a
                href={whatsappLink(
                  siteConfig.contact.whatsapp,
                  `Merhaba, "${product.name}" ürünü hakkında bilgi almak istiyorum.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="whatsapp" size="lg" className="w-full">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  WhatsApp
                </Button>
              </a>
            </div>

            {/* Mini avantajlar */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100">
              <TrustItem icon={Truck} label="Aynı gün kargo" />
              <TrustItem icon={ShieldCheck} label="Güvenli ödeme" />
              <TrustItem icon={RotateCcw} label="14 gün iade" />
            </div>
          </div>
        </div>

        {/* Teknik özellikler */}
        {product.specs.length > 0 && (
          <section className="mt-10 md:mt-16">
            <h2 className="font-display text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">
              Teknik Özellikler
            </h2>
            <div className="bg-white rounded-xl md:rounded-2xl border border-slate-200 overflow-hidden">
              <dl className="divide-y divide-slate-100">
                {product.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-2 px-4 md:px-6 py-3 md:py-3.5"
                  >
                    <dt className="text-xs md:text-sm font-medium text-slate-600 flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-600 flex-shrink-0" />
                      <span className="truncate">{spec.label}</span>
                    </dt>
                    <dd className="text-xs md:text-sm font-semibold text-slate-900 text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Benzer ürünler */}
        {similar.length > 0 && (
          <section className="mt-10 md:mt-16">
            <div className="flex items-end justify-between mb-4 md:mb-6">
              <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                Benzer Ürünler
              </h2>
              <Link
                href={`/urunler?kategori=${product.category}`}
                className="text-xs md:text-sm font-medium text-brand-700 active:text-brand-900"
              >
                Tümü →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {similar.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobil Sticky CTA */}
      <div
        className="md:hidden sticky-bottom-cta"
        style={{ bottom: "var(--bottom-nav-h)" }}
      >
        <div className="flex items-center gap-2">
          {/* Adet seçici (kompakt) */}
          {inStock && (
            <div className="inline-flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden flex-shrink-0">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-11 w-9 flex items-center justify-center active:bg-slate-200"
                aria-label="Azalt"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center font-semibold text-sm tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="h-11 w-9 flex items-center justify-center active:bg-slate-200"
                aria-label="Arttır"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <Button
            size="lg"
            variant="primary"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            {inStock ? "Sepete Ekle" : "Stokta Yok"}
          </Button>
          <Button
            size="lg"
            variant="default"
            className="flex-1"
            onClick={handleBuyNow}
            disabled={!inStock}
          >
            Hemen Al
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}

function TrustItem({
  icon: Icon,
  label,
}: {
  icon: typeof Truck;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center text-center p-2 md:p-3 rounded-lg">
      <Icon className="h-5 w-5 text-brand-600 mb-1" />
      <span className="text-[10px] md:text-xs text-slate-600 font-medium leading-tight">
        {label}
      </span>
    </div>
  );
}
