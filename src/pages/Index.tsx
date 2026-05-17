import { useState, useEffect } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/a3bbd8b5-871e-4160-b123-f0b3d5341984/files/1b8ddaed-179f-40d6-9727-9cbebfb0d913.jpg";
const PRODUCTS_IMG = "https://cdn.ezst.app/projects/a3bbd8b5-871e-4160-b123-f0b3d5341984/files/314ae524-2122-442b-a3e2-83fb536c435f.jpg";
const MODEL_IMG = "https://cdn.ezst.app/projects/a3bbd8b5-871e-4160-b123-f0b3d5341984/files/3fa8d836-f6db-4021-9cef-25e7e6000ccd.jpg";

const products = [
  { id: 1, name: "Hydra Glow Serum", subtitle: "Deep moisture + radiance", price: "$48", badge: "Bestseller", emoji: "💧", tag: "All Skin Types", color: "#E8F5F0", badgeColor: "var(--mint)" },
  { id: 2, name: "Pore Refiner Toner", subtitle: "Balances & clarifies", price: "$32", badge: "New", emoji: "🌿", tag: "Oily & Combination", color: "#FDF0EB", badgeColor: "var(--coral)" },
  { id: 3, name: "Barrier Repair Cream", subtitle: "Restores & soothes", price: "$56", badge: null, emoji: "🧴", tag: "Dry & Sensitive", color: "#FEF9F0", badgeColor: null },
  { id: 4, name: "Vitamin C Brightener", subtitle: "Even tone & luminosity", price: "$44", badge: "Top Rated", emoji: "✨", tag: "All Skin Types", color: "#F0F4FF", badgeColor: "var(--mint)" },
  { id: 5, name: "Retinol Night Renew", subtitle: "Anti-aging overnight", price: "$62", badge: null, emoji: "🌙", tag: "Normal & Dry", color: "#F5F0FE", badgeColor: null },
  { id: 6, name: "SPF 50 Daily Shield", subtitle: "Lightweight UV protection", price: "$38", badge: "Essential", emoji: "☀️", tag: "All Skin Types", color: "#FFFAEB", badgeColor: "var(--coral)" },
];

const skinTypes = [
  {
    id: "dry", name: "Dry Skin", emoji: "🌸", desc: "Feels tight, flaky patches", color: "#FDF0EB", accent: "#F0714A",
    routine: [
      { step: 1, time: "AM", name: "Gentle Milk Cleanser", desc: "No-strip formula to preserve oils" },
      { step: 2, time: "AM", name: "Hydrating Toner", desc: "Preps skin, boosts absorption" },
      { step: 3, time: "AM", name: "Hyaluronic Acid Serum", desc: "Deep moisture in 3 layers" },
      { step: 4, time: "AM", name: "Barrier Repair Cream", desc: "Locks moisture, protects all day" },
      { step: 5, time: "AM", name: "SPF 50 Daily Shield", desc: "Essential UV protection" },
      { step: 6, time: "PM", name: "Nourishing Oil Cleanser", desc: "Melts makeup + nourishes" },
      { step: 7, time: "PM", name: "Retinol Night Renew", desc: "Overnight cell renewal" },
      { step: 8, time: "PM", name: "Rich Night Cream", desc: "Deep repair while you sleep" },
    ],
  },
  {
    id: "oily", name: "Oily Skin", emoji: "💚", desc: "Shine, enlarged pores, breakouts", color: "#E8F5F0", accent: "#3D8B6E",
    routine: [
      { step: 1, time: "AM", name: "Foaming Gel Cleanser", desc: "Removes excess oil deeply" },
      { step: 2, time: "AM", name: "Pore Refiner Toner", desc: "Balances pH, tightens pores" },
      { step: 3, time: "AM", name: "Niacinamide Serum 10%", desc: "Controls oil, shrinks pores" },
      { step: 4, time: "AM", name: "Oil-Free Moisturizer", desc: "Hydration without heaviness" },
      { step: 5, time: "AM", name: "Mattifying SPF 50", desc: "Protects + controls shine" },
      { step: 6, time: "PM", name: "Salicylic Acid Cleanser", desc: "Clears congestion overnight" },
      { step: 7, time: "PM", name: "BHA Exfoliant", desc: "Unclogs pores, refines texture" },
      { step: 8, time: "PM", name: "Lightweight Night Gel", desc: "Balances while you sleep" },
    ],
  },
  {
    id: "combination", name: "Combination", emoji: "🌿", desc: "Oily T-zone, dry cheeks", color: "#F2FAF6", accent: "#3D8B6E",
    routine: [
      { step: 1, time: "AM", name: "Balanced Gel Cleanser", desc: "Works for both zones" },
      { step: 2, time: "AM", name: "Balancing Essence", desc: "Normalizes oil production" },
      { step: 3, time: "AM", name: "Vitamin C Brightener", desc: "Even-tones mixed skin" },
      { step: 4, time: "AM", name: "Zone-Target Moisturizer", desc: "Light on T-zone, rich on cheeks" },
      { step: 5, time: "AM", name: "SPF 50 Daily Shield", desc: "Non-greasy UV protection" },
      { step: 6, time: "PM", name: "Micellar Oil Cleanser", desc: "Thorough yet balanced" },
      { step: 7, time: "PM", name: "AHA Glow Peel", desc: "Refines texture evenly" },
      { step: 8, time: "PM", name: "Dual-Action Night Cream", desc: "Balances while repairing" },
    ],
  },
  {
    id: "sensitive", name: "Sensitive Skin", emoji: "🌷", desc: "Redness, reactive, easily irritated", color: "#FEF0F0", accent: "#E05C7A",
    routine: [
      { step: 1, time: "AM", name: "Fragrance-Free Cleanser", desc: "Ultra-gentle, calming formula" },
      { step: 2, time: "AM", name: "Soothing Centella Toner", desc: "Reduces redness instantly" },
      { step: 3, time: "AM", name: "Ceramide Barrier Serum", desc: "Strengthens skin's shield" },
      { step: 4, time: "AM", name: "Calming Moisturizer", desc: "No irritants, pure comfort" },
      { step: 5, time: "AM", name: "Mineral SPF 50", desc: "Physical UV block, no sting" },
      { step: 6, time: "PM", name: "Micellar Water Cleanse", desc: "No-rinse gentle removal" },
      { step: 7, time: "PM", name: "Azelaic Acid Serum", desc: "Fades redness, no irritation" },
      { step: 8, time: "PM", name: "Oat & Aloe Night Balm", desc: "Soothes and repairs overnight" },
    ],
  },
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Index() {
  const [activeSkin, setActiveSkin] = useState("dry");
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const skin = skinTypes.find((s) => s.id === activeSkin)!;

  useReveal();

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navScrolled ? "nav-blur shadow-sm" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.6rem", fontWeight: 600, color: "var(--forest)" }}>
              Lumière
            </span>
            <span className="text-xs tracking-widest font-medium uppercase" style={{ color: "var(--mint)" }}>Skin</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {[["products", "Products"], ["skin-guide", "Skin Guide"], ["routines", "Routines"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="text-sm font-medium transition-colors"
                style={{ color: "var(--forest)", opacity: 0.65 }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.color = "var(--mint)"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "0.65"; (e.target as HTMLElement).style.color = "var(--forest)"; }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="btn-outline" style={{ padding: "0.6rem 1.4rem" }}>Sign In</button>
            <button className="btn-primary" style={{ padding: "0.6rem 1.4rem" }}>Shop Now</button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: "var(--forest)" }}>
            <Icon name={menuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-6 flex flex-col gap-4" style={{ background: "rgba(253,250,246,0.97)" }}>
            {[["products", "Products"], ["skin-guide", "Skin Type Guide"], ["routines", "Routines"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-left text-base font-medium" style={{ color: "var(--forest)" }}>
                {label}
              </button>
            ))}
            <button className="btn-primary w-full justify-center mt-2">Shop Now</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="mesh-bg min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="animate-float-up stagger-1">
              <span className="section-tag">✦ Science-backed skincare</span>
            </div>

            <h1 className="mt-6 animate-float-up stagger-2"
              style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 300, lineHeight: 1.08, color: "var(--forest)" }}>
              Your skin,
              <br /><em style={{ fontStyle: "italic" }}>perfectly</em>
              <br /><span className="gradient-text">nourished.</span>
            </h1>

            <p className="mt-6 text-base leading-relaxed animate-float-up stagger-3"
              style={{ color: "var(--forest)", opacity: 0.65, maxWidth: 420 }}>
              Tailored routines and premium formulas for every skin type — because your skin deserves a plan that actually works.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-float-up stagger-4">
              <button className="btn-primary" onClick={() => scrollTo("routines")}>
                <Icon name="Sparkles" size={16} />
                Find My Routine
              </button>
              <button className="btn-outline" onClick={() => scrollTo("products")}>
                Shop Products
              </button>
            </div>

            <div className="mt-12 flex gap-8 animate-float-up stagger-5">
              {[{ val: "50K+", label: "Happy customers" }, { val: "4.9★", label: "Average rating" }, { val: "12+", label: "Skin routines" }].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.75rem", fontWeight: 600, color: "var(--mint)" }}>{s.val}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--forest)", opacity: 0.5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-scale stagger-2">
            <div className="absolute inset-0 rounded-[3rem]"
              style={{ background: "linear-gradient(135deg, rgba(61,139,110,0.15), rgba(240,113,74,0.10))", transform: "rotate(3deg) scale(1.03)" }} />
            <img src={HERO_IMG} alt="Skincare" className="relative rounded-[3rem] w-full object-cover shadow-2xl" style={{ height: 520 }} />
            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl" style={{ background: "white" }}>
              <span className="text-2xl">✨</span>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--forest)" }}>Glow in 14 days</div>
                <div className="text-xs" style={{ color: "var(--mint)" }}>Clinically tested</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="py-10 px-6 border-y" style={{ borderColor: "rgba(61,139,110,0.12)" }}>
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-10">
          {[
            { icon: "Leaf", text: "100% Natural Ingredients" },
            { icon: "FlaskConical", text: "Dermatologist Tested" },
            { icon: "Truck", text: "Free Shipping $50+" },
            { icon: "RotateCcw", text: "30-Day Returns" },
            { icon: "Shield", text: "Cruelty-Free & Vegan" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--mint-light)" }}>
                <Icon name={f.icon} fallback="Leaf" size={14} style={{ color: "var(--mint)" }} />
              </div>
              <span className="text-sm font-medium" style={{ color: "var(--forest)", opacity: 0.7 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="section-tag">Our Collection</span>
            <h2 className="mt-5" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 400, color: "var(--forest)" }}>
              Formulas that <em>actually</em> work
            </h2>
            <p className="mt-3 text-sm" style={{ color: "var(--forest)", opacity: 0.55 }}>Thoughtfully crafted for visible results</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <div key={p.id} className="card-hover cursor-pointer reveal"
                style={{ transitionDelay: `${i * 0.07}s`, background: p.color, border: "1px solid rgba(0,0,0,0.05)" }}>
                <div className="relative p-8 pb-6">
                  {p.badge && (
                    <span className="product-badge" style={{ background: p.badgeColor! }}>{p.badge}</span>
                  )}
                  <div className="text-6xl mb-6 mt-2">{p.emoji}</div>
                  <div className="text-xs font-medium tracking-wide uppercase mb-2" style={{ color: "var(--mint)", opacity: 0.85 }}>{p.tag}</div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.4rem", fontWeight: 500, color: "var(--forest)" }}>{p.name}</h3>
                  <p className="text-sm mt-1.5 mb-5" style={{ color: "var(--forest)", opacity: 0.6 }}>{p.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 600, color: "var(--forest)" }}>{p.price}</span>
                    <button className="btn-primary" style={{ padding: "0.55rem 1.1rem", fontSize: "0.78rem" }}>
                      <Icon name="ShoppingBag" size={13} />
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKIN TYPE GUIDE ── */}
      <section id="skin-guide" className="py-24 px-6" style={{ background: "linear-gradient(180deg, #F2FAF6 0%, #FDFAF6 100%)" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <span className="section-tag">Skin Type Guide</span>
            <h2 className="mt-5" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--forest)", lineHeight: 1.2 }}>
              Not sure what<br /><em>your skin needs?</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--forest)", opacity: 0.6, maxWidth: 380 }}>
              Every skin type has unique needs. Learn to read yours and choose the routine that will genuinely transform your skin.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {skinTypes.map((st) => {
                const isActive = activeSkin === st.id;
                return (
                  <div key={st.id} onClick={() => { setActiveSkin(st.id); scrollTo("routines"); }}
                    className="p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300"
                    style={{
                      borderColor: isActive ? "var(--mint)" : "rgba(61,139,110,0.15)",
                      background: isActive ? "var(--mint-light)" : "white",
                    }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg mb-3 transition-all duration-300"
                      style={{ background: isActive ? "var(--mint)" : st.color }}>
                      {st.emoji}
                    </div>
                    <div className="font-semibold text-sm" style={{ color: "var(--forest)" }}>{st.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--forest)", opacity: 0.55 }}>{st.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="relative">
              <div className="absolute -top-6 -right-6 w-48 h-48 rounded-full"
                style={{ background: "rgba(240,113,74,0.08)", filter: "blur(40px)" }} />
              <img src={MODEL_IMG} alt="Healthy glowing skin"
                className="rounded-[2.5rem] w-full object-cover shadow-xl relative"
                style={{ height: 480, objectPosition: "center top" }} />
              <div className="absolute -bottom-4 -right-4 px-5 py-3 rounded-2xl shadow-lg" style={{ background: "white" }}>
                <div className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--mint)" }}>Expert tip</div>
                <div className="text-sm font-medium mt-0.5" style={{ color: "var(--forest)" }}>Consistency = results</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROUTINES ── */}
      <section id="routines" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <span className="section-tag">Pre-built Routines</span>
            <h2 className="mt-5" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 400, color: "var(--forest)" }}>
              Your complete <em>daily ritual</em>
            </h2>
          </div>

          {/* Skin tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
            {skinTypes.map((st) => (
              <button key={st.id} onClick={() => setActiveSkin(st.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
                style={{
                  background: activeSkin === st.id ? "var(--mint)" : "white",
                  color: activeSkin === st.id ? "white" : "var(--forest)",
                  border: `2px solid ${activeSkin === st.id ? "var(--mint)" : "rgba(61,139,110,0.2)"}`,
                }}>
                <span>{st.emoji}</span>{st.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 reveal">
            {/* AM */}
            <div>
              <div className="flex items-center gap-2 mb-5 px-4 py-2 rounded-full w-fit" style={{ background: "#FFFAEB" }}>
                <span>🌅</span>
                <span className="text-sm font-semibold" style={{ color: "#A07010" }}>Morning Routine</span>
              </div>
              <div className="flex flex-col gap-3">
                {skin.routine.filter((r) => r.time === "AM").map((step) => (
                  <div key={step.step} className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-200 hover:shadow-md"
                    style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)" }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: skin.color, color: skin.accent }}>{step.step}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm" style={{ color: "var(--forest)" }}>{step.name}</div>
                      <div className="text-xs mt-0.5" style={{ color: "var(--forest)", opacity: 0.55 }}>{step.desc}</div>
                    </div>
                    <button className="text-xs px-3 py-1.5 rounded-full font-medium flex-shrink-0 transition-all hover:scale-105"
                      style={{ background: "var(--mint-light)", color: "var(--mint)" }}>+ Add</button>
                  </div>
                ))}
              </div>
            </div>

            {/* PM */}
            <div>
              <div className="flex items-center gap-2 mb-5 px-4 py-2 rounded-full w-fit" style={{ background: "#EEE8F8" }}>
                <span>🌙</span>
                <span className="text-sm font-semibold" style={{ color: "#6B3FA0" }}>Evening Routine</span>
              </div>
              <div className="flex flex-col gap-3">
                {skin.routine.filter((r) => r.time === "PM").map((step) => (
                  <div key={step.step} className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-200 hover:shadow-md"
                    style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)" }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: "#EEE8F8", color: "#6B3FA0" }}>{step.step}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm" style={{ color: "var(--forest)" }}>{step.name}</div>
                      <div className="text-xs mt-0.5" style={{ color: "var(--forest)", opacity: 0.55 }}>{step.desc}</div>
                    </div>
                    <button className="text-xs px-3 py-1.5 rounded-full font-medium flex-shrink-0 transition-all hover:scale-105"
                      style={{ background: "var(--mint-light)", color: "var(--mint)" }}>+ Add</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-12 reveal">
            <button className="btn-coral">
              <Icon name="ShoppingBag" size={16} />
              Get This Full Routine — Save 20%
            </button>
          </div>
        </div>
      </section>

      {/* ── DARK BANNER ── */}
      <section className="py-24 px-6 overflow-hidden" style={{ background: "linear-gradient(135deg, var(--forest) 0%, #2A5C45 100%)" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.85)", fontFamily: "DM Sans, sans-serif" }}>
              ✦ Real results
            </span>
            <h2 className="mt-6" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.15, color: "white" }}>
              Visible change<br /><em>in just 14 days</em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Our customers see measurable improvement in skin texture, hydration, and radiance within two weeks of consistent use.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6">
              {[{ val: "94%", label: "saw improved hydration" }, { val: "89%", label: "reduced pore appearance" }, { val: "97%", label: "would recommend us" }].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2rem", fontWeight: 600, color: "var(--peach)" }}>{s.val}</div>
                  <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <button className="btn-primary mt-10" style={{ background: "var(--peach)", color: "var(--forest)" }}>
              <Icon name="ArrowRight" size={16} />
              Start Your Journey
            </button>
          </div>

          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <img src={PRODUCTS_IMG} alt="Skincare products"
              className="rounded-[2.5rem] w-full object-cover shadow-2xl"
              style={{ height: 420 }} />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div style={{ maxWidth: 280 }}>
              <div className="flex items-center gap-2 mb-4">
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 600, color: "var(--forest)" }}>Lumière</span>
                <span className="text-xs tracking-widest font-medium uppercase" style={{ color: "var(--mint)" }}>Skin</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--forest)", opacity: 0.55 }}>
                Science-backed skincare for every skin type. Your glow starts here.
              </p>
            </div>

            <div className="flex flex-wrap gap-12">
              {[
                { heading: "Shop", links: ["All Products", "Serums", "Moisturizers", "SPF", "Bundles"] },
                { heading: "Learn", links: ["Skin Type Quiz", "Routines", "Ingredients", "Blog"] },
                { heading: "Help", links: ["Contact", "Shipping", "Returns", "FAQ"] },
              ].map((col) => (
                <div key={col.heading}>
                  <div className="text-sm font-semibold mb-4" style={{ color: "var(--forest)" }}>{col.heading}</div>
                  <div className="flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <a key={link} href="#" className="text-sm transition-opacity hover:opacity-100"
                        style={{ color: "var(--forest)", opacity: 0.5 }}>{link}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
            style={{ borderTop: "1px solid rgba(61,139,110,0.12)", color: "var(--forest)", opacity: 0.45 }}>
            <span>© 2026 Lumière Skin. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-80">Privacy Policy</a>
              <a href="#" className="hover:opacity-80">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}