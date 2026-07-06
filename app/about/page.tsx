"use client";

import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      <main className="bg-[#FDFCFB] min-h-screen">
        
        {/* Hero */}
        <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="text-[10px] font-sans uppercase tracking-[0.4em] mb-6 text-[#8C8479]">The Ethos</div>
            <h1 className="text-5xl md:text-7xl lg:text-[110px] font-serif font-black text-[#1A1A1A] tracking-tighter uppercase leading-[0.85] mb-8">
              Fewer, <br className="hidden md:block" />
              <span className="italic font-light">Better</span> Things.
            </h1>
            <p className="max-w-xl mx-auto text-lg md:text-xl text-[#1A1A1A]/80 font-serif leading-relaxed">
              We are challenging the culture of rapid consumption by designing objects intended to last a lifetime.
            </p>
          </motion.div>
        </section>

        {/* Big Image Grid */}
        <section className="px-6 max-w-7xl mx-auto pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-[3/4] border-[12px] border-[#F5F2EE] shadow-2xl bg-white">
              <Image 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200"
                fill
                alt="Editorial clothing rack"
                className="object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:mt-32 relative aspect-[3/4] border-[12px] border-white shadow-xl bg-white">
              <Image 
                src="https://images.unsplash.com/photo-1434389678232-0695a58ab362?auto=format&fit=crop&q=80&w=1200"
                fill
                alt="Detail of fabric"
                className="object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Text Block */}
        <section className="py-24 bg-[#1A1A1A] text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-serif font-black tracking-tighter uppercase mb-10 leading-tight">
              Industrial Precision. <br /> Organic Form.
            </h2>
            <div className="h-px w-24 bg-white/20 mx-auto mb-10" />
            <p className="text-lg md:text-xl font-sans text-white/70 leading-relaxed max-w-2xl mx-auto">
              Aether was founded on the principle that the objects we surround ourselves with deeply influence our state of mind. 
              We seek harmony between brutalist industrial architecture and soft, organic naturalism. 
              Every collection is a study in essentialism.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            <div className="flex flex-col items-start border-t border-[#E5E1DB] pt-8">
              <div className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#8C8479] mb-4">01</div>
              <h3 className="text-2xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Material First</h3>
              <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
                We source only the finest raw materials, tracing them back to their origin. Uncompromising quality forms the foundation of every object we create.
              </p>
            </div>
            
            <div className="flex flex-col items-start border-t border-[#E5E1DB] pt-8">
              <div className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#8C8479] mb-4">02</div>
              <h3 className="text-2xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Master Craft</h3>
              <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
                Our production is entrusted exclusively to multi-generational artisans who understand that true perfection is found in the meticulous details.
              </p>
            </div>
            
            <div className="flex flex-col items-start border-t border-[#E5E1DB] pt-8">
              <div className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#8C8479] mb-4">03</div>
              <h3 className="text-2xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Timeless Utility</h3>
              <p className="font-sans text-sm text-[#1A1A1A]/80 leading-relaxed">
                Trends are temporary; utility is permanent. We design outside of seasonal cycles, creating pieces that remain relevant year after year.
              </p>
            </div>

          </div>
        </section>

        {/* Call to action */}
        <section className="py-24 border-t border-[#E5E1DB]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-8">
              Experience the Collection
            </h2>
            <Link href="/shop" className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] text-white text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-[#333] transition-colors">
              Explore Shop <ArrowRight size={14} />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
