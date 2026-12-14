import React from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Lock } from 'lucide-react';
import { IG_HANDLE, INITIAL_COMMENTS } from '../data/jadeCatalog';
import { JadePiece, TabId } from '../types';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  catalog: JadePiece[];
  isAdmin: boolean;
  onSelectTab: (tab: TabId) => void;
  onInspectPiece: (piece: JadePiece) => void;
  onInquireIG: (piece: JadePiece) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  catalog,
  isAdmin,
  onSelectTab,
  onInspectPiece,
  onInquireIG,
}) => {
  const heroSuite = catalog[0];
  const featuredPieces = catalog.slice(1, 4);
  const atelierPiece =
    catalog.find((p) => p.category === '匠心紀實') ?? catalog[catalog.length - 1];
  const featuredComment = INITIAL_COMMENTS[3];

  return (
    <div className="space-y-20 pb-20">
      {/* Modern Architectural Asymmetric Hero */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-5 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E0] bg-white items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 p-5 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-[#E2E4E0]">
            <div className="space-y-5 sm:space-y-7">
              <div className="text-xs tracking-wider text-[#5A605D]">
                天然緬甸帕敢老坑 A 貨翡翠 · 當代高珠寶美學
              </div>

              <h1 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.15] text-[#111211]">
                極簡建築輪廓，
                <br />
                映照天然翠韻
              </h1>

              <p className="text-sm sm:text-[15px] leading-[1.85] text-[#5A605D]">
                shinnylines 摒棄繁複浮誇的傳統鑲嵌，嚴選未經酸洗注膠的緬甸天然 A 貨翡翠，以俐落 18K 金比例與微距實拍，讓每件傳世玉石自然融入現代日常風格。
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectTab('gallery')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-xs font-medium tracking-wide text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>瀏覽典藏畫廊</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('rationale')}
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-xs font-medium tracking-wide text-[#111211] bg-[#F8F8F6] border border-[#E2E4E0] hover:border-[#111211] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  探索品牌理念
                </button>
              </div>
            </div>

            {/* Utility Footer inside Hero */}
            <div className="mt-8 sm:mt-10 pt-5 border-t border-[#E2E4E0] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#5A605D] space-y-0.5">
                <div className="font-medium text-[#111211]">一對一私人購買與看玉</div>
                <div>所有詢問與訂購皆透過 IG {IG_HANDLE} 專人接待</div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTab('admin')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-xs font-medium text-[#111211] border border-[#E2E4E0] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Admin Studio' : 'Admin Login'}</span>
              </button>
            </div>
          </div>

          {/* Right Lookbook Hero Image */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[520px] bg-[#EFEFED] overflow-hidden group">
            <div
              onClick={() => onInspectPiece(heroSuite)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectPiece(heroSuite);
                }
              }}
              className="w-full h-full cursor-pointer"
            >
              <ResilientImage
                src={heroSuite.image}
                alt={heroSuite.name}
                className="w-full h-full lg:h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-white/75 tracking-wide">
                    {heroSuite.category} · {heroSuite.grade} · {heroSuite.certCode}
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold">
                    {heroSuite.name}
                  </div>
                  <p className="text-xs text-white/80">{heroSuite.caption}</p>
                </div>
                {heroSuite.priceHKD !== null && (
                  <div className="text-sm font-medium tabular-nums bg-white/15 backdrop-blur-md px-4 py-2 border border-white/25 whitespace-nowrap shrink-0">
                    HK$ {heroSuite.priceHKD.toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Architectural Provenance Strip */}
      <section className="border-y border-[#E2E4E0] bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E4E0]">
          <div className="py-6 sm:pr-6 space-y-1">
            <div className="text-xs font-semibold text-[#111211]">01 · 100% 天然 A 貨</div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              嚴選緬甸老坑原石，絕無任何酸洗或人工注膠染色
            </p>
          </div>
          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-xs font-semibold text-[#111211]">02 · 獨立光譜證書</div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              隨件附正規珠寶檢測報告，支持全球專業複檢
            </p>
          </div>
          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-xs font-semibold text-[#111211]">03 · 當代無封底鑲嵌</div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              手工 18K 金極簡輪廓，令光線穿透玉肉釋放真實水頭
            </p>
          </div>
          <div className="py-6 sm:pl-6 space-y-1">
            <div className="text-xs font-semibold text-[#111211]">04 · IG {IG_HANDLE} 專人諮詢</div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              即時提供 4K 自然光實拍影片與一對一購買安排
            </p>
          </div>
        </div>
      </section>

      {/* Modern Lookbook Featured Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E4E0] pb-5">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#0F4C3A]">當季策展精選</div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111211]">
              最新典藏作品
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('gallery')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111211] hover:text-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>查看完整典藏畫廊</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPieces.map((piece) => (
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
                className="aspect-[4/3] bg-[#EFEFED] overflow-hidden border border-[#E2E4E0] cursor-pointer"
              >
                <ResilientImage
                  src={piece.image}
                  alt={piece.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#5A605D]">
                    <span>
                      {piece.category} · {piece.grade}
                    </span>
                    <span className="tabular-nums">{piece.certCode}</span>
                  </div>
                  <h3
                    onClick={() => onInspectPiece(piece)}
                    className="font-serif text-xl font-semibold text-[#111211] group-hover:text-[#0F4C3A] transition-colors cursor-pointer"
                  >
                    {piece.name}
                  </h3>
                  <p className="text-xs text-[#5A605D] line-clamp-1">{piece.caption}</p>
                </div>

                <div className="pt-3 border-t border-[#E2E4E0] flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#111211] tabular-nums">
                    {piece.priceHKD !== null
                      ? `HK$ ${piece.priceHKD.toLocaleString()}`
                      : '私訊詢價'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquireIG(piece)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>聯絡 IG {IG_HANDLE}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Atelier Monograph & Social Proof Adjacency */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E0] bg-white items-stretch">
          <div className="lg:col-span-6 min-h-[280px] bg-[#EFEFED]">
            <ResilientImage
              src={atelierPiece.image}
              alt={atelierPiece.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-medium text-[#0F4C3A]">工坊紀實與藏家見證</div>
              <h2 className="font-serif text-3xl font-semibold text-[#111211]">
                寧棄三成邊料，只留一抹通透純翠
              </h2>
              <p className="text-sm leading-[1.8] text-[#5A605D]">
                從原石開窗切料到微鑲拋光，shinnylines 堅持透明可追溯的證書制度與自然光實物檢視，確保藏家收到時與初見瞬間同樣驚艷。
              </p>
            </div>

            <div className="p-5 bg-[#F8F8F6] border border-[#E2E4E0] space-y-2">
              <p className="text-sm text-[#111211] leading-relaxed">
                「{featuredComment.content}」
              </p>
              <div className="text-xs text-[#5A605D]">
                {featuredComment.name} · {featuredComment.role} · {featuredComment.city}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('craft')}
                className="px-5 py-2.5 text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                探索鑑玉工藝與證書查詢
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('comments')}
                className="px-5 py-2.5 text-xs font-medium text-[#111211] bg-[#F8F8F6] border border-[#E2E4E0] hover:border-[#111211] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                閱讀全部藏家心語
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
