import { SiteShell } from "@/components/layout/site-shell";
import { Hero } from "@/components/home/hero";
import { FeaturesSection } from "@/components/home/features-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { PromoBanner } from "@/components/home/promo-banner";
import { ReviewsSection } from "@/components/home/reviews-section";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <FeaturesSection />
      <CategoriesSection />
      <FeaturedProducts />
      <PromoBanner />
      <ReviewsSection />
      <ContactSection />
    </SiteShell>
  );
}
