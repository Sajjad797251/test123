"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Star, TrendingUp, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products, categories } from "@/lib/data";

export default function Home() {
  const trendingProducts = products.filter(p => p.trending).slice(0, 4);
  const featuredProducts = products.filter(p => p.featured).slice(0, 2);

  return (
    <>
      <Navbar />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#FDFCFB]">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
              alt="Premium lifestyle hero"
              fill
              className="object-cover opacity-20"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#E5E1DB] mix-blend-multiply opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCFB] via-[#FDFCFB]/50 to-transparent" />
          </div>
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center mt-12 md:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[11px] font-sans uppercase tracking-[0.3em] mb-4 text-[#8C8479] inline-block">
                Season 04 — Essentialism
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-[110px] font-serif font-black text-[#1A1A1A] tracking-tighter leading-[0.85] mb-6">
                THE NEW <br className="hidden md:block" />
                <span className="italic font-light">STANDARD</span>
              </h1>
              <p className="max-w-xl mx-auto text-lg md:text-xl text-[#1A1A1A] font-serif leading-relaxed mb-10">
                A collection defining the intersection of industrial precision and sculptural organicism.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/shop" 
                  className="w-full sm:w-auto px-8 py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans hover:bg-[#333] transition-colors flex items-center justify-center gap-2"
                >
                  Explore Objects <ArrowRight size={14} />
                </Link>
                <Link 
                  href="/about" 
                  className="w-full sm:w-auto px-8 py-4 bg-[#F5F2EE] text-[#1A1A1A] text-[10px] uppercase tracking-widest font-sans hover:bg-[#E5E1DB] transition-colors flex items-center justify-center"
                >
                  Curation
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CATEGORIES MARQUEE */}
        <section className="py-6 border-y border-[#E5E1DB] bg-[#FDFCFB] overflow-hidden flex items-center">
          <div className="flex whitespace-nowrap animate-[marquee_25s_linear_infinite] gap-12 px-6">
            {[...categories, ...categories, ...categories].map((cat, i) => (
              <div key={i} className="flex items-center gap-12">
                <span className="text-[11px] font-sans uppercase tracking-[0.4em] opacity-30 text-[#1A1A1A]">{cat}</span>
                <div className="w-1 h-1 rounded-none bg-[#1A1A1A]/30" />
              </div>
            ))}
          </div>
        </section>

        {/* TRENDING PRODUCTS */}
        <section className="py-24 px-6 max-w-7xl mx-auto bg-[#FDFCFB]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#E5E1DB] pb-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tighter text-[#1A1A1A] mb-4 flex items-center gap-3">
                Trending Now
              </h2>
              <p className="text-[11px] font-sans uppercase tracking-widest text-[#8C8479]">Curated for the modern connoisseur.</p>
            </div>
            <Link href="/shop" className="group flex items-center gap-2 text-[10px] uppercase tracking-widest font-sans font-bold text-[#1A1A1A] hover:opacity-50 transition-opacity">
              View all products 
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {trendingProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/product/${product.id}`}>
                  <div className="relative w-full aspect-[4/5] bg-white shadow-xl mb-5 border-[12px] border-[#F5F2EE]">
                    <div className="absolute top-2 right-2 px-2 py-1 bg-[#1A1A1A] text-white text-[8px] uppercase tracking-tighter z-10">Trending</div>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-opacity duration-700 group-hover:opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                      <button className="w-full py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans hover:bg-[#333] transition-colors">
                        Quick Add
                      </button>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-serif font-medium text-[#1A1A1A] text-lg mb-1">{product.name}</h3>
                    <p className="text-[#8C8479] text-[11px] font-sans tracking-wider uppercase mb-1">{product.category}</p>
                    <span className="font-sans font-bold text-sm text-[#1A1A1A]">${product.price}.00</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FEATURED BANNER */}
        <section className="px-4 md:px-6 py-12 max-w-[1400px] mx-auto">
          <div className="relative rounded-none overflow-hidden bg-[#1A1A1A] text-white flex flex-col lg:flex-row min-h-[600px]">
            <div className="flex-1 p-12 lg:p-20 flex flex-col justify-center relative z-10 border-r border-white/10">
              <div className="text-[10px] font-sans uppercase tracking-[0.3em] opacity-60 mb-8">Flash Event</div>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-black tracking-tighter mb-6 leading-[0.85] uppercase">
                The Art of <br /> Understatement.
              </h2>
              <p className="text-white/70 text-sm md:text-base max-w-md mb-10 leading-relaxed font-sans">
                Explore the new essentials collection. Thoughtfully designed, responsibly crafted.
              </p>
              <div>
                <Link href="/collection/essentials" className="inline-flex items-center gap-2 border-b border-white/40 pb-1 font-sans text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity">
                  Explore Essentials <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="flex-1 relative min-h-[400px] lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?auto=format&fit=crop&q=80&w=1200"
                alt="Essentials collection"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#1A1A1A] mix-blend-multiply opacity-20" />
            </div>
          </div>
        </section>

        {/* NEW ARRIVALS & EDITORIAL */}
        <section className="py-24 px-6 max-w-7xl mx-auto bg-[#FDFCFB]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <div className="order-2 lg:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] mt-12 rounded-none overflow-hidden shadow-2xl border-[8px] border-white">
                  <Image 
                    src={featuredProducts[0].images[0]} 
                    alt={featuredProducts[0].name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-none overflow-hidden shadow-xl border-[8px] border-white">
                  <Image 
                    src={featuredProducts[1].images[0]} 
                    alt={featuredProducts[1].name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="absolute -bottom-10 -left-6 md:-left-12 bg-white/60 backdrop-blur-xl border border-white/40 p-6 md:p-8 rounded-2xl shadow-2xl max-w-xs">
                <div className="text-[9px] font-sans uppercase font-bold text-[#8C8479] mb-3">Trust Verified</div>
                <p className="text-[#1A1A1A] font-serif font-medium leading-relaxed mb-4">
                  &quot;The attention to detail and material quality is simply unparalleled. A true staple.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5E1DB] overflow-hidden relative">
                    <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" fill className="object-cover" alt="Reviewer" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-bold text-[#1A1A1A] uppercase tracking-wider">Sarah M.</p>
                    <p className="text-[10px] font-sans uppercase tracking-widest text-[#8C8479]">Verified</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:pl-10">
              <div className="text-[10px] font-sans uppercase tracking-[0.3em] mb-4 text-[#8C8479]">Heritage</div>
              <h2 className="text-4xl md:text-5xl lg:text-[70px] font-serif font-black tracking-tighter text-[#1A1A1A] mb-8 leading-[0.85] uppercase">
                Curated for <br /> modern living.
              </h2>
              <p className="text-sm font-sans text-[#1A1A1A]/80 leading-relaxed mb-8 max-w-md">
                We believe in fewer, better things. Each piece in our collection is rigorously tested and thoughtfully designed to bring lasting value to your everyday life. Quality that speaks for itself.
              </p>
              
              <ul className="space-y-6 mb-12">
                {[
                  "Ethically sourced premium materials",
                  "Award-winning minimal design",
                  "Lifetime guarantee on core collections"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-[#1A1A1A] font-sans text-sm">
                    <div className="text-[10px] tracking-widest opacity-40 font-bold uppercase">0{i+1}</div>
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link href="/about" className="inline-flex items-center justify-center px-8 py-4 bg-[#1A1A1A] text-white rounded-none font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors">
                Read our story
              </Link>
            </div>

          </div>
        </section>
        
      </main>

      <Footer />
    </>
  );
}
