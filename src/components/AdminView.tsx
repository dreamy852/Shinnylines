import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  ImagePlus,
  LogIn,
  LogOut,
  Plus,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { User, signInWithPopup, signOut } from 'firebase/auth';
import { BRAND_NAME, IG_HANDLE, JADE_CATALOG, LOGO_URL } from '../data/jadeCatalog';
import { auth, googleProvider } from '../firebase';
import {
  createCloudGalleryItem,
  deleteCloudComment,
  deleteCloudGalleryItem,
  updateCloudGalleryItem,
  uploadImageFileToServer,
} from '../services/firestoreService';
import { CollectorComment, JadePiece } from '../types';
import { ResilientImage } from './ResilientImage';

interface AdminViewProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  cloudItems: JadePiece[];
  cloudComments: CollectorComment[];
  onRefreshCloud: () => Promise<void>;
}

export const AdminView: React.FC<AdminViewProps> = ({
  user,
  authReady,
  isAdmin,
  cloudItems,
  cloudComments,
  onRefreshCloud,
}) => {
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Upload form state
  const [name, setName] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<JadePiece['category']>('平安扣');
  const [availability, setAvailability] =
    useState<JadePiece['availability']>('現貨可賞');
  const [grade, setGrade] = useState('高冰種 · 天然原色');
  const [origin, setOrigin] = useState('緬甸天然礦區');
  const [dimensions, setDimensions] = useState('');
  const [weight, setWeight] = useState('');
  const [metal, setMetal] = useState('純天然精拋 / 18K 金鑲嵌');
  const [priceInput, setPriceInput] = useState('');
  const [certCode, setCertCode] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [story, setStory] = useState('');

  // Inline edit state for existing items
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editPrice, setEditPrice] = useState('');

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : '登入過程發生錯誤，請確認未封鎖彈出視窗'
      );
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage('');
    setStatusMessage('');
    setUploadingImage(true);
    try {
      const uploadedUrl = await uploadImageFileToServer(file);
      setImageUrl(uploadedUrl);
      setStatusMessage('圖片已成功上傳至伺服器！請補充標題與 Caption 後發佈。');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '圖片上傳失敗');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatusMessage('');

    if (!name.trim() || !caption.trim() || !imageUrl.trim()) {
      setErrorMessage('請至少填寫作品名稱、圖片說明（Caption）並上傳或填入圖片連結。');
      return;
    }

    const parsedPrice = priceInput.trim() === '' ? null : Number(priceInput);
    if (parsedPrice !== null && (Number.isNaN(parsedPrice) || parsedPrice < 0)) {
      setErrorMessage('參考價格格式不正確。');
      return;
    }

    setSubmitting(true);
    try {
      await createCloudGalleryItem({
        name: name.trim(),
        caption: caption.trim(),
        category,
        availability,
        grade: grade.trim() || '天然 A 貨翡翠',
        origin: origin.trim() || '緬甸礦區',
        dimensions: dimensions.trim() || `詳情請洽 IG ${IG_HANDLE}`,
        weight: weight.trim() || '依實物標示',
        metal: metal.trim() || '天然原礦 / 18K 金',
        priceHKD: parsedPrice,
        certCode:
          certCode.trim() ||
          `SL-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
        imageUrl: imageUrl.trim(),
        story: story.trim() || caption.trim(),
      });

      setName('');
      setCaption('');
      setDimensions('');
      setWeight('');
      setPriceInput('');
      setCertCode('');
      setImageUrl('');
      setStory('');
      setStatusMessage('作品已發佈至雲端典藏畫廊，所有訪客皆可即時瀏覽。');
      await onRefreshCloud();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '發佈失敗，請稍後再試');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (item: JadePiece) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditCaption(item.caption);
    setEditPrice(item.priceHKD !== null ? String(item.priceHKD) : '');
  };

  const handleSaveEdit = async (id: string) => {
    setErrorMessage('');
    const parsed = editPrice.trim() === '' ? null : Number(editPrice);
    if (parsed !== null && (Number.isNaN(parsed) || parsed < 0)) {
      setErrorMessage('價格必須為有效數字');
      return;
    }
    try {
      await updateCloudGalleryItem(id, {
        name: editName.trim(),
        caption: editCaption.trim(),
        priceHKD: parsed,
      });
      setEditingId(null);
      setStatusMessage('作品 Caption 與資訊已更新。');
      await onRefreshCloud();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '更新失敗');
    }
  };

  const handleDeleteItem = async (id: string) => {
    setErrorMessage('');
    try {
      await deleteCloudGalleryItem(id);
      setStatusMessage('已從雲端畫廊移除該作品。');
      await onRefreshCloud();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '刪除失敗');
    }
  };

  const handleSeedSamples = async () => {
    setSubmitting(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      for (const sample of JADE_CATALOG) {
        const exists = cloudItems.some((item) => item.id === sample.id);
        if (!exists) {
          await createCloudGalleryItem({
            id: sample.id,
            certCode: sample.certCode,
            name: sample.name,
            caption: sample.caption,
            category: sample.category,
            grade: sample.grade,
            origin: sample.origin,
            dimensions: sample.dimensions,
            weight: sample.weight,
            metal: sample.metal,
            priceHKD: sample.priceHKD,
            availability: sample.availability,
            imageUrl: sample.image,
            story: sample.story,
          });
        }
      }
      setStatusMessage('已將預設典藏作品匯入雲端，您現在可以直接編輯或刪除任何作品。');
      await onRefreshCloud();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '匯入失敗');
    } finally {
      setSubmitting(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 text-center text-sm text-[#6E6670]">
        正在驗證登入狀態...
      </div>
    );
  }

  // Not signed in view
  if (!user) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-md mx-auto bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl overflow-hidden shadow-sm">
          <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />
          <div className="p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="p-[1.5px] rounded-xl bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
                <img
                  src={LOGO_URL}
                  alt={BRAND_NAME}
                  className="w-12 h-12 object-contain rounded-[10px] bg-[#FDF8FB] p-1"
                />
              </div>
              <div>
                <div className="font-brand text-base italic text-[#B55477]">Admin Portal</div>
                <div className="font-brand text-2xl text-[#2F2D2A]">{BRAND_NAME}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="font-grace text-2xl text-[#2F2D2A]">管理員登入</h1>
              <p className="text-sm font-light text-[#6E6670] leading-relaxed">
                登入授權管理員帳號後，即可上傳新翡翠珠寶照片（Pictures）、編輯文字說明（Captions）、調整價格並即時發佈至典藏畫廊。
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={handleLogin}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[44px] rounded-xl text-sm font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>使用 Google 帳號登入 (Login)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Signed in, but not an authorized admin
  if (!isAdmin) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-lg mx-auto bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B55477]">
            <ShieldAlert className="w-4 h-4" />
            <span>非管理員帳號</span>
          </div>
          <h1 className="font-grace text-2xl text-[#2F2D2A]">此帳號尚無後台管理權限</h1>
          <p className="text-sm font-light text-[#6E6670] leading-relaxed">
            目前登入帳號為 <span className="font-medium text-[#2F2D2A]">{user.email}</span>。僅限授權管理員可上傳與修改典藏畫廊內容；您仍可使用此帳號於「藏家心語」發表實名鑑賞心得。
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>登出並切換帳號</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Admin Top Header */}
      <div className="border-b border-[#E6D4E5] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-[1.5px] rounded-xl bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
            <img
              src={LOGO_URL}
              alt={BRAND_NAME}
              className="w-12 h-12 object-contain rounded-[10px] bg-[#FDF8FB] p-1"
            />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-medium text-[#B55477]">
              <span className="font-brand text-sm mr-1">{BRAND_NAME}</span>
              Admin Studio · {user.email}
            </div>
            <h1 className="font-grace text-2xl sm:text-3xl text-[#2F2D2A]">
              作品圖片與文案管理後台
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSeedSamples}
            disabled={submitting}
            className="px-4 py-2.5 min-h-[40px] rounded-xl text-xs font-medium text-[#9E4566] bg-[#FCEEF6] border border-[#EBC7DC] hover:border-[#B55477] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            匯入預設作品至雲端編輯
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl text-xs font-medium text-[#6E6670] border border-[#E6D4E5] bg-white hover:text-[#187B7F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>登出</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-[#E8F7F8] border border-[#BDE7EA] text-sm text-[#187B7F] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {/* Upload New Picture & Caption Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handlePublish}
          className="lg:col-span-8 bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-[#2F2D2A]">
            <Plus className="w-4 h-4 text-[#187B7F]" />
            <span>上載新作品（Pictures &amp; Captions）</span>
          </div>

          {/* Picture Upload Box */}
          <div className="space-y-3">
            <label className="block text-xs font-medium text-[#2F2D2A]">
              作品圖片上傳（支援 JPG / PNG / WebP，最大 5MB）*
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <label className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D3B9D6] bg-gradient-to-br from-[#FCEEF6]/60 to-[#E8F7F8]/60 hover:border-[#187B7F] p-6 text-center cursor-pointer transition-colors">
                <Upload className="w-5 h-5 text-[#187B7F] mb-2" />
                <span className="text-xs font-medium text-[#2F2D2A]">
                  {uploadingImage ? '正在上傳圖片...' : '點擊選擇本機圖片檔案'}
                </span>
                <span className="text-[11px] text-[#6E6670] mt-1">
                  上傳後將自動生成永久連結
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>

              <div className="space-y-2">
                <span className="block text-[11px] text-[#6E6670]">
                  或直接貼上圖片網址（URL）：
                </span>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/uploads/... 或 https://..."
                  className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                作品名稱（Title）*
              </label>
              <input
                type="text"
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：晴水冰種極簡平安扣"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                圖片說明（Caption）*
              </label>
              <input
                type="text"
                maxLength={300}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="例如：高冰起瑩 · 18K 金極簡鑲嵌"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">作品分類</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as JadePiece['category'])}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              >
                <option value="平安扣">平安扣</option>
                <option value="吊墜">吊墜</option>
                <option value="手繩">手繩</option>
                <option value="戒指">戒指</option>
                <option value="手鐲耳飾">手鐲 · 耳飾</option>
                <option value="匠心紀實">設計手記</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">典藏狀態</label>
              <select
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as JadePiece['availability'])
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              >
                <option value="現貨可賞">現貨可賞</option>
                <option value="孤品典藏">孤品典藏</option>
                <option value="匠心紀實">設計手記</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                參考價格 HKD（選填）
              </label>
              <input
                type="number"
                min={0}
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="留空則顯示私訊詢價"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] tabular-nums focus:outline-none focus:border-[#187B7F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">種水色澤</label>
              <input
                type="text"
                maxLength={120}
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">產地場口</label>
              <input
                type="text"
                maxLength={120}
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">證書編號</label>
              <input
                type="text"
                maxLength={40}
                value={certCode}
                onChange={(e) => setCertCode(e.target.value)}
                placeholder="例如 SL-2026-501"
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] tabular-nums focus:outline-none focus:border-[#187B7F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">尺寸規格</label>
              <input
                type="text"
                maxLength={160}
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="例如：圈口 55mm · 條寬 12mm"
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">重量</label>
              <input
                type="text"
                maxLength={80}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="例如：9.15 g"
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">鑲嵌材質</label>
              <input
                type="text"
                maxLength={160}
                value={metal}
                onChange={(e) => setMetal(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#2F2D2A]">
              作品詳細描述與設計故事
            </label>
            <textarea
              rows={3}
              maxLength={1200}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="介紹此件翡翠的光澤、種質特色或設計理念..."
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || uploadingImage}
            className="px-6 py-3 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {submitting ? '正在發佈...' : '發佈至典藏畫廊'}
          </button>
        </form>

        {/* Live Preview Panel */}
        <div className="lg:col-span-4 bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 space-y-4">
          <div className="font-brand text-base italic text-[#B55477]">Live Preview</div>
          <div className="aspect-[4/3] rounded-xl bg-[#F6EBF4] overflow-hidden flex items-center justify-center">
            {imageUrl ? (
              <ResilientImage
                src={imageUrl}
                alt={name || '預覽圖片'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center text-xs text-[#6E6670] p-4 space-y-2">
                <ImagePlus className="w-6 h-6 mx-auto opacity-60 text-[#187B7F]" />
                <div>尚未上傳圖片</div>
              </div>
            )}
          </div>
          <div className="space-y-1">
            <div className="text-[11px] text-[#B55477]">
              {category} · {availability}
            </div>
            <div className="font-grace text-lg text-[#2F2D2A]">
              {name || '作品名稱預覽'}
            </div>
            <p className="text-xs font-light text-[#6E6670]">
              {caption || '圖片說明 Caption 將顯示於此'}
            </p>
            {priceInput && (
              <div className="pt-2 text-sm font-medium text-[#8E713C] tabular-nums">
                HK$ {Number(priceInput).toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cloud Gallery Items Management */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-grace text-2xl text-[#2F2D2A]">
            已上載雲端作品管理（{cloudItems.length}）
          </h2>
        </div>

        {cloudItems.length === 0 ? (
          <div className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-8 text-center text-sm font-light text-[#6E6670]">
            雲端目前尚未新增自訂作品。您可使用上方表單上傳新圖片與 Caption，或點擊右上角「匯入預設作品至雲端編輯」。
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cloudItems.map((item) => {
              const isEditing = editingId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-4 flex gap-4 items-start"
                >
                  <div className="w-24 h-20 rounded-xl bg-[#F6EBF4] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                          placeholder="作品名稱"
                        />
                        <input
                          type="text"
                          value={editCaption}
                          onChange={(e) => setEditCaption(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                          placeholder="圖片 Caption"
                        />
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-[#FDF8FB] border border-[#E6D4E5] tabular-nums focus:outline-none focus:border-[#187B7F]"
                          placeholder="價格 HKD（可留空）"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(item.id)}
                            className="px-3 py-1.5 rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] cursor-pointer"
                          >
                            儲存變更
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 rounded-xl text-xs text-[#6E6670] bg-[#FCEEF6] cursor-pointer"
                          >
                            取消
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="text-[11px] text-[#B55477] tabular-nums">
                          {item.category} · {item.certCode}
                        </div>
                        <div className="font-grace text-base text-[#2F2D2A] truncate">
                          {item.name}
                        </div>
                        <p className="text-xs font-light text-[#6E6670] line-clamp-2">
                          {item.caption}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-medium text-[#8E713C] tabular-nums">
                            {item.priceHKD !== null
                              ? `HK$ ${item.priceHKD.toLocaleString()}`
                              : '私訊詢價'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(item)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-[#2F2D2A] hover:text-[#187B7F] hover:bg-[#E8F7F8] cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>編輯</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(item.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>刪除</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Cloud Comments Moderation */}
      {cloudComments.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-grace text-xl text-[#2F2D2A]">
            雲端藏家心語管理（{cloudComments.length}）
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cloudComments.map((comment) => (
              <div
                key={comment.id}
                className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-4 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#2F2D2A]">
                    {comment.name} · {comment.pieceName}
                  </div>
                  <div className="text-xs font-light text-[#6E6670]">{comment.headline}</div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteCloudComment(comment.id);
                    await onRefreshCloud();
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                >
                  移除
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
