/**
 * Ürün veri katmanı.
 *
 * Şu anda localStorage tabanlı bir mock store kullanılıyor.
 * Veritabanına geçildiğinde bu dosyadaki fonksiyonlar
 * REST/Prisma çağrıları ile değiştirilecek, geri kalan kod aynı kalacak.
 */

import { Product } from "@/types";
import { products as seedProducts } from "@/data/products";
import { slugify } from "./utils";

const STORAGE_KEY = "techpazar_products";

function isBrowser() {
  return typeof window !== "undefined";
}

/**
 * İlk açılışta seed verisini localStorage'a yazar.
 */
function ensureSeeded(): Product[] {
  if (!isBrowser()) return seedProducts;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as Product[];
    } catch {
      // bozuk veri varsa yeniden seed et
    }
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts));
  return seedProducts;
}

function persist(products: Product[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function getAllProducts(): Product[] {
  return ensureSeeded();
}

export function getProductById(id: string): Product | undefined {
  return getAllProducts().find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return getAllProducts()
    .filter((p) => p.featured && p.stock > 0)
    .slice(0, limit);
}

export function getProductsByCategory(category: string): Product[] {
  return getAllProducts().filter((p) => p.category === category);
}

export function getSimilarProducts(product: Product, limit = 4): Product[] {
  return getAllProducts()
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function createProduct(
  data: Omit<Product, "id" | "slug" | "createdAt">
): Product {
  const all = getAllProducts();
  const id = `p${Date.now()}`;
  const newProduct: Product = {
    ...data,
    id,
    slug: slugify(data.name) + "-" + id.slice(-4),
    createdAt: new Date().toISOString(),
  };
  persist([newProduct, ...all]);
  return newProduct;
}

export function updateProduct(
  id: string,
  data: Partial<Omit<Product, "id" | "createdAt">>
): Product | undefined {
  const all = getAllProducts();
  const idx = all.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;
  const updated: Product = { ...all[idx], ...data };
  if (data.name && !data.slug) {
    updated.slug = slugify(data.name) + "-" + id.slice(-4);
  }
  all[idx] = updated;
  persist(all);
  return updated;
}

export function deleteProduct(id: string): boolean {
  const all = getAllProducts();
  const next = all.filter((p) => p.id !== id);
  if (next.length === all.length) return false;
  persist(next);
  return true;
}

/**
 * Tüm ürünleri seed haline geri döndürür (admin paneli için).
 */
export function resetProducts(): Product[] {
  persist(seedProducts);
  return seedProducts;
}
