import React, { useMemo, useState } from 'react';
import { CheckCircle2, Ruler, Search, ShieldCheck } from 'lucide-react';
import { BRAND_NAME, IG_HANDLE } from '../data/jadeCatalog';
import { JadePiece } from '../types';
import { ResilientImage } from './ResilientImage';

interface CraftsmanshipViewProps {
  catalog: JadePiece[];
  onInspectPiece: (piece: JadePiece) => void;
}

const CARE_STEPS = [
  {
    index: '01',
    title: '泡溫泉或三溫暖時先取下',
    detail:
      '天然翡翠裡含有細微水份喔！泡湯或長時間暴曬高溫前先收進小盒子，才能一直保持水亮亮的透感。',
  },
  {
    index: '02',
    title: '噴香水與擦乳液後再配戴',
    detail:
      '出門前先噴好香香、擦好護手霜，最後再戴上珠寶，就能讓 18K 金跟玉面維持亮晶晶的光澤。',
  },
  {
    index: '03',
    title: '偶爾用清水與軟布擦擦臉',
    detail:
      '戴久了沾到一點日常油脂沒關係，用常溫清水沖一沖再用附贈的軟布輕輕擦乾，立刻恢復剛拆盒的透亮感。',
  },
  {
    index: '04',
    title: '不戴時給它一個專屬小格',
    detail:
      '翡翠跟其他小飾品放一起容易互撞刮花，睡前拿下放進我們的小絨布盒裡就最安心了。',
  },
];

export const CraftsmanshipView: React.FC<CraftsmanshipViewProps> = ({
  catalog,
  onInspectPiece,
}) => {
  const [certInput, setCertInput] = useState(catalog[1]?.certCode ?? 'SL-2026-205');
  const matchedPiece = useMemo(() => {
    const q = certInput.trim().toUpperCase();
    return catalog.find((p) => p.certCode.toUpperCase() === q) ?? null;
  }, [catalog, certInput]);

  const [palmWidth, setPalmWidth] = useState<number>(72);
  const [fitPreference, setFitPreference] = useState<'snug' | 'standard' | 'loose'>(
    'standard'
  );

  const recommendedBangleSize = useMemo(() => {
    let base = 54;
    if (palmWidth < 66) base = 51;
    else if (palmWidth <= 70) base = 53;
    else if (palmWidth <= 74) base = 55;
    else if (palmWidth <= 78) base = 57;
    else if (palmWidth <= 82) base = 59;
    else base = 61;

    const offset = fitPreference === 'snug' ? -1 : fitPreference === 'loose' ? 1.5 : 0;
    return Number((base + offset).toFixed(1));
  }, [palmWidth, fitPreference]);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
      {/* Page Title */}
      <div className="border-b border-[#E6D4E5] pb-8 space-y-2 max-w-2xl">
        <div className="font-brand text-base italic text-[#B55477]">
          Care &amp; Sizing Guide
        </div>
        <h1 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
          證書查詢、手圍量測與小保養
        </h1>
        <p className="text-sm sm:text-[15px] font-light text-[#6E6670] leading-relaxed">
          不知道自己適合幾號手鐲嗎？滑動一下就可以幫妳試算圈口！也能隨時核對 {BRAND_NAME} 每件作品的小檔案與證書編號。
        </p>
      </div>

      {/* Tool 1 & 2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-7 sm:p-9 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#187B7F]">
              <ShieldCheck className="w-4 h-4" />
              <span>作品檔案即時核對</span>
            </div>
            <h2 className="font-grace text-2xl text-[#2F2D2A]">
              輸入編號查證書與規格
            </h2>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6E6670] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="試試輸入編號，例如 SL-2026-205"
                aria-label="輸入證書編號"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] tabular-nums focus:outline-none focus:border-[#187B7F]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6670]">
              <span>直接點選現貨編號：</span>
              {catalog.slice(0, 8).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCertInput(item.certCode)}
                  className={`px-3 py-1.5 rounded-xl border tabular-nums transition-colors cursor-pointer ${
                    certInput.trim().toUpperCase() === item.certCode.toUpperCase()
                      ? 'border-[#187B7F] bg-[#E8F7F8] text-[#187B7F] font-medium'
                      : 'border-[#E6D4E5] hover:border-[#B55477] text-[#6E6670]'
                  }`}
                >
                  {item.certCode}
                </button>
              ))}
            </div>
          </div>

          {matchedPiece ? (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FCEEF6]/70 via-white to-[#E8F7F8]/70 border border-[#E6D4E5] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-[#F6EBF4]">
                <ResilientImage
                  src={matchedPiece.image}
                  alt={matchedPiece.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-8 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#187B7F]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>天然驗證通過 · {matchedPiece.gemSpecs.treatment}</span>
                </div>
                <div className="font-grace text-lg text-[#2F2D2A]">
                  {matchedPiece.name}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#6E6670] tabular-nums">
                  <div>折射率：{matchedPiece.gemSpecs.refractiveIndex}</div>
                  <div>密度：{matchedPiece.gemSpecs.density}</div>
                  <div className="col-span-2">光譜特徵：{matchedPiece.gemSpecs.spectrum}</div>
                  <div className="col-span-2">尺寸大小：{matchedPiece.dimensions}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectPiece(matchedPiece)}
                  className="mt-1 inline-flex px-3 py-1.5 rounded-xl bg-white border border-[#E6D4E5] text-xs font-medium text-[#187B7F] hover:border-[#187B7F] cursor-pointer"
                >
                  打開作品小檔案 →
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#FDF8FB] border border-[#E6D4E5] text-xs text-[#6E6670]">
              找不到「{certInput}」的紀錄呢～可以檢查看看編號有沒有打錯（像 SL-2026-205），或私訊 IG {IG_HANDLE} 讓我們幫妳查！
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-7 sm:p-9 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B55477]">
              <Ruler className="w-4 h-4" />
              <span>手鐲尺寸小幫手</span>
            </div>
            <h2 className="font-grace text-2xl text-[#2F2D2A]">
              算算最適合妳的手鐲圈口
            </h2>
            <p className="text-xs font-light text-[#6E6670] leading-relaxed">
              四隻手指併攏伸直，用小尺量量手掌最寬的地方（食指到小指骨節外側）有幾毫米！
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="palm-width-range" className="font-medium text-[#2F2D2A]">
                  手掌最寬處（掌寬）
                </label>
                <span className="font-medium text-[#B55477] tabular-nums">
                  {palmWidth} mm
                </span>
              </div>
              <input
                id="palm-width-range"
                type="range"
                min={62}
                max={86}
                step={1}
                value={palmWidth}
                onChange={(e) => setPalmWidth(Number(e.target.value))}
                className="w-full accent-[#187B7F] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6E6670] tabular-nums">
                <span>62mm（纖細小手）</span>
                <span>74mm（標準女孩）</span>
                <span>86mm（舒展手型）</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[#2F2D2A]">喜歡戴起來的感覺</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'snug' as const, label: '剛剛好貼手' },
                  { id: 'standard' as const, label: '自然舒服' },
                  { id: 'loose' as const, label: '寬鬆好脫戴' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFitPreference(opt.id)}
                    className={`py-2 min-h-[40px] rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      fitPreference === opt.id
                        ? 'border-[#187B7F] bg-[#E8F7F8] text-[#187B7F]'
                        : 'border-[#E6D4E5] text-[#6E6670] hover:text-[#B55477]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-[#FCEEF6]/80 via-white to-[#E8F7F8]/80 border border-[#E6D4E5] space-y-1.5">
              <div className="text-xs text-[#6E6670]">推薦給妳的正圈內徑</div>
              <div className="font-grace text-3xl text-[#187B7F] tabular-nums">
                {recommendedBangleSize} mm
              </div>
              <div className="text-xs font-light text-[#6E6670] tabular-nums">
                如果是橢圓形手鐲，長徑挑 {(recommendedBangleSize + 2).toFixed(1)} mm 左右會剛剛好～
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Jade Care Steps */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="font-brand text-base italic text-[#B55477]">Daily Care</div>
          <h2 className="font-grace text-3xl text-[#2F2D2A]">
            日常溫柔保養的四個小習慣
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-white/85 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-[#E6D4E5]">
          {CARE_STEPS.map((step, idx) => (
            <article key={step.index} className="p-6 space-y-2.5">
              <div
                className={`text-xs font-medium tabular-nums ${
                  idx % 2 === 0 ? 'text-[#B55477]' : 'text-[#187B7F]'
                }`}
              >
                {step.index}
              </div>
              <h3 className="font-grace text-lg text-[#2F2D2A]">{step.title}</h3>
              <p className="text-xs font-light leading-[1.8] text-[#6E6670]">
                {step.detail}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
