import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JADE_CATALOG, JADE_GRADING_TABLE, RATIONALE_PILLARS } from '../data/jadeCatalog';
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
      <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E0] bg-white items-stretch">
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-[#E2E4E0]">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[#0F4C3A]">Brand Rationale · 品牌理念</div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#111211] leading-[1.15]">
              不施酸洗，不注膠蠟，
              <br />
              只取大地億萬年本真之翠
            </h1>
            <p className="text-sm sm:text-[15px] leading-[1.85] text-[#5A605D]">
              翡翠是少數歷經億萬年高壓地質變質方能生成的硬玉礦物。在快速量產與染色優化充斥市場的年代，shinnylines 選擇了一條更緩慢卻恆久的路：只與緬甸老坑原石礦源對話，讓天然玉肉的種水與色根在當代極簡珠寶設計中自然呼吸。
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>鑑賞現行典藏作品</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('craft')}
              className="px-5 py-2.5 text-xs font-medium text-[#111211] bg-[#F8F8F6] border border-[#E2E4E0] hover:border-[#111211] transition-colors cursor-pointer whitespace-nowrap"
            >
              驗證證書與工藝標準
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] bg-[#EFEFED]">
          <ResilientImage
            src={atelierImage.image}
            alt="shinnylines 玉雕工坊與帕敢原石開窗實錄"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Four Core Rationale Pillars */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl border-b border-[#E2E4E0] pb-5">
          <div className="text-xs font-medium text-[#0F4C3A]">四大核心選玉準則</div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111211]">
            為何藏家長期信賴 shinnylines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E2E4E0] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E4E0]">
          {RATIONALE_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.index}
              className={`p-7 sm:p-9 space-y-3 ${idx >= 2 ? 'md:border-t md:border-[#E2E4E0]' : ''}`}
            >
              <div className="text-xs font-semibold text-[#0F4C3A] tabular-nums">
                {pillar.index}.
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#111211]">
                {pillar.title}
              </h3>
              <p className="text-sm font-medium text-[#111211]">{pillar.summary}</p>
              <p className="text-sm leading-[1.8] text-[#5A605D]">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Jadeite Grading Reference Table */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#0F4C3A]">透明分級基準</div>
          <h2 className="font-serif text-3xl font-semibold text-[#111211]">
            天然翡翠「種水」品級對照表
          </h2>
          <p className="text-sm text-[#5A605D]">
            種水決定了翡翠的結構細膩度與耐久度。我們在每件藏品檔案中均明確標示其真實種質等級。
          </p>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-3">
          {JADE_GRADING_TABLE.map((row) => (
            <div
              key={row.grade}
              className="bg-white border border-[#E2E4E0] p-5 space-y-2.5 text-xs"
            >
              <div className="font-serif text-lg font-semibold text-[#0F4C3A]">
                {row.grade}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">透光度</span>
                <span className="col-span-2 text-[#111211]">{row.transparency}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">晶體顆粒</span>
                <span className="col-span-2 text-[#111211]">{row.grain}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">光澤特徵</span>
                <span className="col-span-2 text-[#111211]">{row.luster}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E2E4E0]">
                <span className="text-[#5A605D]">典藏定位</span>
                <span className="col-span-2 font-medium text-[#111211]">
                  {row.positioning}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white border border-[#E2E4E0] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E2E4E0] bg-[#F8F8F6] text-xs font-semibold text-[#111211]">
                <th className="py-3.5 px-5">種水等級</th>
                <th className="py-3.5 px-5">透光度表現</th>
                <th className="py-3.5 px-5">礦物晶體顆粒</th>
                <th className="py-3.5 px-5">光澤特徵</th>
                <th className="py-3.5 px-5">典藏定位</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E4E0] text-sm text-[#111211]">
              {JADE_GRADING_TABLE.map((row) => (
                <tr key={row.grade} className="hover:bg-[#F8F8F6] transition-colors">
                  <td className="py-4 px-5 font-serif font-semibold text-[#0F4C3A]">
                    {row.grade}
                  </td>
                  <td className="py-4 px-5 text-[#5A605D]">{row.transparency}</td>
                  <td className="py-4 px-5 text-[#5A605D]">{row.grain}</td>
                  <td className="py-4 px-5 text-[#5A605D]">{row.luster}</td>
                  <td className="py-4 px-5 font-medium">{row.positioning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
