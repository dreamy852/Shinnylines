import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, LOGO_URL } from '../data/jadeCatalog';
import { TabId } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'home', label: '精選首頁' },
  { id: 'gallery', label: '珠寶畫廊' },
  { id: 'rationale', label: '品牌物語' },
  { id: 'comments', label: '心動筆記' },
  { id: 'craft', label: '尺寸與保養' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (tab: TabId) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E6D4E5]">
      {/* Iridescent Rose Pink, Lavender & Turquoise Blue trim matching the user's background & logo */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo + Wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer rounded-xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187B7F]"
        >
          <span className="p-[1.5px] rounded-full bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
            <img
              src={LOGO_URL}
              alt={BRAND_NAME}
              className="w-9 h-9 object-cover object-top rounded-full bg-[#FDF8FB]"
            />
          </span>
          <span className="font-brand text-2xl tracking-wider text-[#2F2D2A]">
            {BRAND_NAME}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="主導覽列"
          className="hidden md:flex items-center gap-8 text-[13px] font-normal tracking-wider text-[#6E6670]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border-b-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187B7F] ${
                  isActive
                    ? 'text-[#187B7F] border-[#187B7F] font-medium'
                    : 'border-transparent hover:text-[#B55477] hover:border-[#F29AC7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('contact')}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2 rounded-xl text-xs font-medium tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187B7F] focus-visible:ring-offset-2 ${
              activeTab === 'contact'
                ? 'bg-[#136568] text-white'
                : 'bg-[#187B7F] text-white hover:bg-[#136568]'
            }`}
          >
            聯絡我們
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '關閉導覽選單' : '開啟導覽選單'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#2F2D2A] hover:bg-[#FCEEF6] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6D4E5] bg-white/95 backdrop-blur-md px-5 py-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FCEEF6] via-[#F4EEFC] to-[#E8F7F8] text-[#187B7F] font-medium'
                    : 'text-[#2F2D2A] hover:bg-[#FCEEF6]/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E6D4E5] flex gap-2">
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer whitespace-nowrap"
            >
              聯絡我們
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className="px-4 py-3 rounded-xl text-sm font-medium text-[#9E4566] bg-[#FCEEF6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
