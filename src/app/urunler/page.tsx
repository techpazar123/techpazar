"use client";

/**
 * Ürünler Sayfası — Mobile-first
 *
 * Mobilde:
 *  - Üstte yatay kaydırılabilir kategori "chip"leri (Shopier benzeri)
 *  - Filtre/Sırala butonları sticky (kategori chip'lerinin altında)
 *  - Filtreler bottom-sheet drawer'da açılır
 *  - 2 sütunlu ürün grid
 *
 * Desktop'ta:
 *  - Sol sidebar filtreler + ürün grid
 */

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import {
  ProductCard,
  ProductCardSkeleton,
} from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/card";
import { getAllProducts } from "@/lib/products-store";
import { categories, getCategoryBySlug } from "@/data/categories";
import { Product } from "@/types";
import { cn } from "@/lib/utils";

type SortKey = "newest" | "price-asc" | "price-desc";

function ProductsPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("kategori") ?? "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortKey>("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  useEffect(() => {
    setProducts(getAllProducts());
    setLoading(false);
  }, []);

  // URL parametreleri değiştiğinde state'i güncelle
  useEffect(() => {
    setCategory(searchParams.get("kategori") ?? "all");
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  // Body scroll kilidi (drawer açıkken)
  useEffect(() => {
    const locked = filtersOpen || sortOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen, sortOpen]);

  // Filtreleme + sıralama
  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    if (!isNaN(min)) {
      list = list.filter((p) => (p.discountPrice ?? p.price) >= min);
    }
    if (!isNaN(max)) {
      list = list.filter((p) => (p.discountPrice ?? p.price) <= max);
    }

    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) =>
            (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price),
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) =>
            (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price),
        );
        break;
      case "newest":
      default:
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }

    return list;
  }, [products, category, query, sort, minPrice, maxPrice]);

  const activeCategory = getCategoryBySlug(category);
  const hasActiveFilters = category !== "all" || query || minPrice || maxPrice;

  function resetFilters() {
    setCategory("all");
    setQuery("");
    setMinPrice("");
    setMaxPrice("");
    router.push("/urunler");
  }

  const sortLabel: Record<SortKey, string> = {
    newest: "Yeniler önce",
    "price-asc": "Ucuzdan pahalıya",
    "price-desc": "Pahalıdan ucuza",
  };

  return (
    <SiteShell>
      {/* Sayfa başlığı */}
      <div className="bg-white border-b border-slate-100">
        <div className="container py-4 md:py-8 lg:py-10">
          <p className="text-xs md:text-sm text-slate-500 mb-1">
            Anasayfa /{" "}
            <span className="text-slate-900 font-medium">
              {activeCategory?.name ?? "Tüm Ürünler"}
            </span>
          </p>
          <h1 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
            {activeCategory?.name ?? "Tüm Ürünler"}
          </h1>
          <p className="text-slate-500 mt-1 text-xs md:text-sm">
            {filtered.length} ürün bulundu
          </p>
        </div>
      </div>

      {/* Mobil: yatay kategori chip'leri */}
      <div className="lg:hidden sticky top-14 z-20 bg-white border-b border-slate-100">
        <div
          className="flex gap-2 px-4 py-2.5 overflow-x-auto no-scrollbar snap-x-mandatory"
          aria-label="Kategoriler"
        >
          <CategoryChip
            active={category === "all"}
            onClick={() => setCategory("all")}
          >
            Tümü
          </CategoryChip>
          {categories.map((cat) => (
            <CategoryChip
              key={cat.slug}
              active={category === cat.slug}
              onClick={() => setCategory(cat.slug)}
            >
              {cat.name}
            </CategoryChip>
          ))}
        </div>
        {/* Filtre + sırala butonları */}
        <div className="flex items-stretch border-t border-slate-100">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-slate-700 active:bg-slate-50"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtrele
            {hasActiveFilters && (
              <span className="ml-1 h-5 min-w-5 px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                •
              </span>
            )}
          </button>
          <div className="w-px bg-slate-100" />
          <button
            type="button"
            onClick={() => setSortOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-slate-700 active:bg-slate-50"
          >
            <ArrowUpDown className="h-4 w-4" />
            <span className="truncate">{sortLabel[sort]}</span>
          </button>
        </div>
      </div>

      <div className="container py-4 md:py-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
          {/* Sidebar filtreler (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="hidden lg:flex items-center justify-between">
                <Label className="text-sm shrink-0">Sırala:</Label>
                <Select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="w-full ml-2"
                >
                  <option value="newest">Yeniler önce</option>
                  <option value="price-asc">Ucuzdan pahalıya</option>
                  <option value="price-desc">Pahalıdan ucuza</option>
                </Select>
              </div>
              <FilterPanel
                query={query}
                setQuery={setQuery}
                category={category}
                setCategory={setCategory}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                onReset={resetFilters}
                hasActiveFilters={!!hasActiveFilters}
              />
            </div>
          </aside>

          {/* Ürün grid */}
          <div>
            {/* Aktif filtre etiketleri */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-4 md:mb-6">
                <span className="text-xs md:text-sm text-slate-600">
                  Filtreler:
                </span>
                {query && (
                  <Chip onRemove={() => setQuery("")}>&quot;{query}&quot;</Chip>
                )}
                {activeCategory && (
                  <Chip onRemove={() => setCategory("all")}>
                    {activeCategory.name}
                  </Chip>
                )}
                {(minPrice || maxPrice) && (
                  <Chip
                    onRemove={() => {
                      setMinPrice("");
                      setMaxPrice("");
                    }}
                  >
                    {minPrice || "0"} - {maxPrice || "∞"} ₺
                  </Chip>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-rose-600 active:text-rose-700 ml-1"
                >
                  Tümünü temizle
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12 md:py-16 bg-white rounded-2xl border border-slate-200">
                <Search className="h-10 w-10 md:h-12 md:w-12 text-slate-300 mx-auto mb-3" />
                <h3 className="font-display text-lg md:text-xl font-bold text-slate-900">
                  Sonuç bulunamadı
                </h3>
                <p className="text-slate-500 mt-2 max-w-sm mx-auto text-xs md:text-sm px-4">
                  Aradığınız kriterlere uygun ürün bulunamadı. Filtreleri
                  değiştirerek tekrar deneyebilirsiniz.
                </p>
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={resetFilters}
                >
                  Filtreleri Temizle
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobil Filtre Drawer */}
      {filtersOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-slate-900/50 animate-fade-in lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="lg:hidden fixed inset-y-0 right-0 z-50 w-[88%] max-w-sm bg-white shadow-2xl flex flex-col animate-slide-in">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-base">
                Filtrele
              </h3>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="touch-target flex items-center justify-center rounded-lg active:bg-slate-100"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterPanel
                query={query}
                setQuery={setQuery}
                category={category}
                setCategory={setCategory}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                onReset={resetFilters}
                hasActiveFilters={!!hasActiveFilters}
              />
            </div>
            <div
              className="p-4 border-t border-slate-100 bg-white grid grid-cols-2 gap-3"
              style={{ paddingBottom: "calc(1rem + var(--safe-bottom))" }}
            >
              <Button variant="outline" size="lg" onClick={resetFilters}>
                Temizle
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setFiltersOpen(false)}
              >
                Uygula ({filtered.length})
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Mobil Sırala Bottom Sheet */}
      {sortOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-slate-900/50 animate-fade-in lg:hidden"
            onClick={() => setSortOpen(false)}
          />
          <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900 text-base">Sırala</h3>
              <button
                type="button"
                onClick={() => setSortOpen(false)}
                className="touch-target flex items-center justify-center rounded-lg active:bg-slate-100"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              className="p-2"
              style={{ paddingBottom: "calc(0.5rem + var(--safe-bottom))" }}
            >
              {(Object.keys(sortLabel) as SortKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSort(key);
                    setSortOpen(false);
                  }}
                  className={cn(
                    "w-full px-4 py-3.5 rounded-xl flex items-center justify-between text-left",
                    sort === key
                      ? "bg-brand-50 text-brand-700 font-semibold"
                      : "active:bg-slate-50 text-slate-700",
                  )}
                >
                  <span>{sortLabel[key]}</span>
                  {sort === key && (
                    <span className="h-2 w-2 rounded-full bg-brand-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </SiteShell>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <SiteShell>
          <div className="container py-8">Yükleniyor...</div>
        </SiteShell>
      }
    >
      <ProductsPageInner />
    </Suspense>
  );
}

// ───────── Yardımcı bileşenler ─────────

function CategoryChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "snap-start px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0",
        active
          ? "bg-brand-950 text-white"
          : "bg-slate-100 text-slate-700 active:bg-slate-200",
      )}
    >
      {children}
    </button>
  );
}

function Chip({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-xs text-slate-700 active:bg-slate-200"
    >
      {children}
      <X className="h-3 w-3" />
    </button>
  );
}

interface FilterPanelProps {
  query: string;
  setQuery: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  minPrice: string;
  setMinPrice: (v: string) => void;
  maxPrice: string;
  setMaxPrice: (v: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

function FilterPanel({
  query,
  setQuery,
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  onReset,
  hasActiveFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      {/* Arama */}
      <div>
        <Label className="mb-2 inline-block">Arama</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün adı..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Kategori */}
      <div>
        <Label className="mb-2 inline-block">Kategori</Label>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors",
              category === "all"
                ? "bg-brand-50 text-brand-700 font-medium"
                : "active:bg-slate-50 text-slate-700",
            )}
          >
            Tüm Kategoriler
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={cn(
                "w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors",
                category === cat.slug
                  ? "bg-brand-50 text-brand-700 font-medium"
                  : "active:bg-slate-50 text-slate-700",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Fiyat */}
      <div>
        <Label className="mb-2 inline-block">Fiyat aralığı (₺)</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            inputMode="numeric"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <span className="text-slate-400">-</span>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full hidden lg:flex"
          onClick={onReset}
        >
          Filtreleri Temizle
        </Button>
      )}
    </div>
  );
}
