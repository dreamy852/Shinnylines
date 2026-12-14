import React, { useMemo, useState } from 'react';
import { CheckCircle2, Ruler, Search, ShieldCheck } from 'lucide-react';
import { JadePiece } from '../types';
import { ResilientImage } from './ResilientImage';

interface CraftsmanshipViewProps {
  catalog: JadePiece[];
  onInspectPiece: (piece: JadePiece) => void;
}

const CARE_STEPS = [
  {
    index: '01',
    title: '遠離高溫與強光曝曬',
    detail:
      '天然翡翠內含微細晶間水份。避免長時間置於高溫三溫暖、烤箱或正午車內儀表台，以免水份流失影響透潤感。',
  },
  {
    index: '02',
    title: '避開強酸強鹼與化妝品',
    detail:
      '日常塗抹香水、髮膠或進行泳池氯水活動前建議先卸下珠寶，減少化學溶劑對 K 金表面與玉石微孔的附著。',
  },
  {
    index: '03',
    title: '溫和清水與軟布拭淨',
    detail:
      '配戴一段時間後，以常溫清水輕沖並用細緻麂皮或無絨棉布拭乾，即可恢復天然翡翠純淨的玻璃光澤。',
  },
  {
    index: '04',
    title: '獨立絨盒分格收納',
    detail:
      '翡翠摩氏硬度達 6.5–7，應避免與鑽石（硬度 10）或硬質金屬同格堆疊碰撞，不戴時請單獨置於品牌絨布首飾盒內。',
  },
];

export const CraftsmanshipView: React.FC<CraftsmanshipViewProps> = ({
  catalog,
  onInspectPiece,
}) => {
  const [certInput, setCertInput] = useState(catalog[1]?.certCode ?? 'SL-2026-081');
  const matchedPiece = useMemo(() => {
    const q = certInput.trim().toUpperCase();
    return catalog.find((p) => p.certCode.toUpperCase() === q) ?? null;
  }, [catalog, certInput]);

  const [palmWidth, setPalmWidth] = useState<number>(74);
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
      <div className="border-b border-[#E2E4E0] pb-8 space-y-2 max-w-2xl">
        <div className="text-xs font-medium text-[#0F4C3A]">Craft & Verification · 鑑玉工藝</div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111211]">
          鑑玉工藝與藏家指南
        </h1>
        <p className="text-sm sm:text-[15px] text-[#5A605D] leading-relaxed">
          即時核對 shinnylines 典藏作品光譜鑑定檔案，或透過掌寬換算專屬手鐲圈口尺寸，掌握天然翡翠長久瑩潤的保養之道。
        </p>
      </div>

      {/* Tool 1 & 2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 bg-white border border-[#E2E4E0] p-7 sm:p-9 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A]">
              <ShieldCheck className="w-4 h-4" />
              <span>一物一證編碼核驗</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#111211]">
              典藏證書編碼查詢
            </h2>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A605D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="輸入證書編號，例如 SL-2026-081"
                aria-label="輸入證書編號"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] tabular-nums focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A605D]">
              <span>點選在庫編號：</span>
              {catalog.slice(0, 8).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCertInput(item.certCode)}
                  className={`px-2.5 py-1 border tabular-nums transition-colors cursor-pointer ${
                    certInput.trim().toUpperCase() === item.certCode.toUpperCase()
                      ? 'border-[#0F4C3A] bg-[#0F4C3A]/8 text-[#0F4C3A] font-medium'
                      : 'border-[#E2E4E0] hover:border-[#111211]/40 text-[#5A605D]'
                  }`}
                >
                  {item.certCode}
                </button>
              ))}
            </div>
          </div>

          {matchedPiece ? (
            <div className="p-4 sm:p-5 bg-[#F8F8F6] border border-[#E2E4E0] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 aspect-[4/3] overflow-hidden bg-[#EFEFED]">
                <ResilientImage
                  src={matchedPiece.image}
                  alt={matchedPiece.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-8 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>檢測核驗通過 · {matchedPiece.gemSpecs.treatment}</span>
                </div>
                <div className="font-serif text-lg font-semibold text-[#111211]">
                  {matchedPiece.name}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#5A605D] tabular-nums">
                  <div>折射率：{matchedPiece.gemSpecs.refractiveIndex}</div>
                  <div>密度：{matchedPiece.gemSpecs.density}</div>
                  <div className="col-span-2">光譜特徵：{matchedPiece.gemSpecs.spectrum}</div>
                  <div className="col-span-2">規格尺寸：{matchedPiece.dimensions}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectPiece(matchedPiece)}
                  className="mt-1 inline-flex text-xs font-medium text-[#0F4C3A] hover:underline cursor-pointer"
                >
                  開啟作品完整檔案 →
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 bg-[#F8F8F6] border border-[#E2E4E0] text-xs text-[#5A605D]">
              查無「{certInput}」對應之在庫證書編號。請確認編碼格式（例如 SL-2026-081）或聯絡 IG @shinnyline 協助人工複核。
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white border border-[#E2E4E0] p-7 sm:p-9 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A]">
              <Ruler className="w-4 h-4" />
              <span>手腕比例換算</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#111211]">
              翡翠手鐲圈口試算
            </h2>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              四指併攏自然伸直，以直尺測量手掌最寬處（食指至小指指節外側）之毫米寬度。
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="palm-width-range" className="font-medium text-[#111211]">
                  手掌最寬處（掌寬）
                </label>
                <span className="font-semibold text-[#0F4C3A] tabular-nums">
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
                className="w-full accent-[#0F4C3A] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#5A605D] tabular-nums">
                <span>62mm（纖細）</span>
                <span>74mm（標準）</span>
                <span>86mm（寬厚）</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[#111211]">配戴鬆緊偏好</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'snug' as const, label: '精巧貼合' },
                  { id: 'standard' as const, label: '標準舒適' },
                  { id: 'loose' as const, label: '寬鬆易脫' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFitPreference(opt.id)}
                    className={`py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      fitPreference === opt.id
                        ? 'border-[#0F4C3A] bg-[#0F4C3A]/8 text-[#0F4C3A]'
                        : 'border-[#E2E4E0] text-[#5A605D] hover:text-[#111211]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#F8F8F6] border border-[#E2E4E0] space-y-1.5">
              <div className="text-xs text-[#5A605D]">建議正圈手鐲內徑（圈口）</div>
              <div className="font-serif text-3xl font-semibold text-[#0F4C3A] tabular-nums">
                {recommendedBangleSize} mm
              </div>
              <div className="text-xs text-[#5A605D] tabular-nums">
                若選擇貴妃鐲（橢圓形），長徑建議取 {(recommendedBangleSize + 2).toFixed(1)} mm 左右。
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Jade Care Steps */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-[#0F4C3A]">傳世養護</div>
          <h2 className="font-serif text-3xl font-semibold text-[#111211]">
            日常養玉四步守則
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E4E0] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2E4E0]">
          {CARE_STEPS.map((step) => (
            <article key={step.index} className="p-6 space-y-2.5">
              <div className="text-xs font-semibold text-[#0F4C3A] tabular-nums">
                {step.index}.
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#111211]">
                {step.title}
              </h3>
              <p className="text-xs leading-[1.75] text-[#5A605D]">{step.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
