"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products, categories } from "@/lib/data";
import { Filter, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24 bg-[#FDFCFB] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12 border-b border-[#E5E1DB] pb-8">
            <div>
              <div className="text-[10px] font-sans uppercase tracking-[0.3em] mb-4 text-[#8C8479]">Season 04</div>
              <h1 className="text-5xl md:text-7xl font-serif font-black text-[#1A1A1A] tracking-tighter uppercase leading-[0.85]">
                The Collection
              </h1>
            </div>
            
            <div className="flex items-center gap-4 text-[10px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A]">
              <button className="flex items-center gap-2 px-4 py-2 border border-[#E5E1DB] hover:bg-[#F5F2EE] transition-colors">
                <Filter size={14} /> Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#E5E1DB] hover:bg-[#F5F2EE] transition-colors">
                Sort By <ChevronDown size={14} />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Categories */}
            <div className="w-full lg:w-48 xl:w-56 shrink-0">
              <h3 className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8479] mb-6">Categories</h3>
              <div className="flex flex-row lg:flex-col gap-4 overflow-x-auto no-scrollbar pb-4 lg:pb-0">
                <button 
                  onClick={() => setActiveCategory("All")}
                  className={`text-left text-sm font-sans uppercase tracking-widest whitespace-nowrap transition-colors ${
                    activeCategory === "All" ? "font-bold text-[#1A1A1A]" : "text-[#8C8479] hover:text-[#1A1A1A]"
                  }`}
                >
                  All Objects
                </button>
                {categories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left text-sm font-sans uppercase tracking-widest whitespace-nowrap transition-colors ${
                      activeCategory === cat ? "font-bold text-[#1A1A1A]" : "text-[#8C8479] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map((product, i) => (
                  <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group cursor-pointer flex flex-col h-full"
                  >
                    <Link href={`/product/${product.id}`} className="flex flex-col h-full">
                      <div className="relative w-full aspect-[4/5] bg-white shadow-xl mb-5 border-[12px] border-[#F5F2EE] overflow-hidden">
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
                      
                      <div className="text-center mt-auto">
                        <h3 className="font-serif font-medium text-[#1A1A1A] text-lg mb-1">{product.name}</h3>
                        <p className="text-[#8C8479] text-[11px] font-sans tracking-wider uppercase mb-1">{product.category}</p>
                        <span className="font-sans font-bold text-sm text-[#1A1A1A]">${product.price}.00</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
