import Link from "next/link";
import { ArrowRight, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#FDFCFB] text-[#1A1A1A] py-20 px-6 border-t border-[#E5E1DB] mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        <div className="flex flex-col gap-6">
          <Link href="/" className="text-2xl font-serif font-black tracking-tighter uppercase text-[#1A1A1A]">
            Aether.
          </Link>
          <p className="text-[11px] font-sans leading-relaxed text-[#8C8479] max-w-xs uppercase tracking-wider">
            Redefining the modern shopping experience. Discover curated collections of premium lifestyle goods, carefully selected for the discerning individual.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="p-2 -ml-2 text-[#8C8479] hover:text-[#1A1A1A] transition-colors">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="p-2 text-[#8C8479] hover:text-[#1A1A1A] transition-colors">
              <Twitter size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="p-2 text-[#8C8479] hover:text-[#1A1A1A] transition-colors">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[#1A1A1A] font-sans font-bold text-[10px] uppercase tracking-widest mb-6">Shop</h4>
          <ul className="flex flex-col gap-4 text-sm font-sans">
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">New Arrivals</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Bestsellers</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Curated Collections</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">The Journal</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#1A1A1A] font-sans font-bold text-[10px] uppercase tracking-widest mb-6">Support</h4>
          <ul className="flex flex-col gap-4 text-sm font-sans">
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Track Order</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Returns & Exchanges</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Shipping Information</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">Customer Service</Link></li>
            <li><Link href="#" className="text-[#8C8479] hover:text-[#1A1A1A] transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#1A1A1A] font-sans font-bold text-[10px] uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-[11px] font-sans mb-4 text-[#8C8479] tracking-wider uppercase">Subscribe for early access to new launches, exclusive events, and curated content.</p>
          <form className="flex border-b border-[#E5E1DB] pb-2 focus-within:border-[#1A1A1A] transition-colors">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent w-full outline-none text-[#1A1A1A] text-sm font-sans placeholder:text-[#8C8479]"
            />
            <button type="submit" className="text-[#1A1A1A] hover:opacity-50 transition-colors">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[#E5E1DB] flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase font-sans font-bold tracking-widest text-[#8C8479]">
        <p>&copy; {new Date().getFullYear()} Aether. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-[#1A1A1A] transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-[#1A1A1A] transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-[#1A1A1A] transition-colors">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
