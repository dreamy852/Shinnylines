import React, { useState } from 'react';
import { ArrowUpRight, Instagram, X, ZoomIn, ZoomOut } from 'lucide-react';
import { formatAvailabilityLabel, IG_HANDLE } from '../data/jadeCatalog';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-[#1F1D1A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-[#FDF8FB] border-0 sm:border sm:border-[#E6D4E5] sm:rounded-2xl shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉視窗"
          className="absolute top-3 right-3 z-10 w-11 h-11 rounded-xl flex items-center justify-center bg-white/95 text-[#2F2D2A] border border-[#E6D4E5] hover:bg-[#FCEEF6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Lightbox Image */}
        <div className="lg:col-span-7 bg-[#F6EBF4] relative flex items-center justify-center overflow-hidden min-h-[280px] sm:min-h-[420px]">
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
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white bg-[#2F2D2A]/75 hover:bg-[#187B7F] backdrop-blur-xs transition-colors cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>{zoomed ? '縮小回來' : '放大看紋理'}</span>
          </button>
        </div>

        {/* Right Specifications & IG Contact Module */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-gradient-to-br from-[#FFF9FB] via-white to-[#EFFAFA]">
          <div className="space-y-4">
            <div className="text-xs text-[#6E6670]">
              <span className="text-[#B55477] font-medium">{piece.category}</span> ·{' '}
              {formatAvailabilityLabel(piece.availability)} · 編號{' '}
              <span className="tabular-nums font-medium text-[#2F2D2A]">{piece.certCode}</span>
            </div>

            <div className="space-y-1.5">
              <h2 id="piece-modal-title" className="font-grace text-2xl text-[#2F2D2A]">
                {piece.name}
              </h2>
              <p className="text-xs text-[#6E6670] font-light">{piece.caption}</p>
            </div>

            <div className="text-xl font-medium text-[#8E713C] tabular-nums">
              {piece.priceHKD !== null
                ? `HK$ ${piece.priceHKD.toLocaleString()}`
                : piece.availability === '匠心紀實'
                  ? '工作室小記'
                  : '私訊問問看'}
            </div>

            <p className="text-sm font-light leading-relaxed text-[#6E6670]">{piece.story}</p>

            <div className="pt-4 border-t border-[#E6D4E5] space-y-2.5 text-xs">
              <div className="font-medium text-[#2F2D2A]">珠寶小檔案</div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">種水色澤</span>
                <span className="col-span-2 text-[#2F2D2A] font-medium">{piece.grade}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">來自哪裡</span>
                <span className="col-span-2 text-[#2F2D2A]">{piece.origin}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">尺寸重量</span>
                <span className="col-span-2 text-[#2F2D2A] tabular-nums">
                  {piece.dimensions}（{piece.weight}）
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">材質搭配</span>
                <span className="col-span-2 text-[#2F2D2A]">{piece.metal}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">光學數據</span>
                <span className="col-span-2 text-[#2F2D2A] tabular-nums">
                  {piece.gemSpecs.refractiveIndex} · 密度 {piece.gemSpecs.density}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-[#6E6670]">天然保證</span>
                <span className="col-span-2 text-[#187B7F] font-medium">
                  {piece.gemSpecs.treatment}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6D4E5]">
            <button
              type="button"
              onClick={() => onInquireIG(piece)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" />
              <span>私訊 IG {IG_HANDLE} 帶回家或看影片</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
