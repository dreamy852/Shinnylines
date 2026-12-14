import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, X } from 'lucide-react';
import { BRAND_NAME, IG_HANDLE, IG_URL, LOGO_URL } from '../data/jadeCatalog';
import { JadePiece } from '../types';
import { ResilientImage } from './ResilientImage';

interface InstagramRedirectModalProps {
  piece: JadePiece | null;
  onClose: () => void;
}

export const InstagramRedirectModal: React.FC<InstagramRedirectModalProps> = ({
  piece,
  onClose,
}) => {
  const [countdown, setCountdown] = useState(3);
  const [autoRedirectEnabled, setAutoRedirectEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const [redirectAttempted, setRedirectAttempted] = useState(false);
  const igAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!piece) return;
    setCountdown(3);
    setAutoRedirectEnabled(true);
    setCopied(false);
    setRedirectAttempted(false);
  }, [piece]);

  useEffect(() => {
    if (!piece || !autoRedirectEnabled) return;
    if (countdown <= 0) {
      setRedirectAttempted(true);
      igAnchorRef.current?.click();
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [piece, countdown, autoRedirectEnabled]);

  if (!piece) return null;

  const inquiryText = `哈囉 ${IG_HANDLE}！我被這件「${piece.name}」（編號：${piece.certCode}）燒到了～想看陽光下的實拍影片跟了解怎麼購買！`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1D1A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ig-redirect-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-gradient-to-br from-[#FFF9FB] via-white to-[#EFFAFA] border border-[#E6D4E5] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />

        <div className="px-6 py-4 bg-white/85 border-b border-[#E6D4E5] flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B55477]">
            <img
              src={LOGO_URL}
              alt={BRAND_NAME}
              className="w-6 h-6 object-cover object-top rounded-full border border-[#E6D4E5]"
            />
            <span>一對一私訊挑寶貝</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉提示"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#2F2D2A] hover:bg-[#FCEEF6] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex gap-4 items-center bg-white/90 border border-[#E6D4E5] rounded-xl p-3">
            <div className="w-16 h-16 rounded-xl bg-[#F6EBF4] shrink-0 overflow-hidden">
              <ResilientImage
                src={piece.image}
                alt={piece.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] text-[#B55477] tabular-nums">
                {piece.certCode} · {piece.category}
              </div>
              <div className="font-grace text-base text-[#2F2D2A] truncate">
                {piece.name}
              </div>
              {piece.priceHKD !== null && (
                <div className="text-xs font-medium text-[#8E713C] tabular-nums">
                  HK$ {piece.priceHKD.toLocaleString()}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h2 id="ig-redirect-title" className="font-grace text-2xl text-[#2F2D2A]">
              來 IG {IG_HANDLE} 找我們吧
            </h2>
            <p className="text-sm font-light text-[#6E6670] leading-relaxed">
              {BRAND_NAME} 每件作品都只有一對一貼心服務喔～直接私訊{' '}
              <span className="font-medium text-[#187B7F]">{IG_HANDLE}</span>{' '}
              就能看自然光小影片，還可以問搭配跟寄送細節！
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#FCEEF6]/70 via-[#F4EEFC]/60 to-[#E8F7F8]/70 border border-[#E6D4E5] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#6E6670]">
              <span>幫妳準備好的私訊小紙條</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white text-[#187B7F] font-medium hover:bg-[#E8F7F8] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '已複製啦' : '一鍵複製'}</span>
              </button>
            </div>
            <p className="text-xs text-[#2F2D2A] leading-relaxed select-all">
              {inquiryText}
            </p>
          </div>

          <div className="space-y-3">
            <a
              ref={igAnchorRef}
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void handleCopy()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" />
              <span>立即去 IG {IG_HANDLE}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex items-center justify-between text-xs text-[#6E6670]">
              {autoRedirectEnabled && !redirectAttempted ? (
                <span className="tabular-nums">
                  {countdown} 秒後自動帶妳飛往 {IG_HANDLE}...
                </span>
              ) : (
                <span>
                  {redirectAttempted
                    ? '如果沒有自動跳轉，點上面按鈕就能直接打開 IG 喔'
                    : '已先暫停自動跳轉'}
                </span>
              )}

              {autoRedirectEnabled && !redirectAttempted && (
                <button
                  type="button"
                  onClick={() => setAutoRedirectEnabled(false)}
                  className="text-[#9E4566] underline cursor-pointer"
                >
                  先留在本頁
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
