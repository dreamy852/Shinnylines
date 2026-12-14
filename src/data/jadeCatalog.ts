import { CollectorComment, JadePiece } from '../types';

export const IG_HANDLE = '@shinnyline';
export const IG_URL = 'https://www.instagram.com/shinnyline/';
export const INITIAL_ADMIN_EMAIL = 'dreamy852@gmail.com';

export const JADE_CATALOG: JadePiece[] = [
  {
    id: 'sl-imperial-suite',
    certCode: 'SL-2026-008',
    name: '帝王綠雙璧典藏套組',
    caption: '老坑玻璃種正陽綠圓條手鐲暨 18K 金鑲鑽水滴吊墜',
    category: '典藏套組',
    grade: '老坑玻璃種 · 帝王陽綠',
    origin: '緬甸帕敢老坑礦區',
    dimensions: '手鐲圈口 56.2mm · 條寬 11.8mm｜吊墜裸石 24.5 × 15.2mm',
    weight: '套組總重 72.40 g',
    metal: '18K 黃金鑲嵌天然足反白鑽（總重 1.48 ct）',
    priceHKD: 688000,
    availability: '孤品典藏',
    image: '/src/assets/images/hero_jade_suite_1797230699372.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '採自緬甸帕敢百年老坑同一塊高色原石，保留翠色濃郁均勻且水頭飽滿的精華部位。手鐲呈古典圓條福鐲形制，上手溫潤凝翠；水滴形大蛋面以雙圈密鑲天然鑽石圍邊，兼具東方雅韻與高珠寶建築感。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.34 g/cm³',
      spectrum: '437nm 及 690nm 鉻致色特徵吸收線',
      treatment: '天然翡翠（A 貨），未經酸洗及注膠充填',
      transparency: '透明至半透明（起瑩起膠）',
    },
  },
  {
    id: 'sl-icy-bangle',
    certCode: 'SL-2026-081',
    name: '山嵐水墨冰種飄花手鐲',
    caption: '高冰種正圈美人條 · 天然藍綠飄花',
    category: '翡翠手鐲',
    grade: '高冰種 · 靈動飄藍花',
    origin: '緬甸木那場口',
    dimensions: '圈口 55.5mm · 條寬 12.2mm · 條厚 7.6mm',
    weight: '51.85 g',
    metal: '純天然原礦精拋光素鐲',
    priceHKD: 168000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_icy_bangle_1797230699631.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '底妝如初冬晨霧般純淨透亮，天然形成的墨綠色礦脈如水墨暈染般舒展於冰透玉肉之中，毫無雜質棉絮阻隔。正圈內弧貼合腕骨，日常佩戴隨光影流轉展現通透冰感。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '437nm 特徵吸收線',
      treatment: '天然翡翠（A 貨），無任何化學處理',
      transparency: '高冰透明，具強烈剛性玻璃光澤',
    },
  },
  {
    id: 'sl-cabochon-ring',
    certCode: 'SL-2026-104',
    name: '晨露正陽綠蛋面戒指',
    caption: '18K 拉絲霧面黃金 · 奢華微鑲排鑽',
    category: '戒指耳飾',
    grade: '高冰種 · 濃陽正綠',
    origin: '緬甸會卡場口',
    dimensions: '裸石 13.8 × 10.6 × 6.2mm · 戒圍港碼 #13（可免費微調）',
    weight: '6.82 g',
    metal: '18K 手工拉絲黃金搭配 F-G 色 VVS 天然白鑽',
    priceHKD: 124000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_cabochon_ring_1797230700861.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '嚴選飽滿厚實的無紋裂高凸蛋面，色澤濃郁鮮陽且通體放光。戒托採用義大利工藝手工拉絲 18K 黃金，低調的金屬絲絨質感與翡翠的瑩潤玻璃光澤形成鮮明張力。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '630–690nm 鉻致色譜線',
      treatment: '天然翡翠（A 貨）',
      transparency: '晶瑩起光，無封底設計可透視背面玉質',
    },
  },
  {
    id: 'sl-lavender-earrings',
    certCode: 'SL-2026-119',
    name: '煙紫清韻水滴耳墜',
    caption: '冰種皇家紫羅蘭 · 鉑金鑽石耳鉤',
    category: '戒指耳飾',
    grade: '冰種 · 見光不死粉紫',
    origin: '緬甸莫西沙場口',
    dimensions: '單顆水滴 19.4 × 10.8mm · 總長 34.5mm',
    weight: '8.40 g（一對）',
    metal: 'PT950 鉑金鑲嵌梨形包鑲鑽石',
    priceHKD: 96000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_lavender_earrings_1797230701390.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '紫羅蘭翡翠素以「十春九木」聞名，此對耳墜難得兼具細膩冰潤種質與均勻淡雅的薰衣草紫調，在自然日光下依然保有飽滿紫韻。鉑金雙層鑽飾點綴，搖曳生姿而不失典雅克制。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.32 g/cm³',
      spectrum: '437nm 特徵吸收線',
      treatment: '天然翡翠（A 貨），天然錳致紫色',
      transparency: '細糯冰至冰種，質地極度細膩無顆粒感',
    },
  },
  {
    id: 'sl-peace-pendant',
    certCode: 'SL-2026-205',
    name: '晴水冰種平安扣吊墜',
    caption: '18K 玫瑰金簡約扣頭 · 配細緻肖邦鍊',
    category: '項鍊吊墜',
    grade: '高冰晴水綠 · 帶翠絲',
    origin: '緬甸木那場口',
    dimensions: '外徑 25.0mm · 厚度 6.4mm · 鍊長 45cm（含調節扣）',
    weight: '9.15 g',
    metal: '18K 玫瑰金手工包夾扣頭及鍊身',
    priceHKD: 54000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_carved_pendant_1797230701041.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '取傳統「平安扣」外圓內圓、諸事圓融之意，搭配現代極簡的 18K 玫瑰金流線扣頭，摒棄繁複雕花，以極致的拋光弧度呈現老坑冰種翡翠特有的「起膠」溫潤質感，適合每日貼身佩戴。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '437nm 特徵吸收線',
      treatment: '天然翡翠（A 貨）',
      transparency: '高冰透明，水頭足、光澤溫潤',
    },
  },
  {
    id: 'sl-atelier-rough',
    certCode: 'SL-2026-312',
    name: '帕敢原石開窗與匠人手記',
    caption: '二十年資歷玉雕師傅的切料與精修工序',
    category: '匠心紀實',
    grade: '原石標本 · 礦脈實錄',
    origin: '緬甸北部礦區直送工坊',
    dimensions: '原石開窗尺寸 118 × 92mm · 歷時 42 天設計規劃',
    weight: '原石標本 1,420 g',
    metal: '手工精雕與千次細目拋光工藝',
    priceHKD: null,
    availability: '匠心紀實',
    image: '/src/assets/images/jade_atelier_craft_1797230702484.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '每一件 shinnylines 作品皆始於對原石紋理與色帶的深度判讀。老師傅在自然天光下反覆測算切割角度，寧可多捨棄三成邊料，也要避開微小石紋，確保主體手鐲或蛋面達到最佳透光與聚色比例。',
    gemSpecs: {
      refractiveIndex: '1.66（礦體實測）',
      density: '3.33 g/cm³',
      spectrum: '現場光譜檢測合格',
      treatment: '原石毛料開窗實景記錄',
      transparency: '肉質細膩化冰，色根集中處達正陽綠',
    },
  },
];

export const INITIAL_COMMENTS: CollectorComment[] = [
  {
    id: 'rev-1',
    name: '林雅婷',
    role: '當代藝術策展人',
    city: '台北',
    pieceName: '山嵐水墨冰種飄花手鐲',
    category: '手鐲藏家',
    rating: 5,
    date: '2026年11月',
    headline: '自然日光下的冰透靈氣，比照片更動人',
    content:
      '過去選購翡翠總擔心燈光修圖與實物落差，在 shinnylines 台北大安鑑賞室透過窗邊自然光檢視這只飄花手鐲時，玉肉裡的墨翠水草花像懸浮在清泉裡一樣通透。拿到台灣鑑定所複檢確認天然 A 貨無誤，現在幾乎每天都戴著出席展覽。',
    verified: true,
  },
  {
    id: 'rev-2',
    name: '張志明',
    role: '建築事務所合夥人',
    city: '香港',
    pieceName: '晨露正陽綠蛋面戒指',
    category: '戒指耳飾',
    rating: 5,
    date: '2026年10月',
    headline: '擺脫傳統老氣鑲嵌的當代極簡比例',
    content:
      '原本是為太太挑選結婚十週年禮物，希望翡翠能融入日常西裝或簡約襯衫穿搭。這枚 18K 拉絲金戒托沒有俗氣的厚重雕花，反而把陽綠蛋面的飽滿度襯托得極為摩登，太太收到後連帶耳飾也一起私訊 @shinnyline 預約鑑賞了。',
    verified: true,
  },
  {
    id: 'rev-3',
    name: '蘇慧雯',
    role: '茶道空間主理人',
    city: '台中',
    pieceName: '晴水冰種平安扣吊墜',
    category: '吊墜藏家',
    rating: 5,
    date: '2026年09月',
    headline: '溫潤貼膚的日常護身之物，拋光工藝極佳',
    content:
      '我非常在意首飾邊緣的觸感。shinnylines 這款平安扣內圈與外緣的倒角打磨得如絲綢般滑順，戴在頸間完全不覺生硬。晴水綠在茶室木桌與素色棉麻衣料旁顯得格外清雅寧靜，還附了詳細的證書編號可隨時查驗。',
    verified: true,
  },
  {
    id: 'rev-4',
    name: '陳婉儀',
    role: '私人珠寶收藏家',
    city: '新加坡',
    pieceName: '帝王綠雙璧典藏套組',
    category: '私人訂製',
    rating: 5,
    date: '2026年08月',
    headline: '從原石視訊看料到完工作品，全程透明且專業',
    content:
      '透過 IG @shinnyline 聯繫安排一對一 4K 自然光視訊確認套組色調與透光度後，顧問還提供了不同光線角度的微距影片。保價直郵包裝嚴密，附帶獨立機構證書與專屬保養手冊，是我收藏翡翠多年來體驗最安心的一次。',
    verified: true,
  },
];

export const RATIONALE_PILLARS = [
  {
    index: '01',
    title: '源頭直採 · 帕敢老坑脈絡',
    summary: '只取結構緊密、抗磨損且具收藏潛力的緬甸老坑原石。',
    detail:
      '翡翠之美在於「種老」方能歷久彌新。shinnylines 團隊深耕緬甸礦區供應鏈十餘載，堅持只採集晶體顆粒細膩、結構緊緻的老坑料，避開結構疏鬆的新坑礦脈，確保每件作品佩戴多年依然光澤瑩潤。',
  },
  {
    index: '02',
    title: '絕不妥協 · 純天然 A 貨標準',
    summary: '杜絕任何酸洗（B 貨）、染色（C 貨）或覆膜優化。',
    detail:
      '我們深信玉石應保留地質億萬年孕育的真實面貌。所有上架作品皆經過多重偏光顯微鏡與紅外光譜檢測，並隨件附上權威機構證書，支持全球任何正規檢測中心無條件複檢。',
  },
  {
    index: '03',
    title: '寧缺勿濫 · 種水色工並重',
    summary: '為追求主體極致通透與無瑕，切料時寧願捨棄三成邊料。',
    detail:
      '一塊上好原石往往暗藏天然石紋與棉點。我們的玉雕師傅不以「求大求重」為目的，而是以「取精去蕪」為原則，精準規避微裂與雜質，讓每顆蛋面與每只手鐲在自然光下皆能呈現通透起瑩的效果。',
  },
  {
    index: '04',
    title: '當代語彙 · 建築感 18K 金鑲嵌',
    summary: '讓千年東方玉文化，優雅步入現代日常穿著。',
    detail:
      '打破傳統翡翠厚重繁瑣的鑲嵌框架，shinnylines 與專業金工坊合作，採用手工拉絲 18K 金、PT950 鉑金及足反白鑽進行無封底極簡包鑲，既保護脆弱邊緣，又讓光線從背面穿透玉肉，釋放最大光彩。',
  },
];

export const JADE_GRADING_TABLE = [
  {
    grade: '玻璃種（Glass Jadeite）',
    transparency: '全透明，透字清晰',
    grain: '極細緻，肉眼無顆粒感',
    luster: '強玻璃光澤，起剛性螢光',
    positioning: '博物館級孤品典藏 / 傳家首選',
  },
  {
    grade: '高冰種（High-Icy）',
    transparency: '透明至高半透明',
    grain: '極細微，隱約微見交織結構',
    luster: '清亮冰感光澤，常見起膠感',
    positioning: '進階精品收藏 / 重要場合配戴',
  },
  {
    grade: '冰種（Icy Jadeite）',
    transparency: '半透明，如清冰微霧',
    grain: '細膩均勻，偶帶靈動飄花',
    luster: '溫潤玻璃光澤，清爽通透',
    positioning: '日常高雅配戴 / 性價比典範',
  },
  {
    grade: '糯冰種（Glutinous-Icy）',
    transparency: '微透明至半透明',
    grain: '如米湯化開般綿密細潤',
    luster: '柔和油脂至亞玻璃光澤',
    positioning: '溫婉貼膚 / 春帶彩紫羅蘭常見良種',
  },
];

export const SALONS = [
  {
    city: '台北大安私人鑑賞室',
    address: '台北市大安區仁愛路四段 112 號 7 樓之 2（預約制）',
    hours: '週二至週日 11:00 – 19:30（週一公休）',
    phone: '+886 2 2708 5918',
    note: '設有獨立自然光賞玉窗台與精密光譜檢視設備',
  },
  {
    city: '香港中環預約沙龍',
    address: '香港中環畢打街 12 號畢打行 604 室',
    hours: '週一至週六 10:30 – 19:00',
    phone: '+852 2523 8410',
    note: '提供大中華區及海外藏家私人提貨與定製洽談',
  },
];
