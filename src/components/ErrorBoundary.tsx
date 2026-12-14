import React from 'react';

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
        <div className="min-h-screen flex items-center justify-center bg-[#F8F8F6] px-6">
          <div className="max-w-md w-full bg-white border border-[#E2E4E0] p-8 space-y-4">
            <div className="font-serif text-2xl font-semibold text-[#111211]">
              shinnylines
            </div>
            <p className="text-sm text-[#5A605D] leading-relaxed">
              頁面載入時發生暫時性問題，請重新整理頁面再試。
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-xs font-medium text-white bg-[#0F4C3A] hover:bg-[#0B392B] transition-colors cursor-pointer"
            >
              重新整理頁面
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
