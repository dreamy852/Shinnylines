import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TabId } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'home', label: '精選首頁' },
  { id: 'gallery', label: '典藏畫廊' },
  { id: 'rationale', label: '品牌理念' },
  { id: 'comments', label: '藏家心語' },
  { id: 'craft', label: '鑑玉工藝' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (tab: TabId) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/92 backdrop-blur-md border-b border-[#E2E4E0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element lowercase brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="font-serif text-2xl font-semibold tracking-wide text-[#111211] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A]"
        >
          shinnylines
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="主導覽列"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-[#5A605D]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border-b-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] ${
                  isActive
                    ? 'text-[#0F4C3A] border-[#0F4C3A] font-semibold'
                    : 'border-transparent hover:text-[#111211] hover:border-[#111211]/30'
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
            className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] focus-visible:ring-offset-2 ${
              activeTab === 'contact'
                ? 'bg-[#0B392B] text-white'
                : 'bg-[#111211] text-white hover:bg-[#0F4C3A]'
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#111211] hover:bg-[#EFEFED] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E4E0] bg-[#F8F8F6] px-5 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full text-left px-3 py-3 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0F4C3A]/10 text-[#0F4C3A] font-semibold'
                    : 'text-[#111211] hover:bg-[#EFEFED]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E2E4E0] flex gap-2">
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="flex-1 px-4 py-3 text-sm font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
            >
              聯絡我們
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className="px-4 py-3 text-sm font-medium text-[#111211] bg-[#EFEFED] transition-colors cursor-pointer whitespace-nowrap"
            >
              Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
