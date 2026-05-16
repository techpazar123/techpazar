/**
 * SiteShell — müşteri tarafı ana sarmalayıcı
 *
 * Mobilde:
 *  - Üst: Sticky Header
 *  - Alt: Sticky BottomNav (md altında görünür)
 *  - Ana içerikte alt boşluk (.with-bottom-nav) bırakılır ki
 *    bottom nav son satırı kapatmasın.
 *
 * extraBottomPadding={true} → ürün detay / sepet gibi sticky CTA olan
 * sayfalarda fazladan boşluk bırakmak için kullanılır.
 */

import { Header } from "./header";
import { Footer } from "./footer";
import { WhatsAppButton } from "./whatsapp-button";
import { BottomNav } from "./bottom-nav";

interface SiteShellProps {
  children: React.ReactNode;
  /** Mobilde alt sticky CTA varsa true ver — alt padding'i artırır */
  extraBottomPadding?: boolean;
  /** Bu sayfada bottom nav gizlensin (örn. ödeme akışı) */
  hideBottomNav?: boolean;
}

export function SiteShell({
  children,
  extraBottomPadding = false,
  hideBottomNav = false,
}: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main
        className={`flex-1 ${hideBottomNav ? "" : "with-bottom-nav"}`}
        style={
          extraBottomPadding
            ? {
                paddingBottom:
                  "calc(var(--bottom-nav-h) + 80px + var(--safe-bottom))",
              }
            : undefined
        }
      >
        {children}
      </main>
      <Footer />
      {!hideBottomNav && <BottomNav />}
      <WhatsAppButton />
    </div>
  );
}
