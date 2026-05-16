/**
 * TechPazar - Tip Tanımları
 * Tüm domain modelleri burada tanımlanır.
 */

export type CategorySlug =
  | "telefon-aksesuarlari"
  | "bilgisayar-aksesuarlari"
  | "kulaklik"
  | "akilli-saat"
  | "gaming"
  | "sarj-aletleri"
  | "kablolar"
  | "tablet-aksesuarlari";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string; // lucide-react icon adı
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategorySlug;
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  specs: ProductSpec[];
  featured: boolean;
  createdAt: string; // ISO tarih
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartItemWithProduct extends CartItem {
  product: Product;
}

export type OrderStatus =
  | "new"
  | "preparing"
  | "shipped"
  | "completed"
  | "cancelled";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Yeni Sipariş",
  preparing: "Hazırlanıyor",
  shipped: "Kargoya Verildi",
  completed: "Tamamlandı",
  cancelled: "İptal Edildi",
};

export type PaymentMethod = "transfer" | "cash_on_delivery" | "shopier";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  transfer: "Havale / EFT",
  cash_on_delivery: "Kapıda Ödeme",
  shopier: "Shopier ile Online Ödeme",
};

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
  };
  items: OrderItem[];
  note?: string;
  paymentMethod: PaymentMethod;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}
