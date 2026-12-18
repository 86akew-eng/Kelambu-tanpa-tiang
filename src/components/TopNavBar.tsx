import React from 'react';
import { STORE_INFO } from '../data/productData';

interface TopNavBarProps {
  onOpenOrderDrawer: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ onOpenOrderDrawer }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#231F20]/10 bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#231F20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3A69]"
        >
          {STORE_INFO.brandName}
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5658]"
        >
          <a
            href="#varian"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#231F20] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3A69]"
          >
            Varian
          </a>
          <a
            href="#promo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#231F20] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3A69]"
          >
            Harga
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#231F20] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3A69]"
          >
            FAQ
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenOrderDrawer}
            className="min-h-10 rounded-lg bg-[#8E3A69] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#742D55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3A69] cursor-pointer"
          >
            Pesan Sekarang
          </button>
        </div>
      </div>
    </header>
  );
};
