import { Hero } from "@/components/site/hero";
import { WhyChooseUs } from "@/components/site/why-choose-us";
import { FeaturedProducts } from "@/components/site/featured-products";
import { StatsStrip } from "@/components/site/stats-strip";
import { VisionMission } from "@/components/site/vision-mission";
import { ValuesGrid } from "@/components/site/values-grid";
import { TimelineSection } from "@/components/site/timeline-section";
import { CtaSection } from "@/components/site/cta-section";
import { setRequestLocale } from "next-intl/server";
import { company } from "@/lib/content";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalNameTh,
    alternateName: company.legalNameEn,
    url: "https://www.sodchuen2528shop.com",
    logo: "https://www.sodchuen2528shop.com/brand/logo-full.png",
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.addressLine1,
      addressLocality: "พิษณุโลก",
      addressCountry: "TH",
    },
    sameAs: [company.socials.facebook, company.socials.tiktok, company.socials.instagram],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <StatsStrip />
      <WhyChooseUs />
      <FeaturedProducts />
      <VisionMission />
      <ValuesGrid />
      <TimelineSection />
      <CtaSection />
    </>
  );
}
