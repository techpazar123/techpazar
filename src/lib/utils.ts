import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind class'larını birleştirir ve çakışmaları çözer.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * TL cinsinden fiyatı Türkçe formata çevirir.
 * Örnek: 1234.5 → "1.234,50 ₺"
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(price);
}

/**
 * Tarihi Türkçe formata çevirir.
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

/**
 * İndirim yüzdesini hesaplar.
 */
export function calculateDiscount(price: number, discountPrice?: number): number {
  if (!discountPrice || discountPrice >= price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
}

/**
 * Türkçe karakterleri normalleştirip slug oluşturur.
 */
export function slugify(text: string): string {
  const map: Record<string, string> = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g",
    ı: "i", İ: "i", ö: "o", Ö: "o",
    ş: "s", Ş: "s", ü: "u", Ü: "u",
  };
  return text
    .split("")
    .map((c) => map[c] ?? c)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * WhatsApp link oluşturur (numara + ön tanımlı mesaj).
 */
export function whatsappLink(phone: string, message?: string): string {
  const encoded = encodeURIComponent(message ?? "");
  return `https://wa.me/${phone}${message ? `?text=${encoded}` : ""}`;
}

/**
 * Rastgele sipariş numarası üretir.
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const ymd =
    date.getFullYear().toString().slice(-2) +
    (date.getMonth() + 1).toString().padStart(2, "0") +
    date.getDate().toString().padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `TP-${ymd}-${rand}`;
}
