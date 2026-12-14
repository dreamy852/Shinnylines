export type TabId =
  | 'home'
  | 'gallery'
  | 'rationale'
  | 'comments'
  | 'craft'
  | 'contact'
  | 'admin';

export type JewelryCategory =
  | '全部作品'
  | '平安扣'
  | '吊墜'
  | '手繩'
  | '戒指'
  | '手鐲耳飾'
  | '翡翠手鐲'
  | '項鍊吊墜'
  | '戒指耳飾'
  | '典藏套組'
  | '匠心紀實';

export interface JadePiece {
  id: string;
  certCode: string;
  name: string;
  caption: string;
  category: Exclude<JewelryCategory, '全部作品'>;
  grade: string;
  origin: string;
  dimensions: string;
  weight: string;
  metal: string;
  priceHKD: number | null;
  availability: '現貨可賞' | '孤品典藏' | '匠心紀實';
  image: string;
  aspectClass: string;
  story: string;
  isFromCloud?: boolean;
  authorUid?: string;
  gemSpecs: {
    refractiveIndex: string;
    density: string;
    spectrum: string;
    treatment: string;
    transparency: string;
  };
}

export interface CollectorComment {
  id: string;
  name: string;
  role: string;
  city: string;
  pieceName: string;
  category: '手鐲藏家' | '吊墜藏家' | '戒指耳飾' | '私人訂製';
  rating: number;
  date: string;
  headline: string;
  content: string;
  verified: boolean;
  authorUid?: string;
  isFromCloud?: boolean;
}

export interface InquiryRecord {
  referenceId: string;
  inquiryType: string;
  salon: string;
  preferredDate: string;
  name: string;
  contactInfo: string;
  email: string;
  interestedPiece: string;
  message: string;
  submittedAt: string;
}
