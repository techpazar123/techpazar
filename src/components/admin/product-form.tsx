"use client";

/**
 * Admin Ürün Formu
 *
 * Hem "Yeni Ürün" hem "Ürün Düzenle" sayfalarında kullanılan form bileşeni.
 * - initialData verilirse: edit modu
 * - Verilmezse: create modu
 */

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Product, ProductSpec, CategorySlug } from "@/types";
import { categories } from "@/data/categories";
import { createProduct, updateProduct } from "@/lib/products-store";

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

function toFormState(p?: Product): FormState {
  return {
    name: p?.name ?? "",
    description: p?.description ?? "",
    category: p?.category ?? "telefon-aksesuarlari",
    price: p?.price?.toString() ?? "",
    discountPrice: p?.discountPrice?.toString() ?? "",
    stock: p?.stock?.toString() ?? "0",
    images: p?.images?.length ? [...p.images] : [""],
    specs: p?.specs?.length ? [...p.specs] : [{ label: "", value: "" }],
    featured: p?.featured ?? false,
  };
}

export function ProductForm({ initialData, mode }: ProductFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(toFormState(initialData));
  const [saving, setSaving] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateImage(idx: number, value: string) {
    const next = [...form.images];
    next[idx] = value;
    update("images", next);
  }
  function addImage() {
    update("images", [...form.images, ""]);
  }
  function removeImage(idx: number) {
    update(
      "images",
      form.images.filter((_, i) => i !== idx),
    );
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

    const images = form.images.map((s) => s.trim()).filter(Boolean);
    if (images.length === 0)
      return toast.error("En az bir görsel URL'si girin.");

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
      images,
      specs,
      featured: form.featured,
    };

    try {
      if (mode === "create") {
        createProduct(payload);
        toast.success("Ürün başarıyla eklendi.");
      } else if (initialData) {
        updateProduct(initialData.id, payload);
        toast.success("Ürün güncellendi.");
      }
      router.push("/admin/products");
    } catch (err) {
      console.error(err);
      toast.error("Bir hata oluştu.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-brand-900 mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Ürünlere dön
          </Link>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-950">
            {mode === "create" ? "Yeni Ürün Ekle" : "Ürünü Düzenle"}
          </h1>
        </div>
        <Button type="submit" variant="primary" size="lg" disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Kaydediliyor..." : mode === "create" ? "Ürünü Kaydet" : "Değişiklikleri Kaydet"}
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* SOL: Temel bilgiler */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-brand-950 mb-4">Genel Bilgiler</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Ürün Adı *</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Örn: Bluetooth Kulaklık Pro"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Açıklama *</Label>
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
                <Label htmlFor="category">Kategori *</Label>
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
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-brand-950">Ürün Görselleri</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addImage}
              >
                <Plus className="h-4 w-4 mr-1" />
                Görsel Ekle
              </Button>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Görsel URL'si girin (örn: Unsplash, kendi CDN'iniz). İlk görsel
              ana görsel olarak kullanılır.
            </p>
            <div className="space-y-2">
              {form.images.map((img, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={img}
                    onChange={(e) => updateImage(idx, e.target.value)}
                    placeholder="https://..."
                  />
                  {form.images.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeImage(idx)}
                      aria-label="Görseli sil"
                    >
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Önizleme */}
            {form.images.filter(Boolean).length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {form.images.filter(Boolean).slice(0, 4).map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={src}
                    alt={`Önizleme ${i + 1}`}
                    className="w-full h-20 object-cover rounded-md border border-slate-200"
                  />
                ))}
              </div>
            )}
          </Card>

          {/* Teknik özellikler */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-brand-950">Teknik Özellikler</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addSpec}
              >
                <Plus className="h-4 w-4 mr-1" />
                Özellik Ekle
              </Button>
            </div>
            <div className="space-y-2">
              {form.specs.map((spec, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={spec.label}
                    onChange={(e) =>
                      updateSpec(idx, "label", e.target.value)
                    }
                    placeholder="Özellik (örn: Bağlantı)"
                    className="flex-1"
                  />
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
                  >
                    <Trash2 className="h-4 w-4 text-rose-500" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* SAĞ: Fiyat + stok + öne çıkar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-brand-950 mb-4">Fiyat & Stok</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="price">Fiyat (₺) *</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  placeholder="1999"
                  required
                />
              </div>
              <div>
                <Label htmlFor="discountPrice">İndirimli Fiyat (₺)</Label>
                <Input
                  id="discountPrice"
                  type="number"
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
                <Label htmlFor="stock">Stok Adedi *</Label>
                <Input
                  id="stock"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => update("stock", e.target.value)}
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  0 girilirse "Stokta Yok" etiketi gösterilir.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-brand-950 mb-4">Görünürlük</h2>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => update("featured", e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <div>
                <div className="font-medium text-slate-900">Öne Çıkar</div>
                <div className="text-xs text-slate-500">
                  Ana sayfadaki "Öne Çıkan Ürünler" bölümünde gösterilir.
                </div>
              </div>
            </label>
          </Card>
        </div>
      </div>
    </form>
  );
}
