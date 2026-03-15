import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Product } from "./backend.d";
import {
  useAddNewsletterEmail,
  useGetFaqs,
  useGetProducts,
} from "./hooks/useQueries";

// ─── Constants ────────────────────────────────────────────────────────────────
const FALLBACK_PRODUCTS: Product[] = [
  {
    name: "Kundan Choker",
    description: "Handcrafted Kundan choker with precious stones",
    category: "Necklaces",
    badge: "Handmade",
    price: 4999,
  },
  {
    name: "Polki Maang Tikka",
    description: "Traditional Polki maang tikka for bridal wear",
    category: "Head Jewelry",
    badge: "Handmade",
    price: 3499,
  },
  {
    name: "Oxidized Jhumkas",
    description: "Classic oxidized silver jhumkas with tribal motifs",
    category: "Earrings",
    badge: "Handmade",
    price: 1499,
  },
  {
    name: "Temple Necklace Set",
    description: "South Indian temple-inspired gold-toned necklace set",
    category: "Necklaces",
    badge: "Handmade",
    price: 6999,
  },
  {
    name: "Pearl Drop Earrings",
    description: "Delicate freshwater pearl drop earrings",
    category: "Earrings",
    badge: "Handmade",
    price: 2199,
  },
  {
    name: "Meenakari Bangles",
    description: "Vibrant Rajasthani meenakari enamel bangles set of 4",
    category: "Bangles",
    badge: "Handmade",
    price: 2899,
  },
  {
    name: "Layered Gold Chain",
    description: "Minimalist multi-layered gold-tone chain necklace",
    category: "Necklaces",
    badge: "Handmade",
    price: 1899,
  },
  {
    name: "Floral Haath Phool",
    description: "Intricate floral haath phool hand jewelry with finger ring",
    category: "Hand Jewelry",
    badge: "Handmade",
    price: 3199,
  },
  {
    name: "Bridal Nath",
    description: "Elaborate bridal nose ring with chain and pearl detailing",
    category: "Nose Jewelry",
    badge: "Handmade",
    price: 5499,
  },
  {
    name: "Antique Anklet",
    description: "Heavy antique gold anklet with ghungroo bells",
    category: "Anklets",
    badge: "Handmade",
    price: 2599,
  },
  {
    name: "Chandbali Earrings",
    description: "Crescent moon chandbali earrings with stone work",
    category: "Earrings",
    badge: "Handmade",
    price: 3799,
  },
  {
    name: "Rajasthani Bracelet",
    description: "Handpainted Rajasthani lacquer bracelet set",
    category: "Bracelets",
    badge: "Handmade",
    price: 1799,
  },
];

const PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1599459183200-59c7687a0c70?w=600&q=80",
  "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80",
  "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80",
  "https://images.unsplash.com/photo-1573408301185-9519f94815b0?w=600&q=80",
  "https://images.unsplash.com/photo-1601821765780-754fa98637c1?w=600&q=80",
  "https://images.unsplash.com/photo-1618403088890-3d9ff6f4c8b1?w=600&q=80",
];

const INSTAGRAM_IMAGES = [
  "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&q=80",
  "https://images.unsplash.com/photo-1610138965870-9cad13c6e645?w=400&q=80",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
  "https://images.unsplash.com/photo-1561828995-aa79a2db86dd?w=400&q=80",
  "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&q=80",
  "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
  "https://images.unsplash.com/photo-1616694598921-7a3f4f58e52c?w=400&q=80",
];

const REVIEWS = [
  {
    text: "Absolutely stunning quality. The Kundan choker I ordered arrived beautifully packaged and the craftsmanship is beyond words.",
    name: "Priya S.",
    location: "Mumbai",
  },
  {
    text: "My bridal set from Aurvian Tales was the highlight of my wedding. Every guest asked where I got it from!",
    name: "Ananya R.",
    location: "Delhi",
  },
  {
    text: "Fast delivery, gorgeous packaging, and the jhumkas are even more beautiful in person. Will definitely order again.",
    name: "Meera K.",
    location: "Bangalore",
  },
  {
    text: "The customization process was seamless. They made my grandmother's design into a modern piece. Truly magical.",
    name: "Shruti V.",
    location: "Pune",
  },
  {
    text: "Worth every rupee. The quality is exceptional and the gold tone is perfect. Aurvian Tales is my go-to brand now.",
    name: "Kavya T.",
    location: "Chennai",
  },
];

const DEFAULT_FAQS = [
  {
    question: "How do I care for my jewelry?",
    answer:
      "Store your pieces in the provided anti-tarnish pouches away from moisture and direct sunlight. Avoid contact with perfumes, lotions, and swimming pool water. Gently wipe with a soft dry cloth after use to maintain the shine and longevity of your jewelry.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "We dispatch all orders within 3\u20135 business days. Standard delivery across India takes 5\u20138 business days after dispatch. Express shipping (2\u20133 business days) is available at checkout for an additional charge. You will receive a tracking link once your order is shipped.",
  },
  {
    question: "Can I customize a piece?",
    answer:
      "Absolutely! We offer bespoke customization on select pieces. You can request changes in metal tone, stone colour, size, or even submit a reference design for us to recreate. Reach out to us via WhatsApp or email with your requirements and our design team will get back to you within 24 hours.",
  },
];

const WA_LINK =
  "https://wa.me/919999999999?text=Hi%20Urvi!%20I%27d%20love%20to%20know%20more%20about%20Aurvian%20Tales%20jewelry";

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Shared Components ────────────────────────────────────────────────────────
function StarRating() {
  return (
    <div className="flex gap-1 justify-center mb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          aria-hidden="true"
          key={`star-${i}`}
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="#C9A84C"
        >
          <path d="M10 1l2.39 4.84L18 6.75l-4 3.9.94 5.5L10 13.77l-4.94 2.38.94-5.5L2 6.75l5.61-.91z" />
        </svg>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-sans text-xs tracking-[0.3em] uppercase mb-3"
      style={{ color: "#C9A84C" }}
    >
      {children}
    </p>
  );
}

// ─── Announcement Banner ──────────────────────────────────────────────────────
function AnnouncementBanner() {
  return (
    <div
      data-ocid="announcement.banner"
      className="w-full py-2.5 px-4 text-center text-xs tracking-widest font-sans font-medium"
      style={{ backgroundColor: "#2C2C2C", color: "#C9A84C" }}
    >
      ✨ FREE SHIPPING ON ORDERS ABOVE ₹1999 | PAN INDIA DELIVERY ✨
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Collections", href: "#collections" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`w-full transition-all duration-300 border-b ${
        scrolled
          ? "shadow-luxury bg-pearl/95 backdrop-blur-md border-sand"
          : "bg-pearl border-sand"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-2xl font-bold tracking-wide text-charcoal hover:opacity-80 transition-opacity"
        >
          Aurvian Tales
        </a>

        <nav
          data-ocid="header.nav"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-charcoal-soft tracking-wider uppercase hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#shop"
            data-ocid="header.shop_button"
            className="hidden md:inline-flex items-center px-6 py-2.5 rounded-full font-sans text-sm font-medium tracking-wider text-white transition-all duration-200 hover:scale-105 hover:shadow-gold"
            style={{ backgroundColor: "#C9A84C" }}
          >
            Shop
          </a>
          <button
            type="button"
            className="md:hidden p-2 text-charcoal"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-pearl border-t border-sand px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm uppercase tracking-wider text-charcoal hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#shop"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-sans text-sm font-medium text-white"
            style={{ backgroundColor: "#C9A84C" }}
          >
            Shop
          </a>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative w-full flex items-center justify-center"
      style={{ minHeight: "90vh" }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1600&q=80')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.38)" }}
      />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto fade-in-up">
        <p className="font-sans text-xs tracking-[0.35em] uppercase text-white/70 mb-6">
          Aurvian Tales
        </p>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          The Art of the
          <br />
          <em>Modern Desi Girl.</em>
        </h1>
        <p className="font-sans text-lg md:text-xl text-white/85 font-light mb-10 leading-relaxed">
          Handcrafted stories from India to your doorstep.
        </p>
        <a
          href="#collections"
          data-ocid="hero.primary_button"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-sans font-medium tracking-wider text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-gold-lg"
          style={{ backgroundColor: "#C9A84C" }}
        >
          Explore Collections
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="font-sans text-xs tracking-widest uppercase">
          Scroll
        </span>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" d="M12 5v14m0 0l-5-5m5 5l5-5" />
        </svg>
      </div>
    </section>
  );
}

// ─── Collections ─────────────────────────────────────────────────────────────
function Collections() {
  const ref = useReveal();
  const collections = [
    {
      title: "The Everyday Edit",
      img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      ocid: "collections.item.1",
    },
    {
      title: "Traditional Luxe",
      img: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80",
      ocid: "collections.item.2",
    },
    {
      title: "Handmade Gems",
      img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
      ocid: "collections.item.3",
    },
  ];
  return (
    <section
      id="collections"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="collections.section"
      className="reveal py-24 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-14">
        <SectionLabel>Curated for you</SectionLabel>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal">
          Our Collections
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((col) => (
          <div
            key={col.ocid}
            data-ocid={col.ocid}
            className="group relative overflow-hidden cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-serif text-2xl font-semibold text-white mb-2">
                {col.title}
              </h3>
              <a
                href="#shop"
                className="inline-flex items-center gap-1.5 font-sans text-sm tracking-wider transition-all duration-200 hover:gap-3"
                style={{ color: "#C9A84C" }}
              >
                Shop Now <span>&#8594;</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Services Bar ─────────────────────────────────────────────────────────────
function ServicesBar() {
  const services = [
    {
      label: "Pan-India Shipping",
      icon: (
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="1.5"
        >
          <rect x="1" y="3" width="15" height="13" rx="1" />
          <path d="M16 8h4l3 5v3h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
    {
      label: "Custom Commissions",
      icon: (
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
          />
        </svg>
      ),
    },
    {
      label: "Secure Checkout",
      icon: (
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="1.5"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path strokeLinecap="round" d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full py-12" style={{ backgroundColor: "#F5EFE6" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-3 text-center"
            >
              {s.icon}
              <span className="font-sans text-sm font-medium tracking-wider uppercase text-charcoal">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);
  const img = PRODUCT_IMAGES[index % PRODUCT_IMAGES.length];
  const n = index + 1;

  return (
    <div
      data-ocid={`products.item.${n}`}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden bg-sand rounded-sm">
        <img
          src={img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full font-sans text-xs font-medium tracking-wider text-white"
          style={{ backgroundColor: "#C9A84C" }}
        >
          Handmade
        </div>
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
        >
          <button
            type="button"
            data-ocid={`products.item.${n}.button`}
            className="px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider text-white transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: "#C9A84C" }}
          >
            Quick View
          </button>
        </div>
      </div>
      <div className="pt-4 pb-2">
        <h3 className="font-serif text-base font-semibold text-charcoal mb-1 leading-snug">
          {product.name}
        </h3>
        <p className="font-sans text-base font-bold text-charcoal mb-1">
          &#8377;{product.price.toLocaleString("en-IN")}
        </p>
        <p
          className="font-sans text-xs tracking-wide"
          style={{ color: "#888" }}
        >
          Dispatched in 3-5 days
        </p>
      </div>
    </div>
  );
}

// ─── Products Section ─────────────────────────────────────────────────────────
function ProductsSection() {
  const { data: backendProducts, isLoading } = useGetProducts();
  const ref = useReveal();

  const products = (() => {
    if (!backendProducts || backendProducts.length === 0)
      return FALLBACK_PRODUCTS;
    if (backendProducts.length >= 12) return backendProducts.slice(0, 12);
    return [
      ...backendProducts,
      ...FALLBACK_PRODUCTS.slice(backendProducts.length, 12),
    ];
  })();

  return (
    <section
      id="shop"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="products.section"
      className="reveal py-24 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-14">
        <SectionLabel>Our finest work</SectionLabel>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal">
          Handcrafted for You
        </h2>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
            <div key={n} className="space-y-3">
              <Skeleton className="aspect-square w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product, i) => (
            <ProductCard
              key={`${product.name}-${i}`}
              product={product}
              index={i}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const ref = useReveal();
  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="about.section"
      className="reveal py-24"
      style={{ backgroundColor: "#F5EFE6" }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=800&q=80"
            alt="Artisan crafting jewelry"
            className="w-full h-[520px] object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <div
            className="w-12 h-0.5 mb-6"
            style={{ backgroundColor: "#C9A84C" }}
          />
          <SectionLabel>Our story</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal leading-tight mb-6">
            Made with Love
          </h2>
          <p
            className="font-sans text-base leading-relaxed mb-5"
            style={{ color: "rgba(44,44,44,0.7)" }}
          >
            Every piece at Aurvian Tales is born from a deep reverence for
            India&apos;s rich artisanal heritage. Our master craftsmen pour
            their hearts into each design &mdash; fusing age-old techniques with
            contemporary sensibility.
          </p>
          <p
            className="font-sans text-base leading-relaxed"
            style={{ color: "rgba(44,44,44,0.7)" }}
          >
            From the bazaars of Jaipur to your jewellery box, we carry stories
            of culture, craft, and timeless beauty. Each ornament is a
            conversation between tradition and the modern desi woman.
          </p>
          <div className="mt-10 flex gap-12">
            {[
              { n: "500+", l: "Pieces Crafted" },
              { n: "12", l: "States Delivered" },
              { n: "3+", l: "Years of Love" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-serif text-3xl font-bold text-charcoal">
                  {s.n}
                </p>
                <p
                  className="font-sans text-xs uppercase tracking-widest mt-1"
                  style={{ color: "rgba(44,44,44,0.45)" }}
                >
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews() {
  const [current, setCurrent] = useState(0);
  const ref = useReveal();

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length),
    [],
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % REVIEWS.length),
    [],
  );

  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="reviews.section"
      className="reveal py-24 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal">
            What Our Customers Say
          </h2>
        </div>
        <div data-ocid="reviews.panel" className="text-center">
          <div className="min-h-[200px] flex flex-col items-center justify-center">
            <StarRating />
            <blockquote className="font-serif text-xl md:text-2xl text-charcoal/80 leading-relaxed italic mb-8 max-w-2xl">
              &ldquo;{REVIEWS[current].text}&rdquo;
            </blockquote>
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-charcoal">
              {REVIEWS[current].name}
            </p>
            <p
              className="font-sans text-xs tracking-widest uppercase mt-1"
              style={{ color: "rgba(44,44,44,0.4)" }}
            >
              {REVIEWS[current].location}
            </p>
          </div>
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              type="button"
              onClick={prev}
              className="p-2 transition-colors hover:text-gold"
              style={{ color: "rgba(44,44,44,0.4)" }}
              aria-label="Previous review"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((review, i) => (
                <button
                  type="button"
                  key={review.name}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-6 bg-gold" : "w-2 bg-charcoal/20"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="p-2 transition-colors hover:text-gold"
              style={{ color: "rgba(44,44,44,0.4)" }}
              aria-label="Next review"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const { data: backendFaqs } = useGetFaqs();
  const ref = useReveal();
  const faqs =
    backendFaqs && backendFaqs.length > 0 ? backendFaqs : DEFAULT_FAQS;

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="faq.section"
      className="reveal py-24 px-6"
      style={{ backgroundColor: "#F5EFE6" }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Help &amp; Info</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal">
            Frequently Asked Questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.slice(0, 3).map((faq, i) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${i}`}
              data-ocid={`faq.item.${i + 1}`}
              className="border border-charcoal/10 px-6 bg-pearl rounded-sm"
            >
              <AccordionTrigger className="font-serif text-base font-semibold text-charcoal py-5 text-left hover:no-underline hover:text-gold transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent
                className="font-sans text-sm leading-relaxed pb-5"
                style={{ color: "rgba(44,44,44,0.65)" }}
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// ─── Instagram Grid ───────────────────────────────────────────────────────────
function InstagramGrid() {
  const ref = useReveal();
  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="instagram.section"
      className="reveal py-24 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-2">
          Follow the Tale
        </h2>
        <a
          href="https://instagram.com/aurvian_tales"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-sm tracking-widest uppercase transition-colors hover:opacity-70"
          style={{ color: "#C9A84C" }}
        >
          @aurvian_tales
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {INSTAGRAM_IMAGES.map((img, i) => (
          <div
            key={img}
            className="relative aspect-square overflow-hidden group cursor-pointer"
          >
            <img
              src={img}
              alt={`Instagram post ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
            >
              <svg
                aria-hidden="true"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const FOOTER_SOCIAL = [
  {
    label: "Instagram",
    href: "https://instagram.com/aurvian_tales",
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "#",
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: WA_LINK,
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

function Footer() {
  const [email, setEmail] = useState("");
  const { mutate: subscribe, isPending, isSuccess } = useAddNewsletterEmail();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribe(email, {
      onSuccess: () => {
        toast.success("You're on the list! Welcome to Aurvian Tales. ✨");
        setEmail("");
      },
      onError: () => toast.error("Something went wrong. Please try again."),
    });
  };

  return (
    <footer
      data-ocid="footer.section"
      style={{ backgroundColor: "#2C2C2C" }}
      className="pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white mb-3">
              Aurvian Tales
            </h3>
            <p
              className="font-sans text-sm leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Handcrafted with love, rooted in India.
            </p>
            <div className="flex gap-4">
              {FOOTER_SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="transition-colors hover:text-gold"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4
              className="font-sans text-xs uppercase tracking-[0.25em] mb-6"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {["Collections", "About", "FAQ", "Shop"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-sans text-sm transition-colors hover:text-gold"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4
              className="font-sans text-xs uppercase tracking-[0.25em] mb-4"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Stay in the loop
            </h4>
            <p
              className="font-sans text-sm mb-5"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              New collections, exclusive offers, and artisan stories &mdash;
              directly to you.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                data-ocid="newsletter.input"
                required
                className="flex-1 px-4 py-2.5 rounded-full font-sans text-sm text-white placeholder-white/30 border focus:outline-none transition-colors"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              />
              <button
                type="submit"
                data-ocid="newsletter.submit_button"
                disabled={isPending || isSuccess}
                className="px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider text-white transition-all duration-200 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ backgroundColor: "#C9A84C" }}
              >
                {isPending ? "..." : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p
            className="font-sans text-xs"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            &copy; {new Date().getFullYear()} Aurvian Tales. All rights
            reserved.
          </p>
          <p
            className="font-sans text-xs"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            Built with &#9825; using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/40 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Button ──────────────────────────────────────────────────────────
function WhatsAppButton() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="whatsapp.button"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full font-sans text-sm font-semibold text-white shadow-luxury wa-pulse transition-all duration-300 hover:scale-105"
      style={{ backgroundColor: "#25D366" }}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="white"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      Chat with Urvi
    </a>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAF8" }}>
      <Toaster position="top-center" />
      <div className="sticky top-0 z-50">
        <AnnouncementBanner />
        <Header />
      </div>
      <main>
        <Hero />
        <Collections />
        <ServicesBar />
        <ProductsSection />
        <About />
        <Reviews />
        <FAQ />
        <InstagramGrid />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
