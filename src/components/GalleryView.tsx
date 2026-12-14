import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Lock,
  Search,
  ZoomIn,
} from 'lucide-react';
import { formatAvailabilityLabel, IG_HANDLE } from '../data/jadeCatalog';
import { JadePiece, JewelryCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface GalleryViewProps {
  catalog: JadePiece[];
  isAdmin: boolean;
  onInspectPiece: (piece: JadePiece) => void;
  onInquireIG: (piece: JadePiece) => void;
  onOpenAdmin: () => void;
}

interface PrimaryCategoryCard {
  id: JewelryCategory;
  title: string;
  subtitle: string;
  fallbackImage: string;
  matchCategories: JadePiece['category'][];
  accentTone: 'pink' | 'turquoise';
}

const PRIMARY_CATEGORIES: PrimaryCategoryCard[] = [
  {
    id: '平安扣',
    title: '平安扣',
    subtitle: '圓潤甜甜的小輪廓 · 鎖骨間的一抹清透',
    fallbackImage: '/src/assets/images/jade_carved_pendant_1797230701041.jpg',
    matchCategories: ['平安扣'],
    accentTone: 'pink',
  },
  {
    id: '吊墜',
    title: '吊墜',
    subtitle: '透亮水滴蛋面 · 像把清晨陽光戴在胸前',
    fallbackImage: '/src/assets/images/hero_jade_suite_1797230699372.jpg',
    matchCategories: ['吊墜', '項鍊吊墜', '典藏套組'],
    accentTone: 'turquoise',
  },
  {
    id: '手繩',
    title: '手繩',
    subtitle: '細緻絲編小手繩 · 跟手錶疊戴超有氣質',
    fallbackImage: '/src/assets/images/jade_cord_bracelet_1797232604176.jpg',
    matchCategories: ['手繩'],
    accentTone: 'turquoise',
  },
  {
    id: '戒指',
    title: '戒指',
    subtitle: '霧面拉絲 18K 金 · 指尖閃閃發亮的小心機',
    fallbackImage: '/src/assets/images/jade_cabochon_ring_1797230700861.jpg',
    matchCategories: ['戒指'],
    accentTone: 'pink',
  },
];

const ALL_SWITCHER_CATEGORIES: {
  id: JewelryCategory;
  label: string;
  match?: JadePiece['category'][];
}[] = [
  { id: '平安扣', label: '平安扣', match: ['平安扣'] },
  { id: '吊墜', label: '吊墜', match: ['吊墜', '項鍊吊墜', '典藏套組'] },
  { id: '手繩', label: '手繩', match: ['手繩'] },
  { id: '戒指', label: '戒指', match: ['戒指'] },
  { id: '手鐲耳飾', label: '手鐲 · 耳飾', match: ['手鐲耳飾', '翡翠手鐲', '戒指耳飾'] },
  { id: '匠心紀實', label: '工作室日常', match: ['匠心紀實'] },
  { id: '全部作品', label: '全部作品' },
];

type SortOrder = 'default' | 'price-asc' | 'price-desc';

export const GalleryView: React.FC<GalleryViewProps> = ({
  catalog,
  isAdmin,
  onInspectPiece,
  onInquireIG,
  onOpenAdmin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<JewelryCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const tab of ALL_SWITCHER_CATEGORIES) {
      if (!tab.match) {
        map[tab.id] = catalog.length;
      } else {
        map[tab.id] = catalog.filter((item) => tab.match!.includes(item.category)).length;
      }
    }
    return map;
  }, [catalog]);

  const filteredPieces = useMemo(() => {
    if (!selectedCategory) return [];
    const activeConfig = ALL_SWITCHER_CATEGORIES.find((c) => c.id === selectedCategory);
    const query = searchQuery.trim().toLowerCase();

    const list = catalog.filter((item) => {
      const matchCat =
        selectedCategory === '全部作品' ||
        (activeConfig?.match
          ? activeConfig.match.includes(item.category)
          : item.category === selectedCategory);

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

  const handleEnterCategory = (category: JewelryCategory) => {
    setSelectedCategory(category);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-10">
      {/* Gallery Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E6D4E5] pb-8">
        <div className="space-y-2 max-w-2xl">
          <div className="font-brand text-base italic text-[#B55477]">Lookbook &amp; Archive</div>
          <h1 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
            {selectedCategory ? `珠寶畫廊 · ${selectedCategory}` : '珠寶畫廊'}
          </h1>
          <p className="text-sm sm:text-[15px] font-light text-[#6E6670] leading-relaxed">
            {selectedCategory
              ? `點開作品可以放大看陽光下的小細節；喜歡的話歡迎私訊 IG ${IG_HANDLE} 帶回家。`
              : '先挑一個想逛的飾品分類吧，每一件都在自然日光下拍下最真實的模樣。'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-medium text-[#2F2D2A] bg-white/85 backdrop-blur-md border border-[#E6D4E5] hover:border-[#187B7F] hover:text-[#187B7F] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Lock className="w-3.5 h-3.5 text-[#B55477]" />
          <span>{isAdmin ? 'Admin 上載照片與管理' : 'Admin Login'}</span>
        </button>
      </div>

      {/* STEP 1: Category Selection Landing */}
      {selectedCategory === null ? (
        <div className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {PRIMARY_CATEGORIES.map((cat) => {
              const firstItem = catalog.find((item) =>
                cat.matchCategories.includes(item.category)
              );
              const coverImg = firstItem?.image || cat.fallbackImage;
              const count = categoryCounts[cat.id] ?? 0;
              const isPink = cat.accentTone === 'pink';

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleEnterCategory(cat.id)}
                  className="group text-left rounded-2xl bg-white/85 backdrop-blur-md border border-[#E6D4E5] hover:border-[#56CBD1] transition-all duration-200 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187B7F] flex flex-col shadow-xs"
                >
                  <div className="aspect-[4/3] w-full bg-[#F6EBF4] overflow-hidden relative">
                    <ResilientImage
                      src={coverImg}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    className={`p-6 sm:p-7 flex items-end justify-between gap-4 w-full ${
                      isPink
                        ? 'bg-gradient-to-r from-[#FCEEF6]/90 via-white/90 to-[#F4EEFC]/90'
                        : 'bg-gradient-to-r from-[#E6F8FA]/90 via-white/90 to-[#F4EEFC]/90'
                    }`}
                  >
                    <div className="space-y-1">
                      <div
                        className={`text-[11px] font-medium tabular-nums ${
                          isPink ? 'text-[#B55477]' : 'text-[#187B7F]'
                        }`}
                      >
                        {count} 件心動選物
                      </div>
                      <h2 className="font-grace text-2xl sm:text-3xl text-[#2F2D2A] group-hover:text-[#187B7F] transition-colors">
                        {cat.title}
                      </h2>
                      <p className="text-xs text-[#6E6670] font-light">{cat.subtitle}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isPink
                          ? 'text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] group-hover:bg-[#B55477] group-hover:text-white group-hover:border-[#B55477]'
                          : 'text-[#187B7F] bg-[#E8F7F8] border border-[#BDE7EA] group-hover:bg-[#187B7F] group-hover:text-white group-hover:border-[#187B7F]'
                      }`}
                    >
                      <span>點進去逛</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Secondary Categories / View All Bar */}
          <div className="border-t border-[#E6D4E5] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#6E6670]">還有這些好看的小分類：</div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleEnterCategory('手鐲耳飾')}
                className="px-4 py-2 min-h-[40px] rounded-xl text-xs font-medium text-[#2F2D2A] bg-white/85 border border-[#E6D4E5] hover:border-[#56CBD1] hover:text-[#187B7F] transition-colors cursor-pointer whitespace-nowrap"
              >
                手鐲 · 耳飾（{categoryCounts['手鐲耳飾'] ?? 0}）
              </button>
              <button
                type="button"
                onClick={() => handleEnterCategory('匠心紀實')}
                className="px-4 py-2 min-h-[40px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors cursor-pointer whitespace-nowrap"
              >
                工作室日常（{categoryCounts['匠心紀實'] ?? 0}）
              </button>
              <button
                type="button"
                onClick={() => handleEnterCategory('全部作品')}
                className="px-4 py-2 min-h-[40px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer whitespace-nowrap"
              >
                看全部作品（{catalog.length}）
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* STEP 2: Category Drill-down Pieces Grid */
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>回分類逛逛</span>
              </button>

              <div className="text-xs text-[#6E6670] tabular-nums">
                一共 {filteredPieces.length} 件作品
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-gradient-to-r from-[#FCEEF6] via-[#F4EEFC] to-[#E8F7F8] border border-[#E6D4E5] overflow-x-auto max-w-full">
                {ALL_SWITCHER_CATEGORIES.map((tab) => {
                  const active = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#187B7F] shadow-xs font-medium'
                          : 'text-[#6E6670] hover:text-[#B55477]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-[#6E6670] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="找找看喜歡的名字或編號..."
                    aria-label="搜尋作品"
                    className="w-full pl-9 pr-3 py-2 min-h-[40px] rounded-xl text-xs bg-white/90 border border-[#E6D4E5] text-[#2F2D2A] placeholder:text-[#6E6670]/70 focus:outline-none focus:border-[#187B7F]"
                  />
                </div>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  aria-label="排序方式"
                  className="px-3 py-2 min-h-[40px] rounded-xl text-xs bg-white/90 border border-[#E6D4E5] text-[#2F2D2A] focus:outline-none focus:border-[#187B7F] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <option value="default">預設推薦順序</option>
                  <option value="price-asc">價格由低到高</option>
                  <option value="price-desc">價格由高到低</option>
                </select>
              </div>
            </div>
          </div>

          {filteredPieces.length === 0 ? (
            <div className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-12 text-center space-y-3">
              <div className="font-grace text-2xl text-[#2F2D2A]">
                這個分類暫時還沒有符合的作品呢
              </div>
              <p className="text-sm text-[#6E6670] font-light">
                可以回分類頁面看看其他款，或是悄悄到 Admin 上傳新品喔！
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSortOrder('default');
                  setSelectedCategory(null);
                }}
                className="mt-2 px-5 py-2.5 rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer"
              >
                回分類總覽
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPieces.map((piece) => (
                <article
                  key={piece.id}
                  className="group flex flex-col space-y-4 bg-white/85 backdrop-blur-md border border-[#E6D4E5] hover:border-[#56CBD1] rounded-2xl p-4 transition-colors"
                >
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
                    className="relative aspect-[4/3] rounded-xl bg-[#F6EBF4] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187B7F]"
                  >
                    <ResilientImage
                      src={piece.image}
                      alt={piece.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-[#2F2D2A]/75 text-white p-2 rounded-xl backdrop-blur-xs">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6670]">
                        <span className="text-[#B55477]">
                          {piece.category} · {formatAvailabilityLabel(piece.availability)}
                        </span>
                        <span className="tabular-nums">{piece.certCode}</span>
                      </div>
                      <h2
                        onClick={() => onInspectPiece(piece)}
                        className="font-grace text-xl text-[#2F2D2A] hover:text-[#187B7F] transition-colors cursor-pointer"
                      >
                        {piece.name}
                      </h2>
                      <p className="text-xs text-[#6E6670] font-light leading-relaxed">
                        {piece.caption}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E6D4E5] flex items-center justify-between gap-3">
                      <div className="text-sm font-medium text-[#8E713C] tabular-nums">
                        {piece.priceHKD !== null
                          ? `HK$ ${piece.priceHKD.toLocaleString()}`
                          : piece.availability === '匠心紀實'
                            ? '工作室小記'
                            : '私訊問問看'}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectPiece(piece)}
                          className="text-xs font-medium text-[#6E6670] hover:text-[#B55477] hover:bg-[#FCEEF6] transition-colors whitespace-nowrap cursor-pointer min-h-[36px] px-3 rounded-xl"
                        >
                          看細節
                        </button>
                        <button
                          type="button"
                          onClick={() => onInquireIG(piece)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[36px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors whitespace-nowrap cursor-pointer"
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
      )}
    </div>
  );
};
