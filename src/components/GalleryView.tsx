import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Instagram, Lock, Search, ZoomIn } from 'lucide-react';
import { IG_HANDLE } from '../data/jadeCatalog';
import { JadePiece, JewelryCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface GalleryViewProps {
  catalog: JadePiece[];
  isAdmin: boolean;
  onInspectPiece: (piece: JadePiece) => void;
  onInquireIG: (piece: JadePiece) => void;
  onOpenAdmin: () => void;
}

const CATEGORIES: JewelryCategory[] = [
  '全部作品',
  '翡翠手鐲',
  '項鍊吊墜',
  '戒指耳飾',
  '典藏套組',
  '匠心紀實',
];

type SortOrder = 'default' | 'price-asc' | 'price-desc';

export const GalleryView: React.FC<GalleryViewProps> = ({
  catalog,
  isAdmin,
  onInspectPiece,
  onInquireIG,
  onOpenAdmin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<JewelryCategory>('全部作品');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const filteredPieces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      const matchCat =
        selectedCategory === '全部作品' || item.category === selectedCategory;
      const matchSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.grade.toLowerCase().includes(query) ||
        item.certCode.toLowerCase().includes(query) ||
        item.caption.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => (a.priceHKD ?? 9999999) - (b.priceHKD ?? 9999999));
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => (b.priceHKD ?? -1) - (a.priceHKD ?? -1));
    }
    return list;
  }, [catalog, selectedCategory, searchQuery, sortOrder]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
      {/* Gallery Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E2E4E0] pb-8">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#0F4C3A]">Lookbook & Archive</div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111211]">
            典藏畫廊
          </h1>
          <p className="text-sm sm:text-[15px] text-[#5A605D] leading-relaxed">
            所有作品均於自然散射日光下實拍呈現。點擊作品可放大檢視玉質紋理與證書數據；如需購買或索取 4K 自然光影片，請點擊聯絡 IG {IG_HANDLE}。
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#111211] bg-white border border-[#E2E4E0] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>{isAdmin ? 'Admin 上載照片與管理' : 'Admin Login'}</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#EFEFED] overflow-x-auto max-w-full">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111211] shadow-xs font-semibold'
                    : 'text-[#5A605D] hover:text-[#111211]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#5A605D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋作品名稱、Caption 或編號..."
              aria-label="搜尋典藏作品"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E2E4E0] text-[#111211] placeholder:text-[#5A605D]/70 focus:outline-none focus:border-[#0F4C3A]"
            />
          </div>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            aria-label="排序方式"
            className="px-3 py-2 text-xs bg-white border border-[#E2E4E0] text-[#111211] focus:outline-none focus:border-[#0F4C3A] cursor-pointer whitespace-nowrap shrink-0"
          >
            <option value="default">預設策展排序</option>
            <option value="price-asc">價格由低至高</option>
            <option value="price-desc">價格由高至低</option>
          </select>
        </div>
      </div>

      {/* Lookbook Gallery Grid */}
      {filteredPieces.length === 0 ? (
        <div className="bg-white border border-[#E2E4E0] p-12 text-center space-y-3">
          <div className="font-serif text-xl font-semibold text-[#111211]">
            目前沒有符合條件的典藏作品
          </div>
          <p className="text-sm text-[#5A605D]">
            請嘗試調整分類篩選或清除搜尋關鍵字。
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('全部作品');
              setSearchQuery('');
              setSortOrder('default');
            }}
            className="mt-2 px-5 py-2 text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer"
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredPieces.map((piece) => (
            <article key={piece.id} className="group flex flex-col space-y-4">
              <div
                onClick={() => onInspectPiece(piece)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectPiece(piece);
                  }
                }}
                className="relative aspect-[4/3] bg-[#EFEFED] border border-[#E2E4E0] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A]"
              >
                <ResilientImage
                  src={piece.image}
                  alt={piece.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-black/60 text-white p-2 backdrop-blur-xs">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#5A605D]">
                    <span>
                      {piece.category} · {piece.availability}
                    </span>
                    <span className="tabular-nums">{piece.certCode}</span>
                  </div>
                  <h2
                    onClick={() => onInspectPiece(piece)}
                    className="font-serif text-xl font-semibold text-[#111211] hover:text-[#0F4C3A] transition-colors cursor-pointer"
                  >
                    {piece.name}
                  </h2>
                  <p className="text-xs text-[#5A605D] leading-relaxed">
                    {piece.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E4E0] flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-[#111211] tabular-nums">
                    {piece.priceHKD !== null
                      ? `HK$ ${piece.priceHKD.toLocaleString()}`
                      : piece.availability === '匠心紀實'
                        ? '工坊紀實'
                        : '私訊詢價'}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onInspectPiece(piece)}
                      className="text-xs font-medium text-[#5A605D] hover:text-[#111211] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      細節
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquireIG(piece)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>IG {IG_HANDLE}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
