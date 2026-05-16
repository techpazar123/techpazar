"use client";

/**
 * Admin - Ürünler Listesi
 *
 * Tüm ürünleri tablo olarak listeler.
 * - Ürün ekle, düzenle, sil
 * - Öne çıkanları işaretler
 * - Arama
 */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Star,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, Badge } from "@/components/ui/card";
import { Product } from "@/types";
import {
  getAllProducts,
  deleteProduct,
  resetProducts,
} from "@/lib/products-store";
import { categories } from "@/data/categories";
import { formatPrice } from "@/lib/utils";

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [hydrated, setHydrated] = useState(false);

  function refresh() {
    setProducts(getAllProducts());
  }

  useEffect(() => {
    refresh();
    setHydrated(true);
  }, []);

  function handleDelete(p: Product) {
    if (!confirm(`"${p.name}" silinsin mi? Bu işlem geri alınamaz.`)) return;
    deleteProduct(p.id);
    toast.success("Ürün silindi.");
    refresh();
  }

  function handleReset() {
    if (
      !confirm(
        "Tüm ürünler örnek verilere sıfırlansın mı? Eklediğiniz ürünler silinecek.",
      )
    )
      return;
    resetProducts();
    toast.success("Örnek veriler geri yüklendi.");
    refresh();
  }

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        categoryName(p.category).toLowerCase().includes(q),
    );
  }, [products, query]);

  return (
    <div className="space-y-6">
      {/* Başlık + aksiyonlar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-950">
            Ürünler
          </h1>
          <p className="text-slate-500 text-sm">
            Toplam {hydrated ? products.length : 0} ürün
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Örnekleri Geri Yükle
          </Button>
          <Link href="/admin/products/new">
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Yeni Ürün
            </Button>
          </Link>
        </div>
      </div>

      {/* Arama */}
      <Card className="p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün adı veya kategoriye göre ara..."
            className="pl-10"
          />
        </div>
      </Card>

      {/* Liste */}
      <Card className="overflow-hidden">
        {!hydrated ? (
          <div className="p-12 text-center text-slate-500">Yükleniyor...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <AlertCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">
              {products.length === 0
                ? "Henüz ürün eklenmemiş."
                : "Aramanızla eşleşen ürün bulunamadı."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Ürün</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium text-right">Fiyat</th>
                  <th className="px-4 py-3 font-medium text-center">Stok</th>
                  <th className="px-4 py-3 font-medium text-center">
                    Öne Çıkan
                  </th>
                  <th className="px-4 py-3 font-medium text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => {
                  const finalPrice = p.discountPrice ?? p.price;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-12 rounded-md overflow-hidden bg-slate-100 flex-shrink-0">
                            {p.images[0] && (
                              <Image
                                src={p.images[0]}
                                alt={p.name}
                                fill
                                className="object-cover"
                                sizes="48px"
                                unoptimized
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 truncate">
                              {p.name}
                            </div>
                            <div className="text-xs text-slate-500 font-mono truncate">
                              {p.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {categoryName(p.category)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="font-semibold text-slate-900">
                          {formatPrice(finalPrice)}
                        </div>
                        {p.discountPrice && (
                          <div className="text-xs text-slate-400 line-through">
                            {formatPrice(p.price)}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {p.stock === 0 ? (
                          <Badge variant="soldout">Stokta Yok</Badge>
                        ) : p.stock < 10 ? (
                          <Badge variant="discount">{p.stock} adet</Badge>
                        ) : (
                          <span className="text-slate-700">{p.stock}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {p.featured ? (
                          <Star className="h-4 w-4 text-amber-500 fill-amber-500 inline" />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <Link href={`/admin/products/${p.id}/edit`}>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Düzenle"
                            >
                              <Edit2 className="h-4 w-4 text-brand-700" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(p)}
                            aria-label="Sil"
                          >
                            <Trash2 className="h-4 w-4 text-rose-500" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
