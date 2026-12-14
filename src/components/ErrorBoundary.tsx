import React from 'react';
import { BRAND_NAME, LOGO_URL } from '../data/jadeCatalog';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || '系統發生未預期錯誤',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-pearl-aura px-6">
          <div className="max-w-md w-full bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl overflow-hidden">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={LOGO_URL}
                  alt={BRAND_NAME}
                  className="w-10 h-10 object-contain rounded-xl bg-[#FDF8FB] border border-[#E6D4E5] p-0.5"
                />
                <div className="font-brand text-2xl text-[#2F2D2A]">{BRAND_NAME}</div>
              </div>
              <p className="text-sm font-light text-[#6E6670] leading-relaxed">
                頁面載入時發生暫時性問題，請重新整理頁面再試。
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer"
              >
                重新整理頁面
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
