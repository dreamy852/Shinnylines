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

interface PrimaryCategoryCard {
  id: JewelryCategory;
  title: string;
  subtitle: string;
  fallbackImage: string;
  matchCategories: JadePiece['category'][];
}

const PRIMARY_CATEGORIES: PrimaryCategoryCard[] = [
  {
    id: '平安扣',
    title: '平安扣',
    subtitle: '外圓內圓 · 貼身日常護身玉韻',
    fallbackImage: '/src/assets/images/jade_carved_pendant_1797230701041.jpg',
    matchCategories: ['平安扣'],
  },
  {
    id: '吊墜',
    title: '吊墜',
    subtitle: '高冰蛋面與 18K 金鑲鑽焦點',
    fallbackImage: '/src/assets/images/hero_jade_suite_1797230699372.jpg',
    matchCategories: ['吊墜', '項鍊吊墜', '典藏套組'],
  },
  {
    id: '手繩',
    title: '手繩',
    subtitle: '手工編織絲繩 · 路路通與隨身玉珠',
    fallbackImage: '/src/assets/images/jade_cord_bracelet_1797232604176.jpg',
    matchCategories: ['手繩'],
  },
  {
    id: '戒指',
    title: '戒指',
    subtitle: '建築感霧面金托 · 飽滿陽綠蛋面',
    fallbackImage: '/src/assets/images/jade_cabochon_ring_1797230700861.jpg',
    matchCategories: ['戒指'],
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
  { id: '匠心紀實', label: '匠心紀實', match: ['匠心紀實'] },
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E2E4E0] pb-8">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#0F4C3A]">Lookbook &amp; Archive</div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111211]">
            {selectedCategory ? `典藏畫廊 · ${selectedCategory}` : '典藏畫廊'}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#5A605D] leading-relaxed">
            {selectedCategory
              ? `點擊任一作品可放大檢視玉質紋理與證書數據；購買或索取 4K 自然光影片請聯絡 IG ${IG_HANDLE}。`
              : '請先選擇珠寶分類進入鑑賞；每件作品均於自然散射日光下實拍呈現。'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium text-[#111211] bg-white border border-[#E2E4E0] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Lock className="w-3.5 h-3.5" />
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

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleEnterCategory(cat.id)}
                  className="group text-left bg-white border border-[#E2E4E0] hover:border-[#0F4C3A] transition-all duration-200 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] flex flex-col"
                >
                  <div className="aspect-[4/3] w-full bg-[#EFEFED] overflow-hidden relative">
                    <ResilientImage
                      src={coverImg}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex items-end justify-between gap-4 w-full">
                    <div className="space-y-1">
                      <div className="text-[11px] text-[#5A605D] tabular-nums">
                        {count} 件典藏作品
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111211] group-hover:text-[#0F4C3A] transition-colors">
                        {cat.title}
                      </h2>
                      <p className="text-xs text-[#5A605D]">{cat.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#111211] bg-[#F8F8F6] border border-[#E2E4E0] group-hover:bg-[#111211] group-hover:text-white group-hover:border-[#111211] transition-colors whitespace-nowrap shrink-0">
                      <span>進入分類</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Secondary Categories / View All Bar */}
          <div className="border-t border-[#E2E4E0] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#5A605D]">其他精選類別與全部典藏：</div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleEnterCategory('手鐲耳飾')}
                className="px-4 py-2 min-h-[40px] text-xs font-medium text-[#111211] bg-white border border-[#E2E4E0] hover:border-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                手鐲 · 耳飾（{categoryCounts['手鐲耳飾'] ?? 0}）
              </button>
              <button
                type="button"
                onClick={() => handleEnterCategory('匠心紀實')}
                className="px-4 py-2 min-h-[40px] text-xs font-medium text-[#111211] bg-white border border-[#E2E4E0] hover:border-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                匠心紀實（{categoryCounts['匠心紀實'] ?? 0}）
              </button>
              <button
                type="button"
                onClick={() => handleEnterCategory('全部作品')}
                className="px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                瀏覽全部作品（{catalog.length}）
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* STEP 2: Category Drill-down Pieces Grid */
        <div className="space-y-8">
          {/* Back to Categories + Quick Switcher & Search */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-[#111211] bg-white border border-[#E2E4E0] hover:border-[#111211] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回分類總覽</span>
              </button>

              <div className="text-xs text-[#5A605D] tabular-nums">
                共 {filteredPieces.length} 件作品
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-[#EFEFED] overflow-x-auto max-w-full">
                {ALL_SWITCHER_CATEGORIES.map((tab) => {
                  const active = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#111211] shadow-xs font-semibold'
                          : 'text-[#5A605D] hover:text-[#111211]'
                      }`}
                    >
                      {tab.label}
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
                    className="w-full pl-9 pr-3 py-2 min-h-[40px] text-xs bg-white border border-[#E2E4E0] text-[#111211] placeholder:text-[#5A605D]/70 focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>

                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  aria-label="排序方式"
                  className="px-3 py-2 min-h-[40px] text-xs bg-white border border-[#E2E4E0] text-[#111211] focus:outline-none focus:border-[#0F4C3A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <option value="default">預設策展排序</option>
                  <option value="price-asc">價格由低至高</option>
                  <option value="price-desc">價格由高至低</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pieces Grid */}
          {filteredPieces.length === 0 ? (
            <div className="bg-white border border-[#E2E4E0] p-12 text-center space-y-3">
              <div className="font-serif text-xl font-semibold text-[#111211]">
                此分類目前尚未有符合條件的作品
              </div>
              <p className="text-sm text-[#5A605D]">
                您可以返回分類總覽或透過 Admin 後台上傳此分類的全新作品。
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSortOrder('default');
                  setSelectedCategory(null);
                }}
                className="mt-2 px-5 py-2.5 text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer"
              >
                返回分類總覽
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
                          className="text-xs font-medium text-[#5A605D] hover:text-[#111211] transition-colors whitespace-nowrap cursor-pointer min-h-[36px] px-2"
                        >
                          細節
                        </button>
                        <button
                          type="button"
                          onClick={() => onInquireIG(piece)}
                          className="inline-flex items-center gap-1 px-3 py-2 min-h-[36px] text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors whitespace-nowrap cursor-pointer"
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
