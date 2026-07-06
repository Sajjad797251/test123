"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trash2, Minus, Plus, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/lib/data";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { product: products[0], quantity: 1, size: "Default" },
    { product: products[1], quantity: 2, size: "One Size" }
  ]);

  const updateQuantity = (index: number, newQty: number) => {
    if (newQty < 1) return;
    const newItems = [...cartItems];
    newItems[index].quantity = newQty;
    setCartItems(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24 bg-[#FDFCFB] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-serif font-black text-[#1A1A1A] tracking-tighter uppercase mb-12">Shopping Bag</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-20 bg-[#FDFCFB] rounded-none border border-[#E5E1DB]">
              <h2 className="text-2xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Your bag is empty</h2>
              <p className="text-[#8C8479] mb-8 max-w-md mx-auto text-sm font-sans">Looks like you haven&apos;t added anything to your bag yet. Discover our curated collections.</p>
              <Link href="/shop" className="inline-flex items-center justify-center px-8 py-4 bg-[#1A1A1A] text-white rounded-none font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              
              {/* Cart Items */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="bg-[#FDFCFB] rounded-none p-6 md:p-8 border border-[#E5E1DB]">
                  <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-[#E5E1DB] text-[10px] font-sans font-bold text-[#8C8479] uppercase tracking-widest mb-6">
                    <div className="col-span-6">Product</div>
                    <div className="col-span-3 text-center">Quantity</div>
                    <div className="col-span-3 text-right">Total</div>
                  </div>

                  <div className="flex flex-col gap-8">
                    {cartItems.map((item, i) => (
                      <div key={i} className="flex flex-col md:grid md:grid-cols-12 gap-6 items-start md:items-center">
                        <div className="col-span-6 flex gap-6 w-full">
                          <Link href={`/product/${item.product.id}`} className="relative w-24 md:w-32 aspect-square rounded-none overflow-hidden border-[6px] border-[#F5F2EE] shrink-0">
                            <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" referrerPolicy="no-referrer" />
                          </Link>
                          <div className="flex flex-col justify-center">
                            <Link href={`/product/${item.product.id}`} className="font-serif font-black uppercase tracking-tighter text-[#1A1A1A] hover:opacity-50 transition-colors mb-1 text-lg">
                              {item.product.name}
                            </Link>
                            <p className="text-[#8C8479] text-[10px] font-sans uppercase tracking-widest mb-3">Variant: {item.size}</p>
                            <p className="text-[#1A1A1A] font-sans font-bold md:hidden mb-4">${item.product.price}.00</p>
                            <button 
                              onClick={() => removeItem(i)}
                              className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors flex items-center gap-1 text-[10px] font-sans uppercase font-bold tracking-widest self-start mt-auto"
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                          </div>
                        </div>
                        
                        <div className="col-span-3 flex items-center justify-between md:justify-center w-full md:w-auto">
                          <span className="md:hidden text-[#8C8479] text-[10px] font-sans uppercase font-bold tracking-widest">Quantity:</span>
                          <div className="flex items-center justify-between border border-[#E5E1DB] rounded-none px-3 py-2 w-28 bg-[#F5F2EE]">
                            <button onClick={() => updateQuantity(i, item.quantity - 1)} className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors p-1"><Minus size={14} /></button>
                            <span className="font-sans font-bold text-[#1A1A1A] text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(i, item.quantity + 1)} className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors p-1"><Plus size={14} /></button>
                          </div>
                        </div>

                        <div className="col-span-3 hidden md:flex justify-end font-sans font-bold text-[#1A1A1A] text-lg">
                          ${item.product.price * item.quantity}.00
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4">
                <div className="bg-[#FDFCFB] rounded-none p-8 border border-[#E5E1DB] sticky top-28">
                  <h2 className="text-2xl font-serif font-black tracking-tighter uppercase text-[#1A1A1A] mb-8">Order Summary</h2>
                  
                  <div className="flex flex-col gap-4 text-[#1A1A1A]/80 mb-8 font-sans text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-[#1A1A1A] font-bold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Shipping</span>
                      <span className="text-[#1A1A1A] font-bold">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Tax</span>
                      <span className="text-[#1A1A1A] font-bold">${tax.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="h-px w-full bg-[#E5E1DB] mb-6" />
                  
                  <div className="flex justify-between items-end mb-8">
                    <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#1A1A1A]">Total</span>
                    <span className="text-3xl font-sans font-bold text-[#1A1A1A]">${total.toFixed(2)}</span>
                  </div>
                  
                  <button className="w-full bg-[#1A1A1A] text-white rounded-none py-4 font-sans text-[10px] uppercase font-bold tracking-widest hover:bg-[#333] transition-colors mb-6 flex items-center justify-center gap-2">
                    Checkout <ArrowRight size={14} />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] uppercase font-sans font-bold tracking-widest text-[#8C8479]">
                    <ShieldCheck size={14} /> Secure encrypted checkout
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
