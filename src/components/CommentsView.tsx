import React, { useMemo, useState } from 'react';
import { CheckCircle2, LogIn, Star } from 'lucide-react';
import { User, signInWithPopup } from 'firebase/auth';
import { BRAND_NAME, formatCommentCategoryLabel } from '../data/jadeCatalog';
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

type CommentFilter = '全部評價' | CollectorComment['category'];

const COMMENT_FILTERS: { id: CommentFilter; label: string }[] = [
  { id: '全部評價', label: '全部評價' },
  { id: '手鐲藏家', label: '手鐲控分享' },
  { id: '吊墜藏家', label: '鎖骨鍊穿搭' },
  { id: '戒指耳飾', label: '戒指＆耳飾' },
  { id: '私人訂製', label: '私訊客製' },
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
  const [city, setCity] = useState('香港');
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
      setErrorMsg('請先登入 Google 帳號就可以寫下妳的心得囉。');
      return;
    }
    if (!name.trim() || !headline.trim() || !content.trim()) {
      setErrorMsg('請幫忙填寫暱稱、一句話小標題跟心得內容喔。');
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
        role: role.trim() || '質感生活家',
        city: city.trim() || '香港',
        pieceName: pieceName || `${BRAND_NAME} 輕珠寶`,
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
      <div className="border-b border-[#E6D4E5] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-2">
          <div className="font-brand text-base italic text-[#B55477]">
            Sweet Notes · 心動筆記
          </div>
          <h1 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
            女孩們的實物開箱與穿搭日記
          </h1>
          <p className="text-sm sm:text-[15px] font-light text-[#6E6670] leading-relaxed">
            收錄來自香港、台北、新加坡和各地女孩收到禮物後的真實分享，登入後也歡迎寫下妳與它的日常小故事。
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-3 border border-[#E6D4E5] rounded-2xl overflow-hidden bg-gradient-to-r from-[#FCEEF6]/90 via-white/90 to-[#E8F7F8]/90 divide-x divide-[#E6D4E5]">
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#6E6670]">喜歡指數</div>
            <div className="font-grace text-xl sm:text-2xl text-[#B55477] tabular-nums">
              {avgRating} / 5.0
            </div>
          </div>
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#6E6670]">真實筆記</div>
            <div className="font-grace text-xl sm:text-2xl text-[#187B7F] tabular-nums">
              {182 + comments.length} 則
            </div>
          </div>
          <div className="p-3 sm:p-4 space-y-0.5">
            <div className="text-[11px] sm:text-xs text-[#6E6670]">天然 A 貨認證</div>
            <div className="font-grace text-xl sm:text-2xl text-[#2F2D2A] tabular-nums">
              100%
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-gradient-to-r from-[#FCEEF6] via-[#F4EEFC] to-[#E8F7F8] border border-[#E6D4E5] overflow-x-auto max-w-full sm:w-fit">
        {COMMENT_FILTERS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#187B7F] shadow-xs font-medium'
                  : 'text-[#6E6670] hover:text-[#B55477]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Comments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredComments.map((item) => (
          <article
            key={item.id}
            className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6E6670]">
                <span className="text-[#B55477]">
                  {formatCommentCategoryLabel(item.category)} · {item.pieceName}
                </span>
                <span className="tabular-nums">{item.date}</span>
              </div>

              <div className="flex items-center gap-1" aria-label={`評分 ${item.rating} 星`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < item.rating
                        ? 'fill-[#ED8FB8] text-[#ED8FB8]'
                        : 'text-[#E6D4E5]'
                    }`}
                  />
                ))}
              </div>

              <h2 className="font-grace text-xl text-[#2F2D2A]">{item.headline}</h2>

              <p className="text-sm font-light leading-[1.85] text-[#6E6670]">
                {item.content}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E6D4E5] flex items-center justify-between text-xs">
              <div className="text-[#2F2D2A] font-medium">
                {item.name} ·{' '}
                <span className="text-[#6E6670] font-light">
                  {item.role} · {item.city}
                </span>
              </div>
              {item.verified && (
                <span className="text-[#187B7F] font-medium">實物佩戴認證</span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Submit Comment Form */}
      <section className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-7 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-grace text-2xl text-[#2F2D2A]">寫下妳的心動心得</h2>
            <p className="text-sm font-light text-[#6E6670]">
              登入 Google 帳號就能把妳的實拍感受分享出來，讓更多喜歡翡翠的女孩看到！
            </p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={handleSignInForComment}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Google 登入寫筆記</span>
            </button>
          )}
        </div>

        {submittedNotice && (
          <div className="p-4 rounded-xl bg-[#E8F7F8] border border-[#BDE7EA] flex items-center gap-2.5 text-sm text-[#187B7F]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>收到妳的溫柔回饋囉！筆記已經貼上來給大家看啦。</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                妳的名字或小暱稱 *
              </label>
              <input
                type="text"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：Emily / 小晴"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                日常身份（選填）
              </label>
              <input
                type="text"
                maxLength={80}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="例如：插畫師 / 咖啡店員"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                所在城市
              </label>
              <input
                type="text"
                maxLength={60}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="香港 / 台北 / 新加坡"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                分享分類
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as CollectorComment['category'])
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              >
                <option value="手鐲藏家">手鐲控分享</option>
                <option value="吊墜藏家">鎖骨鍊穿搭</option>
                <option value="戒指耳飾">戒指＆耳飾</option>
                <option value="私人訂製">私訊客製</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                帶回家的作品
              </label>
              <select
                value={pieceName}
                onChange={(e) => setPieceName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              >
                {catalog.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                心動星數
              </label>
              <div className="flex items-center gap-1.5 h-[42px]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} 星`}
                    className="p-1.5 rounded-lg cursor-pointer hover:bg-[#FCEEF6]"
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        star <= rating
                          ? 'fill-[#ED8FB8] text-[#ED8FB8]'
                          : 'text-[#E6D4E5]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#2F2D2A]">
              一句話小標題 *
            </label>
            <input
              type="text"
              maxLength={140}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="例如：戴起來超級顯白，日常配小洋裝剛剛好！"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#2F2D2A]">
              妳的開箱或日常配戴故事 *
            </label>
            <textarea
              rows={4}
              maxLength={1000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="歡迎分享陽光下的顏色、搭起來的穿搭感覺，或私訊 IG 挑款的體驗喔..."
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
            />
          </div>

          {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {submitting ? '正在貼上筆記...' : '送出心動筆記'}
          </button>
        </form>
      </section>
    </div>
  );
};
