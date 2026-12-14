import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND_NAME,
  JADE_CATALOG,
  JADE_GRADING_TABLE,
  LOGO_URL,
  RATIONALE_PILLARS,
} from '../data/jadeCatalog';
import { TabId } from '../types';
import { ResilientImage } from './ResilientImage';

interface RationaleViewProps {
  onSelectTab: (tab: TabId) => void;
}

export const RationaleView: React.FC<RationaleViewProps> = ({ onSelectTab }) => {
  const atelierImage = JADE_CATALOG.find((p) => p.id === 'sl-atelier-rough')!;

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
      {/* Editorial Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#FDE7F3]/85 via-white/90 to-[#DCF6F8]/85 backdrop-blur-md items-stretch">
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-[#E6D4E5]">
          <div className="space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="p-[1.5px] rounded-xl bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
                <img
                  src={LOGO_URL}
                  alt={BRAND_NAME}
                  className="w-12 h-12 object-contain rounded-[10px] bg-[#FDF8FB] p-1"
                />
              </div>
              <div>
                <div className="font-brand text-base italic text-[#B55477]">
                  Our Little Philosophy
                </div>
                <div className="text-xs tracking-wider text-[#6E6670]">
                  品牌物語 · 關於我們與翡翠的溫柔相遇
                </div>
              </div>
            </div>

            <h1 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A] leading-[1.35]">
              不染色、不喧嘩，
              <br />
              只留下會發光的天然微光
            </h1>

            <p className="text-sm sm:text-[15px] font-light leading-[1.9] text-[#6E6670]">
              我們總覺得，翡翠其實很浪漫，不應該被框在老派莊重的印象裡。{BRAND_NAME} 專挑沒有經過化學處理的天然 A 貨原石，用輕盈細膩的 18K 金比例重新設計，讓這份來自地球的小小星辰，變成妳每天穿搭裡最溫柔的亮點。
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('gallery')}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>逛逛珠寶畫廊</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('craft')}
              className="px-5 py-3 min-h-[44px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors cursor-pointer whitespace-nowrap"
            >
              看看證書與小保養
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] bg-[#F6EBF4]">
          <ResilientImage
            src={atelierImage.image}
            alt={`${BRAND_NAME} 工作室日常與挑石實錄`}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Four Core Rationale Pillars */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl border-b border-[#E6D4E5] pb-5">
          <div className="font-brand text-base italic text-[#B55477]">What We Love</div>
          <h2 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
            {BRAND_NAME} 放在心上的四件小事
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md divide-y md:divide-y-0 md:divide-x divide-[#E6D4E5]">
          {RATIONALE_PILLARS.map((pillar, idx) => {
            const isPink = idx % 2 === 0;
            return (
              <article
                key={pillar.index}
                className={`p-7 sm:p-9 space-y-3 ${
                  idx >= 2 ? 'md:border-t md:border-[#E6D4E5]' : ''
                }`}
              >
                <div
                  className={`text-xs font-medium tabular-nums ${
                    isPink ? 'text-[#B55477]' : 'text-[#187B7F]'
                  }`}
                >
                  {pillar.index}
                </div>
                <h3 className="font-grace text-2xl text-[#2F2D2A]">{pillar.title}</h3>
                <p className="text-sm font-medium text-[#2F2D2A]">{pillar.summary}</p>
                <p className="text-sm font-light leading-[1.85] text-[#6E6670]">
                  {pillar.detail}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Jadeite Grading Reference Table */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="font-brand text-base italic text-[#187B7F]">Texture Guide</div>
          <h2 className="font-grace text-3xl text-[#2F2D2A]">
            一分鐘看懂翡翠的「種水」小秘密
          </h2>
          <p className="text-sm font-light text-[#6E6670]">
            其實種水就是玉石本身的透亮度跟細膩度喔！我們在每件作品卡片裡都會誠實寫出來，讓妳挑起來更直覺。
          </p>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-3">
          {JADE_GRADING_TABLE.map((row) => (
            <div
              key={row.grade}
              className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-5 space-y-2.5 text-xs"
            >
              <div className="font-grace text-lg text-[#187B7F]">{row.grade}</div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">透光度</span>
                <span className="col-span-2 text-[#2F2D2A]">{row.transparency}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">細膩感</span>
                <span className="col-span-2 text-[#2F2D2A]">{row.grain}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">光澤感</span>
                <span className="col-span-2 text-[#2F2D2A]">{row.luster}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E6D4E5]">
                <span className="text-[#6E6670]">推薦給</span>
                <span className="col-span-2 font-medium text-[#B55477]">
                  {row.positioning}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E6D4E5] bg-gradient-to-r from-[#FCEEF6] via-[#F4EEFC] to-[#E8F7F8] text-xs font-medium text-[#2F2D2A]">
                <th className="py-3.5 px-5">種水名字</th>
                <th className="py-3.5 px-5">透亮感覺</th>
                <th className="py-3.5 px-5">質地細膩度</th>
                <th className="py-3.5 px-5">光影小特徵</th>
                <th className="py-3.5 px-5">適合這樣的妳</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D4E5] text-sm text-[#2F2D2A]">
              {JADE_GRADING_TABLE.map((row) => (
                <tr key={row.grade} className="hover:bg-[#FDF8FB] transition-colors">
                  <td className="py-4 px-5 font-grace text-base text-[#187B7F]">{row.grade}</td>
                  <td className="py-4 px-5 font-light text-[#6E6670]">{row.transparency}</td>
                  <td className="py-4 px-5 font-light text-[#6E6670]">{row.grain}</td>
                  <td className="py-4 px-5 font-light text-[#6E6670]">{row.luster}</td>
                  <td className="py-4 px-5 font-medium text-[#B55477]">{row.positioning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
