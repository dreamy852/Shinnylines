import { CollectorComment, JadePiece } from '../types';

export const BRAND_NAME = 'Shinny Line';
export const LOGO_URL = '/assets/aistudio/image_5a56a70e.png';
export const IG_HANDLE = '@shinnyline';
export const IG_URL = 'https://www.instagram.com/shinnyline/';
export const INITIAL_ADMIN_EMAIL = 'dreamy852@gmail.com';

export function formatAvailabilityLabel(availability: JadePiece['availability']): string {
  switch (availability) {
    case '現貨可賞':
      return '現貨可挑';
    case '孤品典藏':
      return '唯一孤品';
    case '匠心紀實':
      return '工作室日常';
    default:
      return availability;
  }
}

export function formatCommentCategoryLabel(
  category: CollectorComment['category']
): string {
  switch (category) {
    case '手鐲藏家':
      return '手鐲控分享';
    case '吊墜藏家':
      return '鎖骨鍊穿搭';
    case '戒指耳飾':
      return '戒指＆耳飾';
    case '私人訂製':
      return '私訊客製';
    default:
      return category;
  }
}

export const JADE_CATALOG: JadePiece[] = [
  {
    id: 'sl-imperial-suite',
    certCode: 'SL-2026-008',
    name: '初晴微光・陽綠水滴吊墜＆手鐲',
    caption: '清透玻璃種陽綠 · 18K 香檳金細鑽光環',
    category: '吊墜',
    grade: '高透玻璃種 · 明亮陽綠',
    origin: '緬甸天然礦區',
    dimensions: '水滴裸石 24.5 × 15.2mm｜手鐲圈口 56.2mm',
    weight: '套組總重 72.40 g',
    metal: '18K 香檳金鑲嵌天然白鑽（1.48 ct）',
    priceHKD: 688000,
    availability: '孤品典藏',
    image: '/src/assets/images/hero_jade_suite_1797230699372.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '像清晨陽光穿過樹葉灑下來的清澈綠意。水滴蛋面被一圈細緻小鑽輕輕捧起，搭配溫潤素圈手鐲，無論是配白襯衫還是柔美小洋裝，都自帶一層清透柔焦濾鏡。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.34 g/cm³',
      spectrum: '437nm 及 690nm 天然鉻致色譜線',
      treatment: '100% 天然 A 貨翡翠（無酸洗、無注膠）',
      transparency: '如水晶般透明起光',
    },
  },
  {
    id: 'sl-peace-pendant',
    certCode: 'SL-2026-205',
    name: '雲朵晴水・極簡玫瑰金平安扣',
    caption: '18K 玫瑰金流線扣頭 · 貼合鎖骨的溫柔微光',
    category: '平安扣',
    grade: '高冰晴水綠 · 水潤透亮',
    origin: '緬甸天然礦區',
    dimensions: '外徑 25.0mm · 厚度 6.4mm · 鍊長 45cm（可自由調節）',
    weight: '9.15 g',
    metal: '18K 玫瑰金極簡扣頭＆細鎖骨鍊',
    priceHKD: 54000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_carved_pendant_1797230701041.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '把圓滾滾的晴水冰種平安扣做成最輕巧的日常鎖骨鍊，搭配粉嫩襯膚的 18K 玫瑰金扣頭，單戴清甜有靈氣，跟妳原本的細金鍊疊戴更是氣質滿分。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '437nm 天然翡翠特徵線',
      treatment: '100% 天然 A 貨翡翠',
      transparency: '高冰清透，光線能自然穿過',
    },
  },
  {
    id: 'sl-cord-bracelet',
    certCode: 'SL-2026-240',
    name: '小幸運・晴水冰種路路通手繩',
    caption: '細緻手工絲編 · 18K 金雙環小點綴',
    category: '手繩',
    grade: '高冰晴水綠 · 柔和起膠',
    origin: '緬甸天然礦區',
    dimensions: '路路通珠 14.2 × 11.0mm · 手圍 14–18cm 可調',
    weight: '5.60 g',
    metal: '18K 金小圓環搭配細緻耐磨絲繩',
    priceHKD: 19800,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_cord_bracelet_1797232604176.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '專為每天戴著走的小小幸運設計。水潤透亮的晴水圓珠配上細細的絲編手繩與 18K 金小圓環，跟手錶或細手鍊疊戴都超好看，日常洗手也不用特地摘下來。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '437nm 天然翡翠特徵線',
      treatment: '100% 天然 A 貨翡翠',
      transparency: '高冰半透明，膠感柔潤',
    },
  },
  {
    id: 'sl-cabochon-ring',
    certCode: 'SL-2026-104',
    name: '晨露小森林・陽綠蛋面細戒',
    caption: '18K 霧面拉絲金 · 顯白又有靈氣的指尖亮點',
    category: '戒指',
    grade: '高冰種 · 鮮明陽綠',
    origin: '緬甸天然礦區',
    dimensions: '裸石 13.8 × 10.6 × 6.2mm · 戒圍 #13（可免費微調）',
    weight: '6.82 g',
    metal: '18K 手工拉絲金搭配天然小碎鑽',
    priceHKD: 124000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_cabochon_ring_1797230700861.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '飽滿亮眼的陽綠小蛋面，用年輕感十足的霧面拉絲 18K 金包鑲，徹底告別老派厚重感。在指尖輕輕轉動就會閃爍清亮的小光芒，搭牛仔褲也毫無違和感。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '630–690nm 鉻致色譜線',
      treatment: '100% 天然 A 貨翡翠',
      transparency: '晶瑩起光，無封底全透光鑲嵌',
    },
  },
  {
    id: 'sl-icy-bangle',
    certCode: 'SL-2026-081',
    name: '水墨薄霧・冰種飄花圓鐲',
    caption: '清透高冰底色 · 像水彩暈開的靈動飄花',
    category: '手鐲耳飾',
    grade: '高冰種 · 靈動飄花',
    origin: '緬甸天然礦區',
    dimensions: '圈口 55.5mm · 條寬 12.2mm · 條厚 7.6mm',
    weight: '51.85 g',
    metal: '純天然細緻拋光素鐲',
    priceHKD: 168000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_icy_bangle_1797230699631.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '底色像冰塊一樣乾淨清涼，裡頭的天然藍綠飄花彷彿水彩不小心滴進清水裡暈開，戴在手腕上顯得皮膚特別白皙清透，越看越喜歡。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.33 g/cm³',
      spectrum: '437nm 天然翡翠特徵線',
      treatment: '100% 天然 A 貨翡翠（無任何化學處理）',
      transparency: '高冰透明，清亮玻璃光澤',
    },
  },
  {
    id: 'sl-lavender-earrings',
    certCode: 'SL-2026-119',
    name: '薰衣草泡泡・粉紫水滴耳墜',
    caption: '溫柔淡紫羅蘭 · 輕盈小鑽鉑金耳鉤',
    category: '手鐲耳飾',
    grade: '冰種 · 粉嫩淡紫',
    origin: '緬甸天然礦區',
    dimensions: '單顆水滴 19.4 × 10.8mm · 總長 34.5mm',
    weight: '8.40 g（一對）',
    metal: 'PT950 鉑金鑲嵌天然小鑽',
    priceHKD: 96000,
    availability: '現貨可賞',
    image: '/src/assets/images/jade_lavender_earrings_1797230701390.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '在陽光下依然保有粉嫩淡紫羅蘭色澤的水滴耳墜，像極了虹彩泡泡裡的夢幻微光，隨著腳步在耳邊輕輕晃動，把臉龐襯得特別柔和甜美。',
    gemSpecs: {
      refractiveIndex: '1.66（點測）',
      density: '3.32 g/cm³',
      spectrum: '437nm 天然翡翠特徵線',
      treatment: '100% 天然 A 貨翡翠（天然錳致粉紫色）',
      transparency: '細糯冰至冰種，質地像奶油般細滑',
    },
  },
  {
    id: 'sl-atelier-rough',
    certCode: 'SL-2026-312',
    name: '工作室日常・追光選石小記',
    caption: '在窗邊尋找會呼吸的清透光感',
    category: '匠心紀實',
    grade: '原石選材 · 日光實錄',
    origin: '緬甸礦區直送工作室',
    dimensions: '原石 118 × 92mm · 歷時 42 天細心打磨規劃',
    weight: '原石標本 1,420 g',
    metal: '手工細修＆多道鏡面拋光',
    priceHKD: null,
    availability: '匠心紀實',
    image: '/src/assets/images/jade_atelier_craft_1797230702484.jpg',
    aspectClass: 'aspect-[4/3]',
    story:
      '每一件 Shinny Line 的誕生，都從窗邊陽光下的反覆端詳開始。我們挑掉多餘的紋理，只把最清澈透亮的那一小塊光影，溫柔地送進妳的日常裡。',
    gemSpecs: {
      refractiveIndex: '1.66（實測）',
      density: '3.33 g/cm³',
      spectrum: '天然光譜檢測通過',
      treatment: '原石選材與打磨紀錄',
      transparency: '質地細膩化冰，色澤清透均勻',
    },
  },
];

export const INITIAL_COMMENTS: CollectorComment[] = [
  {
    id: 'rev-1',
    name: 'Chloe Lam',
    role: '藝文策展企劃',
    city: '台北',
    pieceName: '水墨薄霧・冰種飄花圓鐲',
    category: '手鐲藏家',
    rating: 5,
    date: '2026年11月',
    headline: '陽光下的冰透靈氣，戴上瞬間手腕超顯白！',
    content:
      '以前總覺得翡翠手鐲很像媽媽輩的飾品，直到遇見 Shinny Line！收到實物跟 IG 給我看的自然光小短片一模一樣，飄花像水彩一樣清透，現在天天搭白襯衫和針織外套出門。',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Tiffany Cheung',
    role: '插畫師',
    city: '香港',
    pieceName: '晨露小森林・陽綠蛋面細戒',
    category: '戒指耳飾',
    rating: 5,
    date: '2026年10月',
    headline: '完全不老氣！超喜歡這種輕盈的法式文青比例',
    content:
      '一直想找一枚日常去咖啡店寫生也能戴的翡翠戒指。這枚霧面拉絲 18K 金戒托線條超乾淨，把陽綠蛋面襯得好亮眼，朋友還以為是日本設計師輕珠寶，後來又在 IG @shinnyline 回購了耳環。',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Momo 蘇',
    role: '花藝工作室主理人',
    city: '台中',
    pieceName: '雲朵晴水・極簡玫瑰金平安扣',
    category: '吊墜藏家',
    rating: 5,
    date: '2026年09月',
    headline: '玫瑰金跟晴水綠好配，輕盈貼膚到會忘記拿下來',
    content:
      '這顆平安扣的大小對女生鎖骨剛剛好，玫瑰金小扣頭好精緻不會搶戲。私訊 IG 詢問時小幫手超溫柔，在不同光線下拍了好幾支影片給我看，收到打開盒子真的有心動的感覺。',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Vivi 陳',
    role: '平面設計師',
    city: '新加坡',
    pieceName: '薰衣草泡泡・粉紫水滴耳墜',
    category: '私人訂製',
    rating: 5,
    date: '2026年08月',
    headline: '從私訊看實拍影片到收件包裝都像拆禮物一樣',
    content:
      '透過 IG @shinnyline 看完窗邊自然光實拍就立刻決定帶回家。寄來新加坡的包裝像小禮物盒一樣細緻，還附了獨立鑑定證書與小保養卡，戴起來滿滿的少女浪漫感！',
    verified: true,
  },
];

export const RATIONALE_PILLARS = [
  {
    index: '01',
    title: '不加濾鏡的原色 · 只選天然 A 貨',
    summary: '拒絕染色、酸洗與注膠，保留石頭億萬年來最清澈的原色。',
    detail:
      '就像喜歡不加過多裝飾的自然妝感一樣，Shinny Line 每一顆翡翠都是未經化學處理的天然 A 貨。戴在身上的那道光，是大自然最真實的禮物。',
  },
  {
    index: '02',
    title: '會呼吸的微光 · 重視種水與透亮感',
    summary: '比起濃重老氣的深綠，我們更迷戀陽光能穿透的清甜感。',
    detail:
      '我們專挑晶體細膩、像冰塊或晨霧般清透的料子——像是清爽的晴水綠、空靈的飄花，或像夢幻泡泡一樣的粉紫羅蘭，輕輕映亮肌膚。',
  },
  {
    index: '03',
    title: '為日常穿搭而生 · 輕盈少女系 18K 金',
    summary: '告別厚重傳統金飾，用俐落細緻的玫瑰金與香檳金陪妳日常。',
    detail:
      '不論是白 T 配牛仔褲、咖啡廳裡的碎花裙，還是上班的亞麻西裝，Shinny Line 的極簡線條與透光鑲嵌都能自然融入妳的每天穿搭。',
  },
  {
    index: '04',
    title: '陽光實拍與證書 · 把安心放在心上',
    summary: '全數附上正規珠寶鑑定證書，買之前就能先看 4K 自然光影片。',
    detail:
      '在 IG @shinnyline 私訊我們，就會在窗邊自然日光下拍給妳看最真實的顏色與透度，每一件也都有專屬編號證書，讓喜歡變得輕鬆又安心。',
  },
];

export const JADE_GRADING_TABLE = [
  {
    grade: '玻璃種（Glass Jadeite）',
    transparency: '像清澈透明的水晶，光線輕鬆穿透',
    grain: '極度細滑，肉眼完全看不到顆粒',
    luster: '自帶清亮水光感，像會發光一樣',
    positioning: '夢幻逸品 / 給自己或重要時刻的禮物',
  },
  {
    grade: '高冰種（High-Icy）',
    transparency: '高半透明至近全透，清涼通透',
    grain: '質地非常純淨細緻，光感勻亮',
    luster: '透亮水潤，常帶有溫柔的微光膠感',
    positioning: '質感輕奢首選 / 亮眼又有靈氣的日常款',
  },
  {
    grade: '冰種（Icy Jadeite）',
    transparency: '半透明，像夏日杯裡的清冰帶微霧',
    grain: '細膩均勻，常搭配水彩般的飄花',
    luster: '清爽耐看的玻璃光澤',
    positioning: '每日百搭推薦 / 溫柔系穿搭必備',
  },
  {
    grade: '糯冰種（Glutinous-Icy）',
    transparency: '微透明，像柔焦紗幔般夢幻',
    grain: '綿密細滑，色彩柔和化開',
    luster: '如珍珠母貝般的絲緞柔光',
    positioning: '溫柔貼膚 / 粉紫羅蘭最浪漫的質地',
  },
];
