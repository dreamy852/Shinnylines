import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { INITIAL_ADMIN_EMAIL } from '../data/jadeCatalog';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import { CollectorComment, JadePiece } from '../types';

export function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned || `sl-${Date.now()}`;
}

export async function checkIsAdminUser(
  uid: string | undefined,
  email: string | null | undefined,
  emailVerified: boolean | undefined
): Promise<boolean> {
  if (!uid || !emailVerified) return false;
  if (email?.toLowerCase() === INITIAL_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchCloudGalleryItems(): Promise<JadePiece[]> {
  const path = 'gallery_items';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id ?? docSnap.id),
        certCode: String(data.certCode ?? ''),
        name: String(data.name ?? ''),
        caption: String(data.caption ?? ''),
        category: data.category ?? '典藏套組',
        grade: String(data.grade ?? ''),
        origin: String(data.origin ?? ''),
        dimensions: String(data.dimensions ?? ''),
        weight: String(data.weight ?? ''),
        metal: String(data.metal ?? ''),
        priceHKD: typeof data.priceHKD === 'number' ? data.priceHKD : null,
        availability: data.availability ?? '現貨可賞',
        image: String(data.imageUrl ?? ''),
        aspectClass: 'aspect-[4/3]',
        story: String(data.story ?? ''),
        authorUid: String(data.authorUid ?? ''),
        isFromCloud: true,
        gemSpecs: {
          refractiveIndex: '1.66（點測）',
          density: '3.33 g/cm³',
          spectrum: '437nm 特徵吸收線',
          treatment: '天然翡翠（A 貨），未經酸洗及注膠充填',
          transparency: String(data.grade ?? '高冰透明'),
        },
      } satisfies JadePiece;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface CreateGalleryInput {
  id?: string;
  certCode: string;
  name: string;
  caption: string;
  category: JadePiece['category'];
  grade: string;
  origin: string;
  dimensions: string;
  weight: string;
  metal: string;
  priceHKD: number | null;
  availability: JadePiece['availability'];
  imageUrl: string;
  story: string;
}

export async function createCloudGalleryItem(input: CreateGalleryInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('請先登入管理員帳號');
  const id = sanitizeId(input.id || `sl-${Date.now()}`);
  const path = `gallery_items/${id}`;

  const payload = {
    id,
    certCode: input.certCode.trim().slice(0, 40),
    name: input.name.trim().slice(0, 120),
    caption: input.caption.trim().slice(0, 300),
    category: input.category,
    grade: input.grade.trim().slice(0, 120),
    origin: input.origin.trim().slice(0, 120),
    dimensions: input.dimensions.trim().slice(0, 160),
    weight: input.weight.trim().slice(0, 80),
    metal: input.metal.trim().slice(0, 160),
    priceHKD: input.priceHKD,
    availability: input.availability,
    imageUrl: input.imageUrl.trim().slice(0, 500),
    story: input.story.trim().slice(0, 1200),
    authorUid: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'gallery_items', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCloudGalleryItem(
  id: string,
  updates: Partial<Omit<CreateGalleryInput, 'id'>>
): Promise<void> {
  const safeId = sanitizeId(id);
  const path = `gallery_items/${safeId}`;
  const cleaned: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.certCode !== undefined) cleaned.certCode = updates.certCode.trim().slice(0, 40);
  if (updates.name !== undefined) cleaned.name = updates.name.trim().slice(0, 120);
  if (updates.caption !== undefined) cleaned.caption = updates.caption.trim().slice(0, 300);
  if (updates.category !== undefined) cleaned.category = updates.category;
  if (updates.grade !== undefined) cleaned.grade = updates.grade.trim().slice(0, 120);
  if (updates.origin !== undefined) cleaned.origin = updates.origin.trim().slice(0, 120);
  if (updates.dimensions !== undefined) cleaned.dimensions = updates.dimensions.trim().slice(0, 160);
  if (updates.weight !== undefined) cleaned.weight = updates.weight.trim().slice(0, 80);
  if (updates.metal !== undefined) cleaned.metal = updates.metal.trim().slice(0, 160);
  if (updates.priceHKD !== undefined) cleaned.priceHKD = updates.priceHKD;
  if (updates.availability !== undefined) cleaned.availability = updates.availability;
  if (updates.imageUrl !== undefined) cleaned.imageUrl = updates.imageUrl.trim().slice(0, 500);
  if (updates.story !== undefined) cleaned.story = updates.story.trim().slice(0, 1200);

  try {
    await updateDoc(doc(db, 'gallery_items', safeId), cleaned);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCloudGalleryItem(id: string): Promise<void> {
  const safeId = sanitizeId(id);
  const path = `gallery_items/${safeId}`;
  try {
    await deleteDoc(doc(db, 'gallery_items', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCloudComments(): Promise<CollectorComment[]> {
  const path = 'collector_comments';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id ?? docSnap.id),
        name: String(data.name ?? ''),
        role: String(data.role ?? ''),
        city: String(data.city ?? ''),
        pieceName: String(data.pieceName ?? ''),
        category: data.category ?? '手鐲藏家',
        rating: typeof data.rating === 'number' ? data.rating : 5,
        date: String(data.dateLabel ?? ''),
        headline: String(data.headline ?? ''),
        content: String(data.content ?? ''),
        verified: Boolean(data.verified),
        authorUid: String(data.authorUid ?? ''),
        isFromCloud: true,
      } satisfies CollectorComment;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createCloudComment(
  input: Omit<CollectorComment, 'id' | 'verified' | 'authorUid' | 'isFromCloud'> & {
    verified?: boolean;
  }
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('請先登入帳號後發佈評價');
  const id = sanitizeId(`rev-${Date.now()}`);
  const path = `collector_comments/${id}`;

  const payload = {
    id,
    name: input.name.trim().slice(0, 60),
    role: input.role.trim().slice(0, 80) || '典藏貴賓',
    city: input.city.trim().slice(0, 60) || '台北',
    pieceName: input.pieceName.trim().slice(0, 120),
    category: input.category,
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    dateLabel: input.date.trim().slice(0, 40),
    headline: input.headline.trim().slice(0, 140),
    content: input.content.trim().slice(0, 1000),
    authorUid: user.uid,
    verified: Boolean(input.verified),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'collector_comments', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCloudComment(id: string): Promise<void> {
  const safeId = sanitizeId(id);
  const path = `collector_comments/${safeId}`;
  try {
    await deleteDoc(doc(db, 'collector_comments', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function uploadImageFileToServer(file: File): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('請先登入管理員帳號再上傳圖片');
  const idToken = await user.getIdToken();

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('讀取圖片失敗'));
    };
    reader.onerror = () => reject(new Error('讀取圖片失敗'));
    reader.readAsDataURL(file);
  });

  const response = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ dataUrl }),
  });

  const result = (await response.json()) as { imageUrl?: string; error?: string };
  if (!response.ok || !result.imageUrl) {
    throw new Error(result.error || '圖片上傳失敗');
  }
  return result.imageUrl;
}
