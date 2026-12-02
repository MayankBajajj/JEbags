import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import CategoryShowcase from "../components/CategoryShowcase";
import SplitBanner from "../components/SplitBanner";
import GlobeArt from "../components/GlobeArt";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import ClientStrip from "../components/ClientStrip";
import Button from "../components/Button";
import { whyUs, company, industries, exportCapabilities, clients } from "../data/content";

import factoryPhoto from "../assets/photos/factory-photo.png";
import giftingPhoto from "../assets/photos/gifting-flatlay.png";

// Real uploaded product photos, cropped (via Cloudinary transform params) to
// isolate one clean, complete-product shot out of what's otherwise a
// multi-panel marketing sheet — see CategoryShowcase.jsx for the same
// technique and why it's needed. The old static banner photos (a zipper
// texture macro, a cropped shoulder shot) were real but too tightly
// cropped/artistic rather than showing the whole bag.
const CLOUDINARY_BASE = "https://res.cloudinary.com/mfxoecx9/image/upload";
const backpackPhoto = `${CLOUDINARY_BASE}/c_crop,x_0,y_0,w_620,h_660/v1795114993/jebags/products/ac6posbnywyff9d5psr1.jpg`;
const totePhoto = `${CLOUDINARY_BASE}/c_crop,x_10,y_615,w_220,h_270/v1795421100/jebags/products/q1fy2cofc7l6joyg0yqq.jpg`;
const deliveryPhoto = `${CLOUDINARY_BASE}/c_crop,x_930,y_130,w_300,h_600/v1795115125/jebags/products/xcrctgb8iiumixc8rvpv.jpg`;

export default function Home() {
  // Banner photos default to the real, complete-product shots above, but
  // swap in a "Featured" product's photo per slot once the admin has
  // curated one — see the effect below for why uncurated products aren't
  // used here.
  const [bannerPhotos, setBannerPhotos] = useState({
    oem: backpackPhoto,
    retail: totePhoto,
    whyUs: deliveryPhoto,
    gifting: giftingPhoto,
  });

  useEffect(() => {
    let cancelled = false;
    const giftingCategory = encodeURIComponent("Corporate Gifting & Events");

    async function load() {
      // Only admin-curated "Featured" products are trusted here — an
      // uncurated "whatever's newest" photo can be a multi-panel listing
      // sheet image (several shots combined into one file), which looks
      // broken stretched across a banner. No featured match just means the
      // static photo stays, rather than gambling on an arbitrary product.
      const [featuredRes, giftingFeaturedRes] = await Promise.all([
        api.get("/products?featured=true&limit=3").catch(() => null),
        api.get(`/products?featured=true&category=${giftingCategory}&limit=1`).catch(() => null),
      ]);
      if (cancelled) return;

      const featured = featuredRes?.items || [];
      const [slot1, slot2, slot3] = featured;
      const giftingItem = giftingFeaturedRes?.items?.[0];

      setBannerPhotos((prev) => ({
        oem: slot1?.images?.[0]?.url || prev.oem,
        retail: slot2?.images?.[0]?.url || prev.retail,
        whyUs: slot3?.images?.[0]?.url || prev.whyUs,
        gifting: giftingItem?.images?.[0]?.url || prev.gifting,
      }));
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="flex flex-col min-h-dvh sm:min-h-0 sm:block">
        <Hero />
        <TrustStrip />
      </div>

      {/* Product categories */}
      <section className="py-20 sm:py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <span className="inline-block text-xs tracking-[0.25em] font-semibold text-gold-600 uppercase">
              Our Product Categories
            </span>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors whitespace-nowrap"
            >
              View All Products
              <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <CategoryShowcase count={6} />
        </div>
      </section>

      {/* OEM/ODM + Retail split banners */}
      <section className="pb-20 sm:pb-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 gap-6">
          <SplitBanner
            tone="dark"
            eyebrow="OEM / ODM"
            title="Your Design. Our Manufacturing."
            description="We bring your ideas to life with custom designs, material selection, branding, and bulk production."
            ctaLabel="Start Your OEM Project"
            photo={bannerPhotos.oem}
          />
          <SplitBanner
            tone="light"
            delay={0.08}
            eyebrow="Retail / Own Brand"
            title="Premium Bags for Everyday Life."
            description="Durable, functional bags for individuals and retail customers — ready to brand as your own."
            ctaLabel="Shop Our Range"
            ctaTo="/products"
            photo={bannerPhotos.retail}
          />
        </div>
      </section>

      {/* Trusted by */}
      <ClientStrip items={clients} />

      {/* Industries served */}
      <section className="py-14 bg-beige-100 border-y border-ink-900/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-center text-xs tracking-[0.2em] uppercase text-ink-700/60 font-medium mb-7">
            Built for Brands Across Industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {industries.map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <Icon name={item.icon} size={18} className="text-gold-600" strokeWidth={1.6} />
                <span className="text-sm font-medium text-ink-800">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing capability */}
      <section className="py-20 sm:py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SplitBanner
            tone="dark"
            eyebrow="Our Manufacturing"
            title="Built on Capability. Driven by Quality."
            description="Our Gurugram facility is equipped to handle custom bag manufacturing for corporate, retail, and global brands — with a focus on quality, capacity, and reliability."
            photo={factoryPhoto}
            icons={[
              { icon: "shield-check", label: "Quality Control at Every Stage" },
              { icon: "pen-tool", label: "Custom Branding & Logo Application" },
              { icon: "sparkles", label: "Flexible MOQ" },
              { icon: "truck", label: "On-time Delivery" },
            ]}
          />
        </div>
      </section>

      {/* Export banner */}
      <section className="py-20 sm:py-24 bg-ink-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <span className="inline-block text-xs tracking-[0.25em] font-semibold text-gold-400 uppercase mb-4">
              Global Reach
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-cream-50 leading-tight mb-5">
              Exporting Indian Manufacturing to the World.
            </h2>
            <p className="text-cream-100/65 leading-relaxed mb-8 max-w-md">
              We supply custom bags to international brands, importers, distributors, and
              retailers — with consistent quality, competitive pricing, and reliable delivery.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 sm:gap-y-4 mb-9 max-w-md">
              {exportCapabilities.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <Icon name={item.icon} size={17} className="text-gold-400 shrink-0" />
                  <span className="text-sm text-cream-100/80">{item.label}</span>
                </div>
              ))}
            </div>
            <Button to="/contact" variant="primary" className="w-fit">
              Enquire for Export
            </Button>
          </Reveal>
          <Reveal delay={0.1} className="hidden lg:flex items-center justify-center">
            <GlobeArt className="w-full max-w-md text-cream-100/70" />
          </Reveal>
        </div>
      </section>

      {/* Why us + Corporate gifting split banners */}
      <section className="pb-20 sm:pb-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 gap-6">
          <SplitBanner
            tone="dark"
            eyebrow="Why Choose JE Bags"
            title="Your Reliable Manufacturing Partner."
            photo={bannerPhotos.whyUs}
            icons={whyUs.slice(0, 4).map((w) => ({ icon: w.icon, label: w.title }))}
          />
          <SplitBanner
            tone="light"
            delay={0.08}
            eyebrow="Corporate Gifting"
            title="Corporate Gifting Solutions."
            description="Unique, customised gifting solutions for employees, events, and brand promotions."
            ctaLabel="Explore Corporate Gifting"
            ctaTo="/products"
            photo={bannerPhotos.gifting}
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-7 text-center sm:text-left">
          <Reveal>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink-950 leading-snug">
              Let's Build Something Great Together.
            </h2>
            <p className="mt-2 text-ink-950/70 text-sm sm:text-base">
              Whether it's a bulk order, custom design, or export enquiry — our team is ready to assist.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to="/contact" variant="dark">
              Request a Quote
            </Button>
            <Button href={`tel:${company.phoneRaw}`} variant="outline" icon={null}>
              Contact Our Team
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
