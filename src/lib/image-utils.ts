/**
 * Görsel yardımcı fonksiyonları.
 *
 * Admin panelinden dosya yükleme, base64'e çevirme, boyut doğrulama,
 * ve görsel olmayan/eksik durumlar için varsayılan placeholder.
 */

/**
 * Varsayılan ürün görseli (görsel yoksa veya yüklenemezse gösterilir).
 * SVG data URI: hızlı yükleme, harici istek yok, her zaman çalışır.
 */
export const DEFAULT_PRODUCT_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#f1f5f9"/>
  <g transform="translate(200 180)" fill="#94a3b8">
    <path d="M-48-32h96a4 4 0 0 1 4 4v56a4 4 0 0 1-4 4h-96a4 4 0 0 1-4-4v-56a4 4 0 0 1 4-4z" fill="none" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="-22" cy="-12" r="7"/>
    <path d="M-50 20l24-24 18 18 14-14 44 28h-100z"/>
  </g>
  <text x="200" y="260" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#64748b" font-weight="500">Görsel yok</text>
</svg>
  `.trim());

/**
 * Maksimum görsel dosya boyutu (byte).
 * 2 MB — base64'e çevrildiğinde ~2.7 MB, localStorage limiti ~5-10 MB
 * olduğu için 3-4 görsel rahatça sığar.
 */
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

/**
 * Dosyayı base64 data URI'ye çevirir.
 *
 * @throws Error - dosya geçersizse veya çok büyükse
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    // Tip kontrolü
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      reject(
        new Error(
          "Desteklenmeyen dosya tipi. Sadece JPG, PNG, WEBP veya GIF yükleyebilirsiniz.",
        ),
      );
      return;
    }
    // Boyut kontrolü
    if (file.size > MAX_IMAGE_SIZE) {
      const mb = (MAX_IMAGE_SIZE / 1024 / 1024).toFixed(1);
      reject(new Error(`Dosya çok büyük. Maksimum ${mb} MB olabilir.`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        resolve(result);
      } else {
        reject(new Error("Dosya okunamadı."));
      }
    };
    reader.onerror = () => reject(new Error("Dosya okunurken hata oluştu."));
    reader.readAsDataURL(file);
  });
}

/**
 * Ürün görselini geri döndürür — boşsa varsayılan placeholder.
 * Hem ana görseller hem de thumbnail'ler için kullanılır.
 */
export function getProductImage(images: string[] | undefined): string {
  if (!images || images.length === 0) return DEFAULT_PRODUCT_IMAGE;
  const firstValid = images.find((img) => img && img.trim());
  return firstValid || DEFAULT_PRODUCT_IMAGE;
}

/**
 * Görsel listesini sanitize eder — boş ve geçersiz olanları çıkarır.
 * Hiç görsel yoksa varsayılanı koyar.
 */
export function sanitizeImages(images: string[] | undefined): string[] {
  const cleaned = (images ?? [])
    .map((img) => img?.trim())
    .filter((img): img is string => Boolean(img));
  return cleaned.length > 0 ? cleaned : [DEFAULT_PRODUCT_IMAGE];
}
