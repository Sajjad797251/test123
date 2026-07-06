"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, User, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "New Arrivals", path: "/category/new" },
    { name: "Categories", path: "/categories" },
    { name: "Curated", path: "/curated" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#FDFCFB]/90 backdrop-blur-md border-b border-[#E5E1DB] py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setMobileMenuOpen(true)} className="p-2 -ml-2 text-[#1A1A1A] hover:opacity-50 transition-opacity">
              <Menu size={20} strokeWidth={1.5} />
            </button>
            <button className="p-2 text-[#1A1A1A] hover:opacity-50 transition-opacity">
              <Search size={18} strokeWidth={1.5} />
            </button>
          </div>

          <Link href="/" className="flex-1 lg:flex-none text-center lg:text-left text-2xl font-serif font-black tracking-tighter uppercase text-[#1A1A1A]">
            Aether.
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-[10px] uppercase tracking-widest font-sans font-bold text-[#1A1A1A] hover:opacity-50 transition-opacity"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 lg:gap-6 text-[11px] font-sans uppercase font-medium">
            <div className="hidden lg:flex relative items-center group w-48 xl:w-64">
              <input type="text" placeholder="Search for rare objects..." className="w-full bg-[#F5F2EE] border-none rounded-full px-6 py-2 text-xs font-sans focus:ring-1 focus:ring-[#D4CFC7] outline-none placeholder:text-[#8C8479]" />
              <div className="absolute right-4 text-[10px] font-sans opacity-40 uppercase">⌘K</div>
            </div>
            <Link href="/dashboard" className="hidden lg:block hover:opacity-50 transition-opacity">
              Account
            </Link>
            <Link href="/cart" className="relative flex items-center hover:opacity-50 transition-opacity">
              <span className="bg-[#1A1A1A] text-white px-2 py-0.5 rounded-full text-[9px] mr-1 z-10">
                2
              </span>
              <span>Bag</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[60] lg:hidden backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-[#FDFCFB] z-[70] p-6 lg:hidden overflow-y-auto border-r border-[#E5E1DB]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-xl font-serif font-black tracking-tighter uppercase text-[#1A1A1A]">Aether.</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 -mr-2 text-[#8C8479] hover:opacity-50 transition-opacity">
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-sans font-bold uppercase tracking-widest text-[#1A1A1A] hover:opacity-50 transition-opacity"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              
              <div className="mt-12 pt-8 border-t border-[#E5E1DB] flex flex-col gap-6">
                <Link href="/dashboard" className="flex items-center gap-3 text-[#1A1A1A] font-sans text-sm font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">
                  <User size={16} strokeWidth={1.5} />
                  Account
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
