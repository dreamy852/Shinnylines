import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, Mail, ShieldCheck, Video } from 'lucide-react';
import { BRAND_NAME, IG_HANDLE, IG_URL, LOGO_URL } from '../data/jadeCatalog';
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
  const [inquiryType, setInquiryType] = useState('問問價格與現貨');
  const [contactChannel, setContactChannel] = useState('Instagram 私訊聊聊');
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
      setErrorMsg('請幫忙留一下妳的稱呼，還有 IG 帳號或聯絡電話喔～');
      return;
    }

    const record: InquiryRecord = {
      referenceId: `SL-INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      inquiryType,
      salon: contactChannel,
      preferredDate: preferredDate || '隨時都可以',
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
      <div className="border-b border-[#E6D4E5] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="font-brand text-base italic text-[#B55477]">
            Say Hello · 聯絡我們
          </div>
          <h1 className="font-grace text-3xl sm:text-4xl text-[#2F2D2A]">
            來 IG {IG_HANDLE} 找我們聊聊天、挑珠寶
          </h1>
          <p className="text-sm sm:text-[15px] font-light text-[#6E6670] leading-relaxed">
            看到心動的作品想看更多自然光影片、想問手圍合不合適，或想找專屬小禮物，都歡迎直接私訊 {IG_HANDLE}，也可以在右邊留小紙條給我們。
          </p>
        </div>

        <a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Instagram className="w-4 h-4" />
          <span>立即私訊 IG {IG_HANDLE}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: IG Concierge & Online Service Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-[#FDE7F3]/90 via-white/90 to-[#DCF6F8]/90 backdrop-blur-md border border-[#E6D4E5] rounded-2xl overflow-hidden">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />
            <div className="p-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="p-[1.5px] rounded-xl bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
                  <img
                    src={LOGO_URL}
                    alt={BRAND_NAME}
                    className="w-12 h-12 object-contain rounded-[10px] bg-[#FDF8FB] p-1"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B55477]">
                    <Instagram className="w-3.5 h-3.5" />
                    <span>IG 一對一溫柔選購</span>
                  </div>
                  <div className="font-brand text-2xl text-[#2F2D2A]">{IG_HANDLE}</div>
                </div>
              </div>
              <p className="text-xs font-light text-[#6E6670] leading-relaxed">
                {BRAND_NAME} 不設冰冷的線上購物車，因為每顆天然翡翠都是獨一無二的。私訊 Instagram 讓我們為妳確認現貨、拍自然光實拍與安排寄送吧！
              </p>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-medium bg-[#187B7F] text-white hover:bg-[#136568] transition-colors whitespace-nowrap"
              >
                <span>前往 Instagram {IG_HANDLE}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#187B7F]">
              <Video className="w-4 h-4" />
              <span>窗邊自然光實拍＆試戴短片</span>
            </div>
            <p className="text-xs font-light text-[#6E6670] leading-relaxed">
              會在窗邊自然日光跟室內黃光下拍實物小影片給妳看，不開美顏濾鏡，看清楚光澤跟上手比例再決定。
            </p>
          </div>

          <div className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B55477]">
              <ShieldCheck className="w-4 h-4" />
              <span>順豐保價寄送 · 附贈絨布小禮盒</span>
            </div>
            <p className="text-xs font-light text-[#6E6670] leading-relaxed">
              香港、台灣及海外都採順豐全額保價專遞，裡面會附上天然 A 貨證書、品牌絨布盒跟拭布小卡，送禮也超好看。
            </p>
          </div>

          <div className="bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#187B7F]">
              <Mail className="w-4 h-4" />
              <span>工作室聯絡信箱</span>
            </div>
            <div className="text-sm font-medium text-[#2F2D2A]">
              concierge@shinnylines.com
            </div>
          </div>
        </div>

        {/* Right: Online Inquiry Form */}
        <div className="lg:col-span-7 bg-white/85 backdrop-blur-md border border-[#E6D4E5] rounded-2xl p-6 sm:p-9 space-y-6">
          <div className="space-y-1">
            <h2 className="font-grace text-2xl text-[#2F2D2A]">
              留一張小紙條給我們
            </h2>
            <p className="text-xs font-light text-[#6E6670]">
              告訴我們妳感興趣的款式和聯絡方式，或是直接私訊 IG {IG_HANDLE} 最快找到我們！
            </p>
          </div>

          {latestReceipt && (
            <div className="p-5 rounded-xl bg-[#E8F7F8] border border-[#BDE7EA] space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-[#187B7F]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  小紙條已收到 · 編號{' '}
                  <span className="tabular-nums">{latestReceipt.referenceId}</span>
                </span>
              </div>
              <p className="text-xs font-light text-[#2F2D2A] leading-relaxed">
                謝謝 {latestReceipt.name}！我們已經收到妳關於「{latestReceipt.inquiryType} —{' '}
                {latestReceipt.interestedPiece}」的留言，會透過 {latestReceipt.contactInfo} 聯絡妳喔；想快一點看影片的話也可以直接私訊 IG {IG_HANDLE}！
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                想問什麼呢？
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['問問價格與現貨', '看 4K 自然光影片', '客製尺寸或鍊長', '證書與保養問題'].map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`py-2.5 px-2.5 min-h-[42px] rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        inquiryType === type
                          ? 'border-[#187B7F] bg-[#E8F7F8] text-[#187B7F]'
                          : 'border-[#E6D4E5] text-[#6E6670] hover:text-[#B55477]'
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
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  希望我們怎麼聯絡妳
                </label>
                <select
                  value={contactChannel}
                  onChange={(e) => setContactChannel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                >
                  <option value="Instagram 私訊聊聊">Instagram 私訊聊聊</option>
                  <option value="線上自然光視訊看實物">線上自然光視訊看實物</option>
                  <option value="WhatsApp / LINE 回覆">WhatsApp / LINE 回覆</option>
                  <option value="Email 寄信給我">Email 寄信給我</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  方便聯繫的日期（選填）
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] tabular-nums focus:outline-none focus:border-[#187B7F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  怎麼稱呼妳 *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="輸入名字或暱稱"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  IG 帳號 / 電話 / LINE *
                </label>
                <input
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="例如：@your_ig 或手機號碼"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  Email 信箱（選填）
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#2F2D2A]">
                  心動的那一件
                </label>
                <select
                  value={interestedPiece}
                  onChange={(e) => setInterestedPiece(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
                >
                  {catalog.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}（{item.certCode}）
                    </option>
                  ))}
                  <option value="想找特定手圍手鐲或客製款式">
                    想找特定手圍手鐲或客製款式
                  </option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#2F2D2A]">
                想跟我們說的話（手圍、預算或想看的光線角度都可以寫）
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="例如：想看看這條平安扣在太陽光下的樣子，或者平常戴 #12 戒圍..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#FDF8FB] border border-[#E6D4E5] focus:outline-none focus:border-[#187B7F]"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl text-xs font-medium text-white bg-[#187B7F] hover:bg-[#136568] transition-colors cursor-pointer whitespace-nowrap"
            >
              送出小紙條
            </button>
          </form>

          {inquiries.length > 0 && (
            <div className="pt-5 border-t border-[#E6D4E5] space-y-2.5">
              <div className="text-xs font-medium text-[#2F2D2A]">
                剛剛送出的小紙條
              </div>
              <div className="space-y-2">
                {inquiries.slice(0, 3).map((rec) => (
                  <div
                    key={rec.referenceId}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-xl bg-[#FDF8FB] border border-[#E6D4E5] px-3.5 py-2.5"
                  >
                    <span className="font-medium text-[#2F2D2A] tabular-nums">
                      {rec.referenceId} · {rec.inquiryType}
                    </span>
                    <span className="text-[#6E6670]">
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
