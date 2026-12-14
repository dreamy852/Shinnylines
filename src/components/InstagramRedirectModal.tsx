import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, X } from 'lucide-react';
import { IG_HANDLE, IG_URL } from '../data/jadeCatalog';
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

  const inquiryText = `您好 ${IG_HANDLE}，我想查詢「${piece.name}」（編號：${piece.certCode}）的實物細節與購買資訊。`;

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ig-redirect-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F8F8F6] border border-[#E2E4E0] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E2E4E0] flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0F4C3A]">
            <Instagram className="w-4 h-4" />
            <span>Instagram 私人購買與查詢</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉提示"
            className="w-8 h-8 flex items-center justify-center text-[#111211] hover:bg-[#EFEFED] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex gap-4 items-center bg-white border border-[#E2E4E0] p-3">
            <div className="w-16 h-16 bg-[#EFEFED] shrink-0 overflow-hidden">
              <ResilientImage
                src={piece.image}
                alt={piece.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] text-[#5A605D] tabular-nums">
                {piece.certCode} · {piece.category}
              </div>
              <div className="font-serif text-base font-semibold text-[#111211] truncate">
                {piece.name}
              </div>
              {piece.priceHKD !== null && (
                <div className="text-xs font-semibold text-[#0F4C3A] tabular-nums">
                  HK$ {piece.priceHKD.toLocaleString()}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h2
              id="ig-redirect-title"
              className="font-serif text-2xl font-semibold text-[#111211]"
            >
              請聯絡 IG {IG_HANDLE}
            </h2>
            <p className="text-sm text-[#5A605D] leading-relaxed">
              shinnylines 所有作品皆採一對一專人服務。請透過 Instagram 私訊聯絡{' '}
              <span className="font-semibold text-[#111211]">{IG_HANDLE}</span>{' '}
              確認實物自然光影片、圈口尺寸及購買安排。
            </p>
          </div>

          <div className="bg-white border border-[#E2E4E0] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#5A605D]">
              <span>私訊詢問參考文字</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[#0F4C3A] font-medium hover:underline cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '已複製' : '複製訊息'}</span>
              </button>
            </div>
            <p className="text-xs text-[#111211] leading-relaxed select-all">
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
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F4C3A] hover:bg-[#0B392B] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" />
              <span>立即前往 IG {IG_HANDLE}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="flex items-center justify-between text-xs text-[#5A605D]">
              {autoRedirectEnabled && !redirectAttempted ? (
                <span className="tabular-nums">
                  將於 {countdown} 秒後自動為您跳轉至 {IG_HANDLE}...
                </span>
              ) : (
                <span>
                  {redirectAttempted
                    ? '若瀏覽器未自動開啟分頁，請點擊上方按鈕前往 IG'
                    : '已取消自動跳轉'}
                </span>
              )}

              {autoRedirectEnabled && !redirectAttempted && (
                <button
                  type="button"
                  onClick={() => setAutoRedirectEnabled(false)}
                  className="text-[#111211] underline cursor-pointer"
                >
                  取消自動跳轉
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
