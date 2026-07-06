"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Package, Heart, CreditCard, Settings, LogOut, ChevronRight, Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("orders");

  const menuItems = [
    { id: "orders", label: "Orders", icon: <Package size={18} /> },
    { id: "wishlist", label: "Wishlist", icon: <Heart size={18} /> },
    { id: "addresses", label: "Addresses", icon: <MapPin size={18} /> },
    { id: "payment", label: "Payment Methods", icon: <CreditCard size={18} /> },
    { id: "settings", label: "Account Settings", icon: <Settings size={18} /> },
  ];

  return (
    <>
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24 bg-[#FDFCFB] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-[#E5E1DB] pb-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif font-black text-[#1A1A1A] tracking-tighter uppercase mb-2">My Account</h1>
              <p className="text-[#8C8479] text-[11px] font-sans uppercase tracking-widest">Welcome back, Alexander.</p>
            </div>
            <button className="flex items-center gap-2 text-[#8C8479] hover:text-[#1A1A1A] transition-colors font-sans text-[10px] uppercase font-bold tracking-widest">
              <LogOut size={14} /> Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-[#FDFCFB] rounded-none p-6 border border-[#E5E1DB] flex flex-col gap-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-none transition-colors font-sans font-bold text-[10px] uppercase tracking-widest w-full text-left ${
                      activeTab === item.id 
                        ? "bg-[#1A1A1A] text-white" 
                        : "text-[#8C8479] hover:bg-[#F5F2EE] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {activeTab === "orders" && (
                <div className="bg-[#FDFCFB] rounded-none p-8 border border-[#E5E1DB]">
                  <h2 className="text-2xl font-serif font-black tracking-tighter uppercase text-[#1A1A1A] mb-8">Recent Orders</h2>
                  
                  <div className="flex flex-col gap-6">
                    {/* Order Item */}
                    <div className="border border-[#E5E1DB] rounded-none p-6 hover:border-[#1A1A1A] transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1DB] pb-4 mb-4">
                        <div className="flex items-center gap-8 text-sm">
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Order Placed</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">May 12, 2026</p>
                          </div>
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Total</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">$450.00</p>
                          </div>
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Order #</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">ORD-93821-X</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-[#1A1A1A] text-white text-[9px] font-bold uppercase tracking-widest rounded-none">
                          Delivered
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-none border-[4px] border-[#F5F2EE] bg-white overflow-hidden relative">
                            <Image src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200" fill className="object-cover" alt="Product" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-[#1A1A1A] uppercase">The Minimalist Chronograph</h4>
                            <p className="text-[10px] font-sans uppercase tracking-widest text-[#8C8479]">Qty: 1</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="hidden sm:block px-4 py-2 text-[9px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A] border border-[#E5E1DB] rounded-none hover:border-[#1A1A1A] hover:bg-[#F5F2EE] transition-colors">
                            Track Package
                          </button>
                          <button className="px-4 py-2 text-[9px] font-sans font-bold uppercase tracking-widest text-white bg-[#1A1A1A] rounded-none hover:bg-[#333] transition-colors">
                            Buy Again
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Order Item 2 */}
                    <div className="border border-[#E5E1DB] rounded-none p-6 hover:border-[#1A1A1A] transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1DB] pb-4 mb-4">
                        <div className="flex items-center gap-8 text-sm">
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Order Placed</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">April 28, 2026</p>
                          </div>
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Total</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">$145.00</p>
                          </div>
                          <div>
                            <p className="text-[#8C8479] text-[9px] font-sans uppercase tracking-widest mb-1">Order #</p>
                            <p className="font-sans font-bold text-[#1A1A1A] text-xs uppercase">ORD-88291-Y</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-[#F5F2EE] text-[#1A1A1A] border border-[#E5E1DB] text-[9px] font-bold uppercase tracking-widest rounded-none">
                          In Transit
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-none border-[4px] border-[#F5F2EE] bg-white overflow-hidden relative">
                            <Image src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=200" fill className="object-cover" alt="Product" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-[#1A1A1A] uppercase">Smart Ambient Lamp</h4>
                            <p className="text-[10px] font-sans uppercase tracking-widest text-[#8C8479]">Qty: 1</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="px-4 py-2 text-[9px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A] border border-[#E5E1DB] rounded-none hover:border-[#1A1A1A] hover:bg-[#F5F2EE] transition-colors">
                            Track Package
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab !== "orders" && (
                <div className="bg-[#FDFCFB] rounded-none p-8 border border-[#E5E1DB] flex flex-col items-center justify-center min-h-[400px] text-center">
                  <div className="w-16 h-16 bg-[#F5F2EE] rounded-full flex items-center justify-center text-[#8C8479] mb-6">
                    <Clock size={24} />
                  </div>
                  <h2 className="text-xl font-serif font-black uppercase tracking-tighter text-[#1A1A1A] mb-2">Coming Soon</h2>
                  <p className="text-[#8C8479] max-w-sm text-sm font-sans">This section of the dashboard is currently under construction. Check back later.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
