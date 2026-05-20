"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─────────────────────────────────────────────
// KOMPONEN ANIMASI (SIHIR FADE-IN)
// ─────────────────────────────────────────────
const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ─────────────────────────────────────────────
// DATA LAYER — MENU LENGKAP & INTEGRASI PLUTO SPACE
// ─────────────────────────────────────────────
const WA_NUMBER = "6281211672745";

const MENU_CATEGORIES = [
  {
    id: "drinks",
    label: "☕ Minuman",
    items: [
      // Pluto Signature
      { id: "d1", name: "Dirty Latte", price: 29000, description: "Pluto Signature", badge: "Baru" },
      { id: "d2", name: "Montblanc", price: 27000, description: "Pluto Signature", badge: "Baru" },
      { id: "d3", name: "Tiramisu Latte", price: 26000, description: "Pluto Signature", badge: "Baru" },
      { id: "d4", name: "Cremé Brulle Latte", price: 26000, description: "Pluto Signature", badge: "Baru" },
      { id: "d5", name: "Sea Salt Butterscotch", price: 26000, description: "Pluto Signature" },
      { id: "d6", name: "Es Kopi Pluto", price: 22000, description: "Pluto Signature", badge: "Terlaris" },
      // Espresso Based
      { id: "e1", name: "Caramel Machiato", price: 25000, description: "Espresso Based" },
      { id: "e2", name: "Butterscotch", price: 24000, description: "Espresso Based" },
      { id: "e3", name: "Hazelnut Latte", price: 22000, description: "Espresso Based" },
      { id: "e4", name: "Caramel Latte", price: 22000, description: "Espresso Based" },
      { id: "e5", name: "Vanilla Latte", price: 22000, description: "Espresso Based" },
      { id: "e6", name: "Cafe Latte", price: 22000, description: "Espresso Based", badge: "Terlaris" },
      { id: "e7", name: "Mochaccino", price: 22000, description: "Espresso Based" },
      { id: "e8", name: "Cappucino", price: 22000, description: "Espresso Based" },
      { id: "e9", name: "Americano", price: 19000, description: "Espresso Based" },
      { id: "e10", name: "Espresso", price: 15000, description: "Espresso Based" },
      // Milk Based
      { id: "m1", name: "Matcha Strawberry", price: 26000, description: "Milk Based", badge: "Baru" },
      { id: "m2", name: "Rainbow", price: 24000, description: "Milk Based" },
      { id: "m3", name: "Strawberry Jam", price: 23000, description: "Milk Based" },
      { id: "m4", name: "Matcha", price: 21000, description: "Milk Based", badge: "Terlaris" },
      { id: "m5", name: "Taro Cheese Cream", price: 21000, description: "Milk Based" },
      { id: "m6", name: "Red Velvet", price: 20000, description: "Milk Based" },
      { id: "m7", name: "Royal Regal", price: 20000, description: "Milk Based" },
      { id: "m8", name: "Chocolate", price: 20000, description: "Milk Based" },
      { id: "m9", name: "Cookies n Cream", price: 20000, description: "Milk Based", badge: "Terlaris" },
      { id: "m10", name: "Strawberry Yakult", price: 20000, description: "Milk Based" },
      { id: "m11", name: "Mango Yakult", price: 20000, description: "Milk Based" },
      // Tea Based & Refreshment
      { id: "t1", name: "Olong Milk Tea", price: 21000, description: "Tea Based", badge: "Baru" },
      { id: "t2", name: "Peach Tea", price: 19000, description: "Tea Based" },
      { id: "t3", name: "Thai Tea", price: 19000, description: "Tea Based", badge: "Terlaris" },
      { id: "t4", name: "Lychee Tea", price: 18000, description: "Tea Based" },
      { id: "t5", name: "Lemon Tea", price: 18000, description: "Tea Based" },
      { id: "r1", name: "Jeco", price: 24000, description: "Refreshment" },
      { id: "r2", name: "Midnight Bloom", price: 24000, description: "Refreshment" },
      { id: "r3", name: "Kiwi Mojito", price: 23000, description: "Refreshment" },
      { id: "r4", name: "Lychee Mojito", price: 23000, description: "Refreshment" },
      { id: "r5", name: "Blue Ocean", price: 23000, description: "Refreshment" },
    ],
  },
  {
    id: "mains",
    label: "🍛 Makanan Utama",
    items: [
      // Rice Box
      { id: "rb1", name: "Chicken Sambal Matah", price: 28000, description: "Rice Box", badge: "Terlaris" },
      { id: "rb2", name: "Chicken Salted Egg", price: 28000, description: "Rice Box", badge: "Terlaris" },
      { id: "rb3", name: "Chicken Curry Katsu", price: 27000, description: "Rice Box", badge: "Terlaris" },
      { id: "rb4", name: "Chicken BBQ", price: 26000, description: "Rice Box", badge: "Terlaris" },
      { id: "rb5", name: "Chicken Poprock", price: 26000, description: "Rice Box" },
      { id: "rb6", name: "Chicken Blackpepper", price: 26000, description: "Rice Box" },
      { id: "rb7", name: "Chicken Hot Mentai", price: 26000, description: "Rice Box" },
      { id: "rb8", name: "Chicken Teriyaki", price: 26000, description: "Rice Box", badge: "Terlaris" },
      // Beef Series
      { id: "bs1", name: "Beef Blackpepper", price: 36000, description: "Beef Series", badge: "Baru" },
      { id: "bs2", name: "Beef BBQ", price: 36000, description: "Beef Series", badge: "Baru" },
      { id: "bs3", name: "Beef Bulgogi", price: 36000, description: "Beef Series", badge: "Baru" },
      { id: "bs4", name: "Beef Teriyaki", price: 36000, description: "Beef Series", badge: "Baru" },
      // Other Menu
      { id: "om1", name: "Nasi Goreng", price: 22000, description: "Menu Lainnya" },
      { id: "om2", name: "Mie Nyemek", price: 18000, description: "Menu Lainnya", badge: "Terlaris" },
    ],
  },
  {
    id: "snacks",
    label: "🥐 Cemilan & Dessert",
    items: [
      // Dessert
      { id: "ds1", name: "Matcha Toast", price: 25000, description: "Dessert", badge: "Terlaris" },
      { id: "ds2", name: "Pancake", price: 20000, description: "Dessert", badge: "Terlaris" },
      { id: "ds3", name: "Roti Bakar", price: 18000, description: "Dessert" },
      { id: "ds4", name: "Ice Cream Sundae", price: 18000, description: "Dessert", badge: "Baru" },
      // Side Plates
      { id: "sp1", name: "Mix Platter", price: 25000, description: "Cemilan Ringan", badge: "Terlaris" },
      { id: "sp2", name: "Dimsum Mentai", price: 22000, description: "Cemilan Ringan" },
      { id: "sp3", name: "Dimsum", price: 19000, description: "Cemilan Ringan" },
      { id: "sp4", name: "Tahu Cabe Garam", price: 18000, description: "Cemilan Ringan", badge: "Terlaris" },
      { id: "sp5", name: "Crispy Mushroom", price: 18000, description: "Cemilan Ringan" },
      { id: "sp6", name: "Cireng Rujak", price: 18000, description: "Cemilan Ringan" },
      { id: "sp7", name: "French Fries", price: 18000, description: "Cemilan Ringan" },
    ],
  },
];

const TESTIMONIALS = [
  { id: 1, name: "Bintang Pratama", role: "Freelance Designer", text: "Suasana paling pas buat nugas. WiFi kencang, kopinya juara, dan playlist lagunya gak berisik. Best creative space di Cikampek!" },
  { id: 2, name: "Amanda Sari", role: "Mahasiswa", text: "Matcha Toast-nya wajib coba! Harga ramah di kantong pelajar, tapi rasa dan vibes tempatnya kerasa banget mewahnya." },
  { id: 3, name: "Reza Mahendra", role: "Coffee Enthusiast", text: "Dirty Latte mereka punya balance espresso dan susu yang luar biasa. Selalu ada alasan untuk kembali ke Pluto." },
];

const SOCIAL_LINKS = { instagram: "https://www.instagram.com/pluto.space_?igsh=dWszZTgyYWppNHRt" };
const MAP_LINK = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.3121541312386!2d107.45890877473062!3d-6.353634162035314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6973004d4d1665%3A0xc34a621db332fc31!2sPluto%20Creative%20Space!5e0!3m2!1sid!2sid!4v1716300000000!5m2!1sid!2sid";

// ─────────────────────────────────────────────
// KOMPONEN PEMBANTU UI
// ─────────────────────────────────────────────
const MenuBadge = ({ label }: { label: string }) => (
  <span className="inline-block px-2.5 py-0.5 text-[9px] font-bold tracking-widest uppercase rounded-full bg-yellow-500 text-[#172e1d] shadow-sm">
    {label}
  </span>
);

const StarRating = () => (
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

// ─────────────────────────────────────────────
// HALAMAN UTAMA
// ─────────────────────────────────────────────
export default function PlutoLandingPage() {
  const [activeTab, setActiveTab] = useState("drinks");
  const [cart, setCart] = useState<{ [key: string]: { name: string; price: number; quantity: number } }>({});
  const [tableNumber, setTableNumber] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const activeMenu = MENU_CATEGORIES.find((c) => c.id === activeTab)?.items || [];

  // Fungsi Tambah ke Keranjang
  const addToCart = (item: any) => {
    setCart((prevCart) => {
      const existing = prevCart[item.id];
      return {
        ...prevCart,
        [item.id]: {
          name: item.name,
          price: item.price,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  // Fungsi Kurangi/Hapus dari Keranjang
  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => {
      const existing = prevCart[itemId];
      if (!existing) return prevCart;
      if (existing.quantity === 1) {
        const newCart = { ...prevCart };
        delete newCart[itemId];
        return newCart;
      }
      return {
        ...prevCart,
        [itemId]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  // Hitung Total Item dan Total Harga
  const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Fungsi Kirim Pesanan Massal ke WhatsApp
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableNumber) {
      alert("Silakan isi nomor meja Anda terlebih dahulu!");
      return;
    }
    if (totalItems === 0) {
      alert("Daftar belanjaan Anda masih kosong!");
      return;
    }

    let itemLines = "";
    Object.values(cart).forEach((item) => {
      itemLines += `- ${item.quantity}x *${item.name}* (@ ${(item.price / 1000)}K)\n`;
    });

    const text = `Halo Admin Pluto Space! 👋\nSaya mau pesan dari E-Menu di *Meja No. ${tableNumber}*:\n\n${itemLines}\n*Total Harga:* Rp ${totalPrice.toLocaleString("id-ID")}\n\nMohon segera diproses ya. Terima kasih!`;
    
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#172e1d] text-[#f4f1ea] selection:bg-white/30 selection:text-white scroll-smooth overflow-hidden relative">
      
      {/* ── DEKORASI BACKGROUND ── */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#f4f1ea 2px, transparent 2px)", backgroundSize: "40px 40px" }} />
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]" style={{ background: "radial-gradient(circle, #22c55e, transparent 70%)" }} />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[600px] w-[600px] translate-x-1/3 translate-y-1/3 rounded-full opacity-10 blur-[120px]" style={{ background: "radial-gradient(circle, #eab308, transparent 70%)" }} />

      {/* ── HEADER ── */}
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-6 py-5 backdrop-blur-md bg-[#172e1d]/80 border-b border-white/10 transition-all duration-500">
        <p className="font-serif text-lg font-semibold tracking-widest text-white">PLUTO</p>
        <nav className="hidden items-center gap-8 text-xs font-bold tracking-widest text-white/70 sm:flex">
          {["Vibe", "Menu", "Testimoni", "Lokasi"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} className="uppercase transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        
        {/* Tombol Daftar Belanjaan Bahasa Indonesia */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative rounded-full bg-white text-[#172e1d] font-bold px-4 py-2 text-xs flex items-center gap-2 hover:bg-yellow-400 transition-all active:scale-95 shadow-md"
        >
          🛍️ Daftar Belanjaan
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white font-sans text-[10px] animate-pulse">
              {totalItems}
            </span>
          )}
        </button>
      </header>

      <main className="relative z-10">
        {/* ── HERO SECTION ── */}
        <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center pt-20">
          <Reveal delay={100}>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-white/30"></span>
              #NEVERSTOPBREWING
              <span className="h-px w-8 bg-white/30"></span>
            </p>
          </Reveal>
          
          <Reveal delay={300}>
            <h1 className="font-serif text-6xl font-semibold uppercase leading-[1] tracking-tight text-white sm:text-8xl md:text-9xl relative">
              Pluto<br />Space
            </h1>
          </Reveal>
          
          <Reveal delay={500}>
            <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-white/80">
              Lebih dari sekadar secangkir kopi. Ini adalah ruang untuk merajut ide, bertukar cerita, dan merayakan kreativitas.
            </p>
          </Reveal>
          
          <Reveal delay={700}>
            <a href="#menu" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold tracking-wide text-[#172e1d] transition-all hover:bg-yellow-400 hover:shadow-xl hover:shadow-yellow-400/20 active:scale-95">
              Lihat Menu Lengkap
            </a>
          </Reveal>
        </section>

        {/* ── VIBE & GALLERY SECTION (DESAIN BENTO ASIMETRIS) ── */}
        <section id="vibe" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/10">
          <Reveal>
            <div className="mb-16 md:w-2/3">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-yellow-400">Filosofi Ruang</p>
              <h2 className="font-serif text-4xl font-medium text-white leading-tight mb-4">Ruang untuk <span className="italic text-white/60">semua versi</span> dirimu.</h2>
              <p className="text-sm text-white/70 leading-relaxed">
                Setiap sudut di Pluto dirancang untuk memberimu inspirasi. Baik itu meja sudut untuk fokus menyelesaikan deadline, maupun area tengah yang hangat untuk berdiskusi santai. Datang sebagai dirimu, pulang dengan ide baru.
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 md:row-span-2">
              <Reveal delay={100}>
                <div className="group relative overflow-hidden rounded-[2.5rem] bg-white/5 h-[300px] md:h-[516px] shadow-2xl">
                  <img src="/images/gallery-1.jpeg" alt="Suasana Pluto" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:-rotate-2 opacity-90 group-hover:opacity-100" />
                  <div className="absolute bottom-6 left-6 rounded-full bg-black/40 backdrop-blur-md px-5 py-2.5 border border-white/10 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4">
                    <p className="text-xs font-bold text-yellow-400 tracking-wider">✨ COZY CORNER</p>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal delay={200}>
                <div className="group relative overflow-hidden rounded-[2rem] bg-white/5 h-[250px] shadow-xl">
                  <img src="/images/gallery-2.jpeg" alt="Sudut Nyaman" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1 opacity-90 group-hover:opacity-100" />
                  <div className="absolute bottom-5 right-5 rounded-full bg-black/40 backdrop-blur-md px-5 py-2.5 border border-white/10 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4">
                    <p className="text-xs font-bold text-yellow-400 tracking-wider">☕ BREW TERBAIK</p>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="md:col-span-4">
              <Reveal delay={300}>
                <div className="group relative overflow-hidden rounded-[2rem] bg-white/5 h-[250px] shadow-xl">
                  <img src="/images/gallery-3.jpeg" alt="Detail Kopi" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                </div>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              <Reveal delay={400}>
                <div className="group relative overflow-hidden rounded-[2rem] bg-white/5 h-[250px] shadow-xl">
                  <img src="/images/gallery-4.jpeg" alt="Area Co-working" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2 opacity-90 group-hover:opacity-100" />
                  <div className="absolute top-5 left-5 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 border border-white/20 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <p className="text-[10px] font-bold text-white tracking-widest uppercase">Kreatif</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── MENU SECTION (SISTEM BAHASA INDONESIA) ── */}
        <section id="menu" className="relative py-24 bg-black/20 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <h2 className="mb-10 text-center font-serif text-4xl font-medium text-white">Daftar Menu.</h2>
            </Reveal>

            <Reveal delay={200}>
              <div className="mb-12 flex flex-wrap justify-center gap-3">
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 ${
                      activeTab === cat.id ? "bg-white text-[#172e1d] scale-105 shadow-lg" : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeMenu.map((item, index) => {
                const quantityInCart = cart[item.id]?.quantity || 0;
                return (
                  <Reveal key={item.id} delay={(index % 6) * 50}>
                    <article className="group relative flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/40 hover:bg-white/10">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-serif text-lg font-medium leading-tight text-[#f4f1ea] tracking-wide">
                            {item.name}
                          </h3>
                          <p className="font-sans text-md font-bold tracking-tight text-white whitespace-nowrap">
                            {(item.price / 1000)}K
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-[10px] font-medium tracking-widest uppercase text-white/50">{item.description}</p>
                          {item.badge && <MenuBadge label={item.badge} />}
                        </div>
                      </div>

                      {/* Kontrol Bahasa Indonesia */}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        {quantityInCart > 0 ? (
                          <div className="flex items-center justify-between bg-white/10 rounded-xl w-full p-1 border border-white/10">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="h-8 w-8 rounded-lg bg-white/5 font-bold hover:bg-red-500/20 text-red-400 text-sm transition-all"
                            >
                              -
                            </button>
                            <span className="font-sans font-bold text-xs text-white">
                              {quantityInCart} Terpilih
                            </span>
                            <button 
                              onClick={() => addToCart(item)}
                              className="h-8 w-8 rounded-lg bg-white/5 font-bold hover:bg-green-500/20 text-green-400 text-sm transition-all"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(item)}
                            className="w-full rounded-xl bg-white/10 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-white hover:text-[#172e1d] transition-all active:scale-95"
                          >
                            + Tambah Menu
                          </button>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIAL SECTION ── */}
        <section id="testimoni" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/10">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-yellow-400">Kata Mereka</p>
              <h2 className="font-serif text-4xl font-medium text-white">Cerita dari Meja Kami.</h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testi, index) => (
              <Reveal key={testi.id} delay={index * 200}>
                <div className="flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10">
                  <StarRating />
                  <p className="text-sm italic leading-relaxed text-white/80 flex-grow mb-6">"{testi.text}"</p>
                  <div>
                    <p className="font-serif text-lg font-medium text-white">{testi.name}</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">{testi.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── LOCATION & MAPS SECTION ── */}
        <section id="lokasi" className="relative py-24 bg-black/30 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <Reveal>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-yellow-400">Temukan Kami</p>
                <h2 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
                  Selalu ada kursi untukmu.
                </h2>
              </Reveal>
              
              <Reveal delay={200}>
                <address className="mt-10 not-italic">
                  <div className="mb-6 flex flex-col gap-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Alamat</p>
                    <p className="text-sm leading-relaxed text-white/80">
                      Jl. Raya Sukamanah, Pucung<br />Kec. Kota Baru, Cikampek
                    </p>
                  </div>
                  <div className="mb-8 flex flex-col gap-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">Jam Operasional</p>
                    <div className="space-y-1.5 text-sm text-white/80">
                      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                        <span>Setiap Hari</span>
                        <span className="font-sans font-medium text-white">10.00 AM – 12.00 AM</span>
                      </div>
                    </div>
                  </div>
                </address>
              </Reveal>
              
              <Reveal delay={400}>
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#172e1d] transition-all hover:bg-yellow-400 hover:shadow-xl hover:shadow-yellow-400/20 active:scale-95 sm:w-auto">
                  Buka di Google Maps
                </a>
              </Reveal>
            </div>
            
            <Reveal delay={300}>
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:aspect-video md:aspect-square">
                <iframe
                  src={MAP_LINK}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ── FOOTER SECTION ── */}
      <footer className="border-t border-white/10 px-6 py-12 bg-[#172e1d] relative z-10">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="font-serif text-lg font-semibold text-white tracking-widest">PLUTO SPACE</p>
              <p className="mt-1 text-[11px] text-white/50">© {new Date().getFullYear()} · All rights reserved.</p>
            </div>
            <nav>
              <Link href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/70 transition-colors hover:text-white hover:scale-105 duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span className="text-xs font-medium">@pluto.space_</span>
              </Link>
            </nav>
          </div>
        </Reveal>
      </footer>

      {/* ── SIDEBAR DAFTAR BELANJAAN (BAHASA INDONESIA) ── */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-all animate-fadeIn">
          <div className="flex-grow h-full" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="w-full max-w-md h-full bg-[#172e1d] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl relative z-10">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <h2 className="font-serif text-2xl font-bold text-white">🛍️ Daftar Belanjaan</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-white/50 hover:text-white font-bold font-sans text-sm h-8 w-8 rounded-full bg-white/5 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                {totalItems === 0 ? (
                  <p className="text-center text-sm text-white/40 py-12 italic">Daftar belanjaan kosong. Yuk pilih minuman segar dulu! ☕</p>
                ) : (
                  Object.entries(cart).map(([id, item]) => (
                    <div key={id} className="flex justify-between items-center border-b border-white/5 pb-3">
                      <div>
                        <p className="font-serif font-medium text-white">{item.name}</p>
                        <p className="text-xs text-white/70 font-sans font-bold">
                          Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-xl border border-white/10">
                        <button onClick={() => removeFromCart(id)} className="text-red-400 font-bold px-1 text-sm">-</button>
                        <span className="text-xs font-sans font-bold text-white">{item.quantity}</span>
                        <button onClick={() => addToCart({ id, name: item.name, price: item.price })} className="text-green-400 font-bold px-1 text-sm">+</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Form Pilihan Meja & Hitung Total Tagihan */}
            {totalItems > 0 && (
              <form onSubmit={handleCheckout} className="border-t border-white/10 pt-6 mt-auto">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm font-medium text-white/70">Total Tagihan ({totalItems} produk):</p>
                  <p className="text-xl font-bold text-white font-sans">
                    Rp {totalPrice.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-white/50 mb-2">
                    🔢 MASUKKAN NOMOR MEJA ANDA:
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 12"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-sans focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-[#172e1d] py-4 rounded-xl text-sm font-bold tracking-wide uppercase hover:bg-[#f4f1ea] hover:shadow-xl transition-all active:scale-[0.98]"
                >
                  🚀 Kirim Pesanan ke WhatsApp Kasir
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* BILAH NOTIFIKASI MELAYANG (BAHASA INDONESIA) */}
      {totalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-md bg-white text-[#172e1d] rounded-2xl shadow-2xl p-4 flex justify-between items-center transition-all">
          <div>
            <p className="text-xs font-bold font-sans">{totalItems} Menu Terpilih</p>
            <p className="text-sm font-black font-sans">Total: Rp {totalPrice.toLocaleString("id-ID")}</p>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="bg-[#172e1d] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-green-800 transition-colors"
          >
            Review Pesanan 🛒
          </button>
        </div>
      )}

    </div>
  );
}