import React, { useState } from 'react';
import { ArrowUpRight, Instagram, X, ZoomIn, ZoomOut } from 'lucide-react';
import { IG_HANDLE } from '../data/jadeCatalog';
import { JadePiece } from '../types';
import { ResilientImage } from './ResilientImage';

interface PieceModalProps {
  piece: JadePiece | null;
  onClose: () => void;
  onInquireIG: (piece: JadePiece) => void;
}

export const PieceModal: React.FC<PieceModalProps> = ({
  piece,
  onClose,
  onInquireIG,
}) => {
  const [zoomed, setZoomed] = useState(false);

  if (!piece) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-[#F8F8F6] border-0 sm:border border-[#E2E4E0] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉視窗"
          className="absolute top-3 right-3 z-10 w-11 h-11 flex items-center justify-center bg-white/95 text-[#111211] border border-[#E2E4E0] hover:bg-[#EFEFED] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Lightbox Image */}
        <div className="lg:col-span-7 bg-[#EFEFED] relative flex items-center justify-center overflow-hidden min-h-[280px] sm:min-h-[420px]">
          <div
            onClick={() => setZoomed((z) => !z)}
            className="w-full h-full cursor-zoom-in overflow-hidden"
          >
            <ResilientImage
              src={piece.image}
              alt={piece.name}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            />
          </div>
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-black/65 hover:bg-black/80 backdrop-blur-xs transition-colors cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>{zoomed ? '還原比例' : '微距放大檢視'}</span>
          </button>
        </div>

        {/* Right Specifications & IG Contact Module */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-4">
            <div className="text-xs text-[#5A605D]">
              {piece.category} · {piece.availability} · 編號{' '}
              <span className="tabular-nums font-medium text-[#111211]">{piece.certCode}</span>
            </div>

            <div className="space-y-1.5">
              <h2
                id="piece-modal-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#111211]"
              >
                {piece.name}
              </h2>
              <p className="text-xs text-[#5A605D]">{piece.caption}</p>
            </div>

            <div className="text-xl font-semibold text-[#0F4C3A] tabular-nums">
              {piece.priceHKD !== null
                ? `HK$ ${piece.priceHKD.toLocaleString()}`
                : piece.availability === '匠心紀實'
                  ? '工坊紀實檔案'
                  : '私訊詢價'}
            </div>

            <p className="text-sm leading-relaxed text-[#5A605D]">{piece.story}</p>

            <div className="pt-4 border-t border-[#E2E4E0] space-y-2.5 text-xs">
              <div className="font-semibold text-[#111211]">珠寶規格與鑑定數據</div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">種水色澤</span>
                <span className="col-span-2 text-[#111211] font-medium">{piece.grade}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">產地場口</span>
                <span className="col-span-2 text-[#111211]">{piece.origin}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">尺寸重量</span>
                <span className="col-span-2 text-[#111211] tabular-nums">
                  {piece.dimensions}（{piece.weight}）
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">鑲嵌材質</span>
                <span className="col-span-2 text-[#111211]">{piece.metal}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">光譜折射率</span>
                <span className="col-span-2 text-[#111211] tabular-nums">
                  {piece.gemSpecs.refractiveIndex} · 密度 {piece.gemSpecs.density}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#5A605D]">鑑定結論</span>
                <span className="col-span-2 text-[#0F4C3A] font-medium">
                  {piece.gemSpecs.treatment}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2E4E0]">
            <button
              type="button"
              onClick={() => onInquireIG(piece)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" />
              <span>聯絡 IG {IG_HANDLE} 購買或查詢</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
