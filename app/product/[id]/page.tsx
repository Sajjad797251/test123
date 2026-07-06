"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star, ChevronRight, ChevronLeft, Heart, Share2, ShieldCheck, Truck, RefreshCw, Minus, Plus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/lib/data";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0]; // Fallback for demo
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-24 pb-20 bg-[#FDFCFB]">
        
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 mb-8 mt-4 flex items-center gap-2 text-[9px] uppercase font-bold tracking-widest font-sans text-[#8C8479]">
          <Link href="/" className="hover:text-[#1A1A1A] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-[#1A1A1A] transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-[#1A1A1A] transition-colors">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-[#1A1A1A]">{product.name}</span>
        </div>

        {/* Product Details Section */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
          
          {/* Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 h-full">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar py-1 w-full md:w-20 lg:w-24 shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[3/4] w-20 md:w-full rounded-none overflow-hidden flex-shrink-0 transition-all border-[4px] border-white shadow-sm ${
                    activeImage === i ? "ring-1 ring-[#1A1A1A]" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Thumbnail ${i+1}`} fill className="object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
            
            <div 
              className="relative aspect-[4/5] md:aspect-auto md:h-[700px] w-full rounded-none overflow-hidden bg-white shadow-xl border-[12px] border-[#F5F2EE] cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-200 ${isZoomed ? 'scale-[2]' : 'scale-100'}`}
                style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : undefined}
                referrerPolicy="no-referrer"
                priority
              />
              {!isZoomed && (
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-zinc-900 shadow-sm border border-black/5">
                  Hover to zoom
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col py-4 lg:pr-12">
            <h1 className="text-4xl md:text-5xl font-serif font-black uppercase text-[#1A1A1A] tracking-tighter mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-[#1A1A1A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "" : "text-[#E5E1DB]"} />
                ))}
              </div>
              <span className="text-[10px] font-sans font-bold uppercase text-[#1A1A1A]">{product.rating}</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#8C8479] hover:text-[#1A1A1A] cursor-pointer transition-colors">
                {product.reviews} reviews
              </span>
            </div>
            
            <div className="text-3xl font-sans font-bold text-[#1A1A1A] mb-8">
              ${product.price}.00
            </div>
            
            <p className="text-sm text-[#1A1A1A]/80 font-sans leading-relaxed mb-10">
              {product.description}
            </p>

            <div className="h-px w-full bg-[#E5E1DB] mb-8" />

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center justify-between border border-[#E5E1DB] rounded-none px-4 py-3 sm:w-32 shrink-0 bg-[#F5F2EE]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors p-1"><Minus size={16} /></button>
                <span className="font-sans font-bold text-[#1A1A1A]">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors p-1"><Plus size={16} /></button>
              </div>
              
              <button className="flex-1 bg-[#1A1A1A] text-white rounded-none py-4 font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors shadow-none">
                Add to Bag
              </button>
              
              <button className="w-[52px] h-[52px] rounded-none border border-[#E5E1DB] flex items-center justify-center text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-[#F5F2EE] transition-colors shrink-0">
                <Heart size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E5E1DB]">
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3">
                <div className="w-10 h-10 rounded-full border border-[#E5E1DB] flex items-center justify-center text-[#1A1A1A]">
                  <Truck size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A]">Free Shipping</h4>
                  <p className="text-[9px] font-sans uppercase tracking-widest text-[#8C8479] mt-1">On orders over $200</p>
                </div>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3">
                <div className="w-10 h-10 rounded-full border border-[#E5E1DB] flex items-center justify-center text-[#1A1A1A]">
                  <RefreshCw size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A]">Free Returns</h4>
                  <p className="text-[9px] font-sans uppercase tracking-widest text-[#8C8479] mt-1">Within 30 days</p>
                </div>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3">
                <div className="w-10 h-10 rounded-full border border-[#E5E1DB] flex items-center justify-center text-[#1A1A1A]">
                  <ShieldCheck size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A]">Secure Checkout</h4>
                  <p className="text-[9px] font-sans uppercase tracking-widest text-[#8C8479] mt-1">256-bit encryption</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Specifications & Details Tabs */}
        <div className="max-w-7xl mx-auto px-6 mb-24">
          <div className="flex items-center gap-8 border-b border-[#E5E1DB] mb-8 overflow-x-auto no-scrollbar">
            <button className="py-4 text-[#1A1A1A] border-b-2 border-[#1A1A1A] text-[10px] font-sans font-bold uppercase tracking-widest whitespace-nowrap">Details & Specs</button>
            <button className="py-4 text-[#8C8479] hover:text-[#1A1A1A] border-b-2 border-transparent text-[10px] font-sans font-bold uppercase tracking-widest transition-colors whitespace-nowrap">Shipping & Returns</button>
            <button className="py-4 text-[#8C8479] hover:text-[#1A1A1A] border-b-2 border-transparent text-[10px] font-sans font-bold uppercase tracking-widest transition-colors whitespace-nowrap">Customer Reviews ({product.reviews})</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[#1A1A1A]/80 font-sans text-sm leading-relaxed">
            <div>
              <h3 className="text-lg font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Product Story</h3>
              <p className="mb-6">
                Every detail of the {product.name} has been meticulously crafted to provide an unparalleled experience. 
                We sourced the finest materials globally to ensure durability, aesthetics, and unmatched quality. 
                This is not just a product; it&apos;s a testament to our commitment to excellence.
              </p>
              <p>
                Designed in our studio in Stockholm, it reflects a minimalist philosophy where form follows function, 
                eliminating the unnecessary to focus purely on what matters.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Specifications</h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-between py-2 border-b border-[#E5E1DB]">
                  <span className="text-[#8C8479] text-[10px] uppercase font-bold tracking-widest">Material</span>
                  <span className="font-sans font-bold text-[#1A1A1A] text-sm">Premium Grade</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#E5E1DB]">
                  <span className="text-[#8C8479] text-[10px] uppercase font-bold tracking-widest">Weight</span>
                  <span className="font-sans font-bold text-[#1A1A1A] text-sm">0.45 kg</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#E5E1DB]">
                  <span className="text-[#8C8479] text-[10px] uppercase font-bold tracking-widest">Dimensions</span>
                  <span className="font-sans font-bold text-[#1A1A1A] text-sm">12&quot; x 8&quot; x 4&quot;</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#E5E1DB]">
                  <span className="text-[#8C8479] text-[10px] uppercase font-bold tracking-widest">Warranty</span>
                  <span className="font-sans font-bold text-[#1A1A1A] text-sm">Lifetime</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tighter text-[#1A1A1A] mb-8 uppercase">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {relatedProducts.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`} className="group cursor-pointer">
                <div className="relative w-full aspect-[4/5] bg-white shadow-xl mb-5 border-[12px] border-[#F5F2EE]">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    className="object-cover transition-opacity duration-700 group-hover:opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-serif font-medium text-[#1A1A1A] text-lg mb-1 line-clamp-1">{p.name}</h3>
                  <p className="text-[#8C8479] text-[11px] font-sans tracking-wider uppercase mb-1">{p.category}</p>
                  <span className="font-sans font-bold text-sm text-[#1A1A1A]">${p.price}.00</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}
