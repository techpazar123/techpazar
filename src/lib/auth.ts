/**
 * Basit admin kimlik doğrulama.
 *
 * Bu yapı sadece başlangıç sürümü içindir. Üretimde:
 *  - NextAuth.js / Clerk / Auth.js gibi bir sistem,
 *  - veya kendi JWT + bcrypt çözümünüz
 * kullanılmalıdır. Şu anki yapı sadece localStorage bayrağı tutuyor.
 */

const STORAGE_KEY = "techpazar_admin_session";

// GERÇEK SİSTEMDE BU SABİTLER ASLA İSTEMCİDE TUTULMAZ.
// Sadece başlangıç sürümü olduğu için burada.
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loginAdmin(username: string, password: string): boolean {
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    if (isBrowser()) {
      window.localStorage.setItem(STORAGE_KEY, "1");
      // basit cookie de set edelim ki ileride middleware'e geçilebilsin
      document.cookie = `${STORAGE_KEY}=1; path=/; max-age=86400`;
    }
    return true;
  }
  return false;
}

export function logoutAdmin() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(STORAGE_KEY);
  document.cookie = `${STORAGE_KEY}=; path=/; max-age=0`;
}

export function isAdminAuthenticated(): boolean {
  if (!isBrowser()) return false;
  return window.localStorage.getItem(STORAGE_KEY) === "1";
}
