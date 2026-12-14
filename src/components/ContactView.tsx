import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, Mail, ShieldCheck, Video } from 'lucide-react';
import { IG_HANDLE, IG_URL } from '../data/jadeCatalog';
import { InquiryRecord, JadePiece } from '../types';

interface ContactViewProps {
  catalog: JadePiece[];
  inquiries: InquiryRecord[];
  onSubmitInquiry: (record: InquiryRecord) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  catalog,
  inquiries,
  onSubmitInquiry,
}) => {
  const [inquiryType, setInquiryType] = useState('作品詢價與細節');
  const [contactChannel, setContactChannel] = useState('Instagram 私訊回覆');
  const [preferredDate, setPreferredDate] = useState('');
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [email, setEmail] = useState('');
  const [interestedPiece, setInterestedPiece] = useState(catalog[0]?.name ?? '');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestReceipt, setLatestReceipt] = useState<InquiryRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim()) {
      setErrorMsg('請填寫您的姓名與 Instagram 帳號或聯絡電話。');
      return;
    }

    const record: InquiryRecord = {
      referenceId: `SL-INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      inquiryType,
      salon: contactChannel,
      preferredDate: preferredDate || '即時安排',
      name: name.trim(),
      contactInfo: contactInfo.trim(),
      email: email.trim(),
      interestedPiece,
      message: message.trim(),
      submittedAt: new Date().toLocaleString('zh-TW'),
    };

    onSubmitInquiry(record);
    setLatestReceipt(record);
    setErrorMsg('');
    setMessage('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="border-b border-[#E2E4E0] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#0F4C3A]">Contact Us · 聯絡我們</div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111211]">
            聯絡 IG {IG_HANDLE} 諮詢與訂購
          </h1>
          <p className="text-sm sm:text-[15px] text-[#5A605D] leading-relaxed">
            歡迎直接透過 Instagram 私訊 {IG_HANDLE} 購買、索取 4K 自然光實拍影片或洽詢專屬珠寶訂製服務，亦可透過下方表單留下您的聯絡資訊。
          </p>
        </div>

        <a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-xs font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Instagram className="w-4 h-4" />
          <span>立即私訊 IG {IG_HANDLE}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: IG Concierge & Online Service Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#111211] text-white p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs text-white/75">
              <Instagram className="w-4 h-4" />
              <span>官方購買與即時客服窗口</span>
            </div>
            <div className="font-serif text-3xl font-semibold">{IG_HANDLE}</div>
            <p className="text-xs text-white/80 leading-relaxed">
              所有作品均不設線上購物車，請直接透過 Instagram 私訊聯絡我們確認現貨保留、自然光細節與配送安排。
            </p>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-white text-[#111211] hover:bg-[#EFEFED] transition-colors whitespace-nowrap"
            >
              <span>前往 Instagram {IG_HANDLE}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white border border-[#E2E4E0] p-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F4C3A]">
              <Video className="w-4 h-4" />
              <span>4K 自然光實物視訊看玉</span>
            </div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              提供窗邊自然散射日光與室內光源實拍影片及即時視訊連線，讓您在無濾鏡狀態下看清種水、飄花與結構細節。
            </p>
          </div>

          <div className="bg-white border border-[#E2E4E0] p-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F4C3A]">
              <ShieldCheck className="w-4 h-4" />
              <span>順豐保價直郵 · 複檢保障</span>
            </div>
            <p className="text-xs text-[#5A605D] leading-relaxed">
              香港、台灣及海外均採順豐全額保價專遞配送，隨件附上天然 A 貨翡翠證書與品牌絨盒包裝。
            </p>
          </div>

          <div className="bg-white border border-[#E2E4E0] p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F4C3A]">
              <Mail className="w-4 h-4" />
              <span>官方貴賓信箱</span>
            </div>
            <div className="text-sm font-medium text-[#111211]">
              concierge@shinnylines.com
            </div>
          </div>
        </div>

        {/* Right: Online Inquiry Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2E4E0] p-6 sm:p-9 space-y-6">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-semibold text-[#111211]">
              線上珠寶諮詢表單
            </h2>
            <p className="text-xs text-[#5A605D]">
              留下您心儀的作品與聯絡方式，或直接私訊 IG {IG_HANDLE} 由專人為您服務。
            </p>
          </div>

          {latestReceipt && (
            <div className="p-5 bg-[#0F4C3A]/8 border border-[#0F4C3A]/30 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F4C3A]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  諮詢已送出 · 編號{' '}
                  <span className="tabular-nums">{latestReceipt.referenceId}</span>
                </span>
              </div>
              <p className="text-xs text-[#111211] leading-relaxed">
                親愛的 {latestReceipt.name}，我們已收到您「{latestReceipt.inquiryType} —{' '}
                {latestReceipt.interestedPiece}」的諮詢，將透過 {latestReceipt.contactInfo} 回覆您；您亦可直接私訊 IG {IG_HANDLE} 加速處理。
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#111211]">
                諮詢服務類型
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['作品詢價與細節', '4K 視訊看玉', '專屬珠寶訂製', '複檢與售後保養'].map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`py-2.5 px-2.5 min-h-[42px] text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        inquiryType === type
                          ? 'border-[#0F4C3A] bg-[#0F4C3A]/8 text-[#0F4C3A]'
                          : 'border-[#E2E4E0] text-[#5A605D] hover:text-[#111211]'
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  偏好回覆方式
                </label>
                <select
                  value={contactChannel}
                  onChange={(e) => setContactChannel(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
                >
                  <option value="Instagram 私訊回覆">Instagram 私訊回覆</option>
                  <option value="線上 4K 自然光視訊">線上 4K 自然光視訊</option>
                  <option value="WhatsApp / LINE 聯繫">WhatsApp / LINE 聯繫</option>
                  <option value="電子郵件回覆">電子郵件回覆</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  方便聯繫日期（選填）
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] tabular-nums focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  貴賓姓名 *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="請輸入您的姓名"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  Instagram 帳號 / 電話 / LINE *
                </label>
                <input
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="例如：@your_ig 或聯絡電話"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  電子信箱（選填）
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#111211]">
                  感興趣的作品或品類
                </label>
                <select
                  value={interestedPiece}
                  onChange={(e) => setInterestedPiece(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
                >
                  {catalog.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}（{item.certCode}）
                    </option>
                  ))}
                  <option value="專屬客製鑲嵌或尋找特定圈口手鐲">
                    專屬客製鑲嵌或尋找特定圈口手鐲
                  </option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#111211]">
                備註需求（例如手鐲圈口、預算區間或贈禮需求）
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="請告訴我們您的配戴習慣或想看的其他自然光細節..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2E4E0] focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#111211] hover:bg-[#0F4C3A] transition-colors cursor-pointer whitespace-nowrap"
            >
              送出諮詢請求
            </button>
          </form>

          {inquiries.length > 0 && (
            <div className="pt-5 border-t border-[#E2E4E0] space-y-2.5">
              <div className="text-xs font-semibold text-[#111211]">
                近期已提交諮詢紀錄
              </div>
              <div className="space-y-2">
                {inquiries.slice(0, 3).map((rec) => (
                  <div
                    key={rec.referenceId}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#F8F8F6] border border-[#E2E4E0] px-3 py-2"
                  >
                    <span className="font-medium text-[#111211] tabular-nums">
                      {rec.referenceId} · {rec.inquiryType}
                    </span>
                    <span className="text-[#5A605D]">
                      {rec.interestedPiece} · {rec.salon}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
