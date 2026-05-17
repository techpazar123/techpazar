"use client";

/**
 * Admin Ürün Formu — Mobil uyumlu, dosya yükleme destekli
 *
 * Özellikler:
 *  - Bilgisayardan dosya yükleme (drag-and-drop + click)
 *  - Çoklu görsel desteği (maks. 5)
 *  - Base64 dönüştürme + boyut/tip doğrulama
 *  - Toast bildirimleri (başarı/hata)
 *  - Doğrulama: gerekli alanlar, fiyat/indirim ilişkisi
 *  - Mobilde tek sütun, sticky kaydet butonu
 */

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Save, ArrowLeft, Upload, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Product, ProductSpec, CategorySlug } from "@/types";
import { categories } from "@/data/categories";
import { createProduct, updateProduct } from "@/lib/products-store";
import {
  fileToBase64,
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from "@/lib/image-utils";

interface ProductFormProps {
  initialData?: Product;
  mode: "create" | "edit";
}

type FormState = {
  name: string;
  description: string;
  category: CategorySlug;
  price: string;
  discountPrice: string;
  stock: string;
  images: string[];
  specs: ProductSpec[];
  featured: boolean;
};

const MAX_IMAGES = 5;

function toFormState(p?: Product): FormState {
  return {
    name: p?.name ?? "",
    description: p?.description ?? "",
    category: p?.category ?? "telefon-aksesuarlari",
    price: p?.price?.toString() ?? "",
    discountPrice: p?.discountPrice?.toString() ?? "",
    stock: p?.stock?.toString() ?? "0",
    images: p?.images ? [...p.images] : [],
    specs: p?.specs?.length ? [...p.specs] : [{ label: "", value: "" }],
    featured: p?.featured ?? false,
  };
}

export function ProductForm({ initialData, mode }: ProductFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(toFormState(initialData));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  /**
   * Bilgisayardan görsel yükle — dosyaları base64'e çevirip listeye ekle.
   */
  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const remainingSlots = MAX_IMAGES - form.images.length;
    if (remainingSlots <= 0) {
      toast.error(`En fazla ${MAX_IMAGES} görsel yükleyebilirsiniz.`);
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      toast.info(`Sadece ilk ${remainingSlots} dosya yüklendi.`);
    }

    setUploading(true);
    const successes: string[] = [];
    const errors: string[] = [];

    for (const file of filesToProcess) {
      try {
        const base64 = await fileToBase64(file);
        successes.push(base64);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Bilinmeyen hata";
        errors.push(`${file.name}: ${msg}`);
      }
    }

    if (successes.length > 0) {
      update("images", [...form.images, ...successes]);
      toast.success(
        successes.length === 1
          ? "Görsel yüklendi."
          : `${successes.length} görsel yüklendi.`,
      );
    }
    if (errors.length > 0) {
      errors.forEach((e) => toast.error(e));
    }

    setUploading(false);
    // Aynı dosyayı tekrar seçebilmek için input'u sıfırla
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeImage(idx: number) {
    update(
      "images",
      form.images.filter((_, i) => i !== idx),
    );
  }

  function moveImage(idx: number, direction: -1 | 1) {
    const next = [...form.images];
    const target = idx + direction;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    update("images", next);
  }

  function updateSpec(idx: number, field: keyof ProductSpec, value: string) {
    const next = [...form.specs];
    next[idx] = { ...next[idx], [field]: value };
    update("specs", next);
  }
  function addSpec() {
    update("specs", [...form.specs, { label: "", value: "" }]);
  }
  function removeSpec(idx: number) {
    update(
      "specs",
      form.specs.filter((_, i) => i !== idx),
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Doğrulama
    if (!form.name.trim()) return toast.error("Ürün adı zorunludur.");
    if (!form.description.trim())
      return toast.error("Ürün açıklaması zorunludur.");

    const price = Number(form.price);
    if (!price || price <= 0) return toast.error("Geçerli bir fiyat girin.");

    const discount = form.discountPrice ? Number(form.discountPrice) : undefined;
    if (discount !== undefined && (discount <= 0 || discount >= price)) {
      return toast.error("İndirimli fiyat, normal fiyattan küçük olmalıdır.");
    }

    const stock = Number(form.stock);
    if (Number.isNaN(stock) || stock < 0)
      return toast.error("Stok adedi geçersiz.");

    if (form.images.length === 0) {
      return toast.error("En az bir görsel yükleyin.");
    }

    const specs = form.specs.filter(
      (s) => s.label.trim() && s.value.trim(),
    );

    setSaving(true);

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      price,
      discountPrice: discount,
      stock,
      images: form.images,
      specs,
      featured: form.featured,
    };

    try {
      if (mode === "create") {
        createProduct(payload);
        toast.success("Ürün başarıyla eklendi!");
      } else if (initialData) {
        updateProduct(initialData.id, payload);
        toast.success("Ürün güncellendi.");
      }
      // Yönlendirme — toast'un görünmesi için ufak bir gecikme
      setTimeout(() => router.push("/admin/products"), 300);
    } catch (err) {
      console.error("[ProductForm] kaydetme hatası:", err);
      const msg =
        err instanceof Error && err.name === "QuotaExceededError"
          ? "Tarayıcı depolama alanı doldu. Bazı görselleri silmeyi deneyin."
          : "Ürün kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.";
      toast.error(msg);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 pb-20 md:pb-0">
      {/* Başlık + masaüstü kaydet butonu */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-brand-900 mb-1.5 md:mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Ürünlere dön
          </Link>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-brand-950">
            {mode === "create" ? "Yeni Ürün Ekle" : "Ürünü Düzenle"}
          </h1>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={saving || uploading}
          className="hidden md:inline-flex"
        >
          <Save className="h-4 w-4 mr-2" />
          {saving
            ? "Kaydediliyor..."
            : mode === "create"
            ? "Ürünü Kaydet"
            : "Değişiklikleri Kaydet"}
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {/* SOL: Temel bilgiler + görseller + özellikler */}
        <div className="md:col-span-2 space-y-4 md:space-y-6">
          <Card className="p-4 md:p-6">
            <h2 className="font-semibold text-brand-950 mb-4">
              Genel Bilgiler
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="mb-1.5 inline-block">
                  Ürün Adı *
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Örn: Bluetooth Kulaklık Pro"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description" className="mb-1.5 inline-block">
                  Açıklama *
                </Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Ürünün detaylı açıklaması..."
                  rows={5}
                  required
                />
              </div>

              <div>
                <Label htmlFor="category" className="mb-1.5 inline-block">
                  Kategori *
                </Label>
                <Select
                  id="category"
                  value={form.category}
                  onChange={(e) =>
                    update("category", e.target.value as CategorySlug)
                  }
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </Card>

          {/* Görseller */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="font-semibold text-brand-950">
                Ürün Görselleri{" "}
                <span className="text-xs font-normal text-slate-500">
                  ({form.images.length}/{MAX_IMAGES})
                </span>
              </h2>
            </div>

            <p className="text-xs text-slate-500 mb-3">
              Bilgisayarınızdan görsel seçin. İlk görsel ana görsel olarak
              kullanılır. JPG, PNG, WEBP veya GIF, en fazla{" "}
              {(MAX_IMAGE_SIZE / 1024 / 1024).toFixed(1)} MB.
            </p>

            {/* Yükleme alanı */}
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(",")}
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading || form.images.length >= MAX_IMAGES}
              className="w-full border-2 border-dashed border-slate-300 hover:border-brand-400 hover:bg-brand-50/30 active:bg-brand-50 rounded-xl p-6 md:p-8 transition-colors flex flex-col items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="h-12 w-12 rounded-full bg-brand-100 flex items-center justify-center">
                {uploading ? (
                  <div className="h-5 w-5 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Upload className="h-5 w-5 text-brand-700" />
                )}
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-900">
                  {uploading
                    ? "Yükleniyor..."
                    : form.images.length >= MAX_IMAGES
                    ? "Maksimum görsele ulaşıldı"
                    : "Görsel seçmek için tıklayın"}
                </p>
                {!uploading && form.images.length < MAX_IMAGES && (
                  <p className="text-xs text-slate-500 mt-0.5">
                    Birden fazla dosya seçebilirsiniz
                  </p>
                )}
              </div>
            </button>

            {/* Yüklenen görseller */}
            {form.images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-3">
                {form.images.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative group aspect-square rounded-lg overflow-hidden border border-slate-200 bg-slate-50"
                  >
                    {/* Ana görsel rozeti */}
                    {idx === 0 && (
                      <div className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 bg-brand-600 text-white text-[10px] font-bold rounded">
                        ANA
                      </div>
                    )}

                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`Görsel ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Hatalı görsel için placeholder
                        (e.target as HTMLImageElement).style.opacity = "0.3";
                      }}
                    />

                    {/* Sil butonu — hep görünür, dokunma alanı geniş */}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-rose-500 text-white shadow-md flex items-center justify-center active:scale-90 transition-transform"
                      aria-label="Görseli sil"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>

                    {/* Sıra değiştir (sadece desktop hover) */}
                    {form.images.length > 1 && (
                      <div className="absolute bottom-1.5 left-1.5 right-1.5 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => moveImage(idx, -1)}
                          disabled={idx === 0}
                          className="flex-1 px-1.5 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white"
                        >
                          ← Sol
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(idx, 1)}
                          disabled={idx === form.images.length - 1}
                          className="flex-1 px-1.5 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white"
                        >
                          Sağ →
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {form.images.length === 0 && (
              <div className="mt-4 flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                <ImageIcon className="h-4 w-4 flex-shrink-0" />
                <span>
                  En az bir görsel yüklemeniz gerekir. Görsel yüklenmezse
                  müşteriye varsayılan görsel gösterilir.
                </span>
              </div>
            )}
          </Card>

          {/* Teknik özellikler */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="font-semibold text-brand-950">
                Teknik Özellikler
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addSpec}
              >
                <Plus className="h-4 w-4 mr-1" />
                Ekle
              </Button>
            </div>
            <div className="space-y-2">
              {form.specs.map((spec, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-2">
                  <Input
                    value={spec.label}
                    onChange={(e) =>
                      updateSpec(idx, "label", e.target.value)
                    }
                    placeholder="Özellik (örn: Bağlantı)"
                    className="flex-1"
                  />
                  <div className="flex gap-2">
                    <Input
                      value={spec.value}
                      onChange={(e) =>
                        updateSpec(idx, "value", e.target.value)
                      }
                      placeholder="Değer (örn: Bluetooth 5.3)"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSpec(idx)}
                      aria-label="Özelliği sil"
                      className="flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Boş bırakılan özellikler kaydedilmez.
            </p>
          </Card>
        </div>

        {/* SAĞ: Fiyat + stok + öne çıkar */}
        <div className="space-y-4 md:space-y-6">
          <Card className="p-4 md:p-6">
            <h2 className="font-semibold text-brand-950 mb-4">Fiyat & Stok</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="price" className="mb-1.5 inline-block">
                  Fiyat (₺) *
                </Label>
                <Input
                  id="price"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  placeholder="1999"
                  required
                />
              </div>
              <div>
                <Label
                  htmlFor="discountPrice"
                  className="mb-1.5 inline-block"
                >
                  İndirimli Fiyat (₺)
                </Label>
                <Input
                  id="discountPrice"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={form.discountPrice}
                  onChange={(e) => update("discountPrice", e.target.value)}
                  placeholder="(opsiyonel)"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Doluysa, normal fiyatın üzeri çizilerek gösterilir.
                </p>
              </div>
              <div>
                <Label htmlFor="stock" className="mb-1.5 inline-block">
                  Stok Adedi *
                </Label>
                <Input
                  id="stock"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => update("stock", e.target.value)}
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  0 girilirse &quot;Stokta Yok&quot; etiketi gösterilir.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 md:p-6">
            <h2 className="font-semibold text-brand-950 mb-3">Görünürlük</h2>
            <label className="flex items-start gap-3 cursor-pointer p-2 -m-2 rounded-lg active:bg-slate-50">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => update("featured", e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
              />
              <div>
                <div className="font-medium text-slate-900">Öne Çıkar</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Ana sayfadaki &quot;Öne Çıkan Ürünler&quot; bölümünde
                  gösterilir.
                </div>
              </div>
            </label>
          </Card>
        </div>
      </div>

      {/* Mobil sticky kaydet butonu */}
      <div
        className="md:hidden fixed left-0 right-0 bottom-0 z-30 bg-white border-t border-slate-200 p-3"
        style={{
          paddingBottom: "calc(0.75rem + var(--safe-bottom))",
          boxShadow: "0 -4px 16px rgba(0, 0, 0, 0.06)",
        }}
      >
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={saving || uploading}
          className="w-full"
        >
          <Save className="h-4 w-4 mr-2" />
          {saving
            ? "Kaydediliyor..."
            : mode === "create"
            ? "Ürünü Kaydet"
            : "Değişiklikleri Kaydet"}
        </Button>
      </div>
    </form>
  );
}
