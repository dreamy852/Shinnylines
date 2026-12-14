import React from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Lock } from 'lucide-react';
import { BRAND_NAME, IG_HANDLE, INITIAL_COMMENTS, LOGO_URL } from '../data/jadeCatalog';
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
  const featuredComment = INITIAL_COMMENTS[2];

  return (
    <div className="space-y-20 pb-20">
      {/* Iridescent Pearl Pink, Lavender & Turquoise Asymmetric Hero */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-5 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#FDE7F3]/90 via-white/90 to-[#DCF6F8]/90 backdrop-blur-md items-stretch shadow-sm">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 p-5 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-[#E6D4E5]">
            <div className="space-y-6">
              {/* Brand Emblem Lockup */}
              <div className="flex items-center gap-4">
                <div className="p-[2px] rounded-2xl bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
                  <img
                    src={LOGO_URL}
                    alt={BRAND_NAME}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-[14px] bg-[#FDF8FB] p-1"
                  />
                </div>
                <div className="space-y-1">
                  <div className="font-brand text-2xl sm:text-3xl text-[#2F2D2A]">
                    {BRAND_NAME}
                  </div>
                  <div className="text-xs tracking-wider text-[#B55477]">
                    天然 A 貨翡翠 · 屬於日常的輕珠寶
                  </div>
                </div>
              </div>

              <h1 className="font-grace text-[clamp(1.95rem,3.6vw,2.9rem)] leading-[1.35] text-[#2F2D2A]">
                把雲霧與晨光，
                <br />
                戴進每天的呼吸裡
              </h1>

              <p className="text-sm sm:text-[15px] font-light leading-[1.9] text-[#6E6670]">
                在 {BRAND_NAME}，翡翠不再只是長輩盒裡的收藏，而是像泡泡光暈一樣輕盈透明的日常浪漫。挑一抹清透的晴水綠或粉紫羅蘭，讓溫柔的 18K 金線條，陪妳走過每個閃閃發亮的晴天。
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectTab('gallery')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl text-xs font-medium tracking-wider text-white bg-[#187B7F] hover:bg-[#136568] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>逛逛珠寶畫廊</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('rationale')}
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl text-xs font-medium tracking-wider text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  讀讀品牌物語
                </button>
              </div>
            </div>

            {/* Utility Footer inside Hero */}
            <div className="mt-8 sm:mt-10 pt-5 border-t border-[#E6D4E5] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#6E6670] space-y-0.5">
                <div className="font-medium text-[#2F2D2A]">一對一溫柔挑玉</div>
                <div>
                  私訊 IG{' '}
                  <span className="text-[#187B7F] font-medium">{IG_HANDLE}</span>{' '}
                  為妳拍自然光小短片
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTab('admin')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-medium text-[#2F2D2A] bg-white/90 border border-[#E6D4E5] hover:border-[#187B7F] hover:text-[#187B7F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-[#B55477]" />
                <span>{isAdmin ? 'Admin Studio' : 'Admin Login'}</span>
              </button>
            </div>
          </div>

          {/* Right Lookbook Hero Image */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[520px] bg-[#F6EBF4] overflow-hidden group">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/75 via-[#1F1D1A]/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-white/85 tracking-wide">
                    {heroSuite.category} · {heroSuite.grade} · {heroSuite.certCode}
                  </div>
                  <div className="font-grace text-2xl sm:text-3xl tracking-wide">
                    {heroSuite.name}
                  </div>
                  <p className="text-xs text-white/85 font-light">{heroSuite.caption}</p>
                </div>
                {heroSuite.priceHKD !== null && (
                  <div className="text-sm font-medium tabular-nums bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl border border-white/25 whitespace-nowrap shrink-0">
                    HK$ {heroSuite.priceHKD.toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luminous Rose Pink, Lavender & Turquoise Provenance Strip */}
      <section className="border-y border-[#E6D4E5] bg-gradient-to-r from-[#FCEBF5]/85 via-white/85 to-[#E2F7F9]/85 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6D4E5]">
          <div className="py-6 sm:pr-6 space-y-1">
            <div className="text-xs font-medium text-[#B55477] tabular-nums">
              01 · 100% 天然 A 貨
            </div>
            <p className="text-xs text-[#6E6670] font-light leading-relaxed">
              不染色、不酸洗、不注膠，只留住大自然的清透原色
            </p>
          </div>
          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-xs font-medium text-[#187B7F] tabular-nums">
              02 · 專屬小卡與證書
            </div>
            <p className="text-xs text-[#6E6670] font-light leading-relaxed">
              每件作品都附有獨立鑑定證書，透明又讓人安心
            </p>
          </div>
          <div className="py-6 sm:px-6 space-y-1">
            <div className="text-xs font-medium text-[#B55477] tabular-nums">
              03 · 輕盈系 18K 金
            </div>
            <p className="text-xs text-[#6E6670] font-light leading-relaxed">
              細緻柔和的玫瑰金與香檳金比例，怎麼搭都顯白溫柔
            </p>
          </div>
          <div className="py-6 sm:pl-6 space-y-1">
            <div className="text-xs font-medium text-[#187B7F] tabular-nums">
              04 · IG {IG_HANDLE}
            </div>
            <p className="text-xs text-[#6E6670] font-light leading-relaxed">
              喜歡哪一件就點開私訊，我們在窗邊陽光下拍給妳看
            </p>
          </div>
        </div>
      </section>

      {/* Modern Lookbook Featured Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6D4E5] pb-5">
          <div className="space-y-1">
            <div className="font-brand text-base italic text-[#B55477]">Everyday Sparkle</div>
            <h2 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
              這一季的心動選物
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('gallery')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-[#187B7F] bg-[#E8F7F8] border border-[#BDE7EA] hover:bg-[#187B7F] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>依分類慢慢逛</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPieces.map((piece) => (
            <article
              key={piece.id}
              className="group flex flex-col space-y-4 bg-white/80 backdrop-blur-md border border-[#E6D4E5] hover:border-[#56CBD1] rounded-2xl p-4 transition-colors"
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
                className="aspect-[4/3] rounded-xl bg-[#F6EBF4] overflow-hidden cursor-pointer"
              >
                <ResilientImage
                  src={piece.image}
                  alt={piece.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#6E6670]">
                    <span className="text-[#B55477]">
                      {piece.category} · {piece.grade}
                    </span>
                    <span className="tabular-nums">{piece.certCode}</span>
                  </div>
                  <h3
                    onClick={() => onInspectPiece(piece)}
                    className="font-grace text-xl text-[#2F2D2A] group-hover:text-[#187B7F] transition-colors cursor-pointer"
                  >
                    {piece.name}
                  </h3>
                  <p className="text-xs text-[#6E6670] font-light line-clamp-1">{piece.caption}</p>
                </div>

                <div className="pt-3 border-t border-[#E6D4E5] flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#8E713C] tabular-nums">
                    {piece.priceHKD !== null
                      ? `HK$ ${piece.priceHKD.toLocaleString()}`
                      : '私訊問問看'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquireIG(piece)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium text-[#187B7F] bg-[#E8F7F8] hover:bg-[#187B7F] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>私訊 {IG_HANDLE}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Atelier Story & Social Proof Adjacency */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md items-stretch">
          <div className="lg:col-span-6 min-h-[280px] bg-[#F6EBF4]">
            <ResilientImage
              src={atelierPiece.image}
              alt={atelierPiece.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="font-brand text-base italic text-[#B55477]">Natural Daylight</div>
              <h2 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
                不開濾鏡的陽光實拍，所見即所得
              </h2>
              <p className="text-sm font-light leading-[1.85] text-[#6E6670]">
                從挑選原石到輕盈鑲嵌，{BRAND_NAME} 只在窗邊自然散射光下紀錄每一刻光影。不修圖、不套濾鏡，只希望妳拆開絨布盒的那一秒，會覺得實物比照片更溫柔可愛。
              </p>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-[#FCEEF6] via-[#F4EEFC] to-[#E8F7F8] border border-[#E6D4E5] space-y-2">
              <p className="font-grace text-base text-[#2F2D2A] leading-relaxed">
                「{featuredComment.content}」
              </p>
              <div className="text-xs text-[#6E6670]">
                {featuredComment.name} · {featuredComment.role} · {featuredComment.city}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('craft')}
                className="px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                量量手圍與查證書
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('comments')}
                className="px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                看看女生們的分享
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
