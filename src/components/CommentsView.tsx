import React, { useMemo, useState } from 'react';
import { CheckCircle2, LogIn, Star } from 'lucide-react';
import { User, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { createCloudComment } from '../services/firestoreService';
import { CollectorComment, JadePiece } from '../types';

interface CommentsViewProps {
  catalog: JadePiece[];
  comments: CollectorComment[];
  user: User | null;
  isAdmin: boolean;
  onRefreshComments: () => Promise<void>;
}

type CommentFilter = '全部評價' | '手鐲藏家' | '吊墜藏家' | '戒指耳飾' | '私人訂製';

const COMMENT_FILTERS: CommentFilter[] = [
  '全部評價',
  '手鐲藏家',
  '吊墜藏家',
  '戒指耳飾',
  '私人訂製',
];

export const CommentsView: React.FC<CommentsViewProps> = ({
  catalog,
  comments,
  user,
  isAdmin,
  onRefreshComments,
}) => {
  const [filter, setFilter] = useState<CommentFilter>('全部評價');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [city, setCity] = useState('台北');
  const [category, setCategory] = useState<CollectorComment['category']>('手鐲藏家');
  const [pieceName, setPieceName] = useState(catalog[1]?.name ?? catalog[0]?.name ?? '');
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const filteredComments = useMemo(() => {
    if (filter === '全部評價') return comments;
    return comments.filter((c) => c.category === filter);
  }, [comments, filter]);

  const avgRating = useMemo(() => {
    if (comments.length === 0) return '5.0';
    const total = comments.reduce((sum, c) => sum + c.rating, 0);
    return (total / comments.length).toFixed(1);
  }, [comments]);

  const handleSignInForComment = async () => {
    setErrorMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '登入失敗，請稍後再試');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setErrorMsg('請先登入 Google 帳號以發表實名藏家心語。');
      return;
    }
    if (!name.trim() || !headline.trim() || !content.trim()) {
      setErrorMsg('請完整填寫藏家姓名、心得標題及鑑賞評價內容。');
      return;
    }

    const now = new Date();
    const formattedDate = `${now.getFullYear()}年${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}月`;

    setSubmitting(true);
    setErrorMsg('');
    try {
      await createCloudComment({
        name: name.trim(),
        role: role.trim() || '典藏貴賓',
        city: city.trim() || '台北',
        pieceName: pieceName || 'shinnylines 典藏作品',
        category,
        rating,
        date: formattedDate,
        headline: headline.trim(),
        content: content.trim(),
        verified: isAdmin,
      });

      setName('');
      setRole('');
      setHeadline('');
      setContent('');
      setRating(5);
      setSubmittedNotice(true);
      setFilter('全部評價');
      await onRefreshComments();
      window.setTimeout(() => setSubmittedNotice(false), 4000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '發佈失敗，請稍後再試');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
      {/* Header & Summary Strip */}
      <div className="border-b border-[#E2E4E0] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-xs font-medium text-[#0F4C3A]">Customer&apos;s Comment · 藏家心語</div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111211]">
            藏家心語與實物鑑賞見證
          </h1>
          <p className="text-sm sm:text-[15px] text-[#5A605D] leading-relaxed">
            收錄來自台北、香港、新加坡及海外藏家收到實物與複檢後的真實配戴紀錄，登入後即可永久保存並分享您的鑑賞體驗。
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 border border-[#E2E4E0] bg-white divide-x divide-[#E2E4E0]">
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#5A605D]">平均滿意度</div>
            <div className="font-serif text-lg sm:text-2xl font-semibold text-[#0F4C3A] tabular-nums">
              {avgRating} / 5.0
            </div>
          </div>
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#5A605D]">實名評價數</div>
            <div className="font-serif text-lg sm:text-2xl font-semibold text-[#111211] tabular-nums">
              {182 + comments.length} 則
            </div>
          </div>
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#5A605D]">複檢合格率</div>
            <div className="font-serif text-lg sm:text-2xl font-semibold text-[#111211] tabular-nums">
              100%
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1 p-1 bg-[#EFEFED] overflow-x-auto max-w-full sm:w-fit">
        {COMMENT_FILTERS.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 min-h-[40px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#111211] shadow-xs font-semibold'
                  : 'text-[#5A605D] hover:text-[#111211]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Comments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredComments.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#E2E4E0] p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#5A605D]">
                <span>
                  {item.category} · {item.pieceName}
                </span>
                <span className="tabular-nums">{item.date}</span>
              </div>

              <div className="flex items-center gap-1" aria-label={`評分 ${item.rating} 星`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < item.rating
                        ? 'fill-[#8C7A5B] text-[#8C7A5B]'
                        : 'text-[#E2E4E0]'
                    }`}
                  />
                ))}
              </div>

              <h2 className="font-serif text-xl font-semibold text-[#111211]">
                {item.headline}
              </h2>

              <p className="text-sm leading-[1.8] text-[#5A605D]">{item.content}</p>
            </div>

            <div className="pt-4 border-t border-[#E2E4E0] flex items-center justify-between text-xs">
              <div className="text-[#111211] font-medium">
                {item.name} ·{' '}
                <span className="text-[#5A605D] font-normal">
                  {item.role} · {item.city}
                </span>
              </div>
              {item.verified && (
                <span className="text-[#0F4C3A] font-medium">已認證實物藏家</span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Submit Comment Form */}
      <section className="bg-white border border-[#E2E4E0] p-7 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-semibold text-[#111211]">
              撰寫您的鑑賞回饋
            </h2>
            <p className="text-sm text-[#5A605D]">
              登入 Google 帳號後即可於雲端發佈真實藏家回饋，供所有訪客瀏覽。
            </p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={handleSignInForComment}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#0F4C3A] hover:bg-[#0B392B] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Google 登入發表評價</span>
            </button>
          )}
        </div>

        {submittedNotice && (
          <div className="p-4 bg-[#0F4C3A]/8 border border-[#0F4C3A]/25 flex items-center gap-2.5 text-sm text-[#0F4C3A]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>感謝您的寶貴回饋！您的藏家心語已永久儲存並發佈至雲端評價列表。</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                藏家姓名 *
              </label>
              <input
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：許文華"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                職業或身份頭銜
              </label>
              <input
                type="text"
                maxLength={80}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="例如：室內設計師"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                所在城市
              </label>
              <input
                type="text"
                maxLength={60}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="台北 / 香港 / 新加坡"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                藏家分類
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as CollectorComment['category'])
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              >
                <option value="手鐲藏家">手鐲藏家</option>
                <option value="吊墜藏家">吊墜藏家</option>
                <option value="戒指耳飾">戒指耳飾</option>
                <option value="私人訂製">私人訂製</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                鑑賞或收藏作品
              </label>
              <select
                value={pieceName}
                onChange={(e) => setPieceName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              >
                {catalog.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                評分星等
              </label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} 星`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        star <= rating
                          ? 'fill-[#8C7A5B] text-[#8C7A5B]'
                          : 'text-[#E2E4E0]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#111211]">
              心得一句話摘要 *
            </label>
            <input
              type="text"
              maxLength={140}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="例如：自然光下的起膠感非常驚艷，顧問講解專業細心"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#111211]">
              詳細鑑賞與配戴體驗 *
            </label>
            <textarea
              rows={4}
              maxLength={1000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="歡迎分享實物光澤、圈口尺寸貼合度、證書複檢或 IG 私訊服務體驗..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
            />
          </div>

          {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 text-sm font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {submitting ? '正在發佈...' : '發佈藏家評價'}
          </button>
        </form>
      </section>
    </div>
  );
};
