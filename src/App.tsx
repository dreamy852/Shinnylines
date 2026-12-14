/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { AdminView } from './components/AdminView';
import { CommentsView } from './components/CommentsView';
import { ContactView } from './components/ContactView';
import { CraftsmanshipView } from './components/CraftsmanshipView';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { InstagramRedirectModal } from './components/InstagramRedirectModal';
import { PieceModal } from './components/PieceModal';
import { RationaleView } from './components/RationaleView';
import {
  BRAND_NAME,
  IG_HANDLE,
  IG_URL,
  INITIAL_COMMENTS,
  JADE_CATALOG,
  LOGO_URL,
} from './data/jadeCatalog';
import { auth } from './firebase';
import {
  checkIsAdminUser,
  fetchCloudComments,
  fetchCloudGalleryItems,
} from './services/firestoreService';
import { CollectorComment, InquiryRecord, JadePiece, TabId } from './types';

const STORAGE_INQUIRIES_KEY = 'shinnylines_inquiries_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [inspectedPiece, setInspectedPiece] = useState<JadePiece | null>(null);
  const [igRedirectPiece, setIgRedirectPiece] = useState<JadePiece | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [cloudItems, setCloudItems] = useState<JadePiece[]>([]);
  const [cloudComments, setCloudComments] = useState<CollectorComment[]>([]);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_INQUIRIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage errors
    }
  }, [inquiries]);

  const loadCloudData = useCallback(async () => {
    try {
      const [items, revs] = await Promise.all([
        fetchCloudGalleryItems(),
        fetchCloudComments(),
      ]);
      setCloudItems(items);
      setCloudComments(revs);
    } catch {
      // Fallback gracefully to bundled showcase if offline
    }
  }, []);

  useEffect(() => {
    void loadCloudData();
  }, [loadCloudData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const adminStatus = await checkIsAdminUser(
            currentUser.uid,
            currentUser.email,
            currentUser.emailVerified
          );
          setIsAdmin(adminStatus);
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Merge cloud-uploaded items first, followed by built-in exhibition items not overridden in cloud
  const mergedCatalog = useMemo(() => {
    const cloudIds = new Set(cloudItems.map((i) => i.id));
    const remainingBuiltIn = JADE_CATALOG.filter((item) => !cloudIds.has(item.id));
    return [...cloudItems, ...remainingBuiltIn];
  }, [cloudItems]);

  const mergedComments = useMemo(() => {
    const cloudIds = new Set(cloudComments.map((c) => c.id));
    const remainingInitial = INITIAL_COMMENTS.filter((c) => !cloudIds.has(c.id));
    return [...cloudComments, ...remainingInitial];
  }, [cloudComments]);

  const handleInquireIG = (piece: JadePiece) => {
    setInspectedPiece(null);
    setIgRedirectPiece(piece);
  };

  const handleSubmitInquiry = (record: InquiryRecord) => {
    setInquiries((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-pearl-aura text-[#2F2D2A]">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            catalog={mergedCatalog}
            isAdmin={isAdmin}
            onSelectTab={setActiveTab}
            onInspectPiece={setInspectedPiece}
            onInquireIG={handleInquireIG}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryView
            catalog={mergedCatalog}
            isAdmin={isAdmin}
            onInspectPiece={setInspectedPiece}
            onInquireIG={handleInquireIG}
            onOpenAdmin={() => {
              setActiveTab('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'rationale' && <RationaleView onSelectTab={setActiveTab} />}

        {activeTab === 'comments' && (
          <CommentsView
            catalog={mergedCatalog}
            comments={mergedComments}
            user={user}
            isAdmin={isAdmin}
            onRefreshComments={loadCloudData}
          />
        )}

        {activeTab === 'craft' && (
          <CraftsmanshipView
            catalog={mergedCatalog}
            onInspectPiece={setInspectedPiece}
          />
        )}

        {activeTab === 'contact' && (
          <ContactView
            catalog={mergedCatalog}
            inquiries={inquiries}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}

        {activeTab === 'admin' && (
          <AdminView
            user={user}
            authReady={authReady}
            isAdmin={isAdmin}
            cloudItems={cloudItems}
            cloudComments={cloudComments}
            onRefreshCloud={loadCloudData}
          />
        )}
      </main>

      {/* Luminous Pearl Iridescent Footer */}
      <footer className="border-t border-[#E6D4E5] bg-white/80 backdrop-blur-md">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]" />
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <span className="p-[1.5px] rounded-full bg-gradient-to-tr from-[#F29AC7] via-[#D8B8F2] to-[#56CBD1]">
              <img
                src={LOGO_URL}
                alt={BRAND_NAME}
                className="w-10 h-10 object-contain bg-[#FDF8FB] p-0.5 rounded-full"
              />
            </span>
            <div className="space-y-0.5">
              <div className="font-brand text-xl tracking-wide text-[#2F2D2A]">
                {BRAND_NAME}
              </div>
              <p className="text-xs font-light text-[#6E6670]">
                天然 A 貨翡翠輕珠寶 · 喜歡哪一件都歡迎私訊 IG{' '}
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#187B7F] font-medium hover:underline"
                >
                  {IG_HANDLE}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6E6670]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-1 rounded-lg hover:text-[#187B7F] hover:bg-[#E8F7F8] transition-colors cursor-pointer"
            >
              珠寶畫廊
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('rationale');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-1 rounded-lg hover:text-[#B55477] hover:bg-[#FCEEF6] transition-colors cursor-pointer"
            >
              品牌物語
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('comments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-1 rounded-lg hover:text-[#187B7F] hover:bg-[#E8F7F8] transition-colors cursor-pointer"
            >
              心動筆記
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('craft');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-1 rounded-lg hover:text-[#B55477] hover:bg-[#FCEEF6] transition-colors cursor-pointer"
            >
              尺寸與保養
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-2 py-1 rounded-lg hover:text-[#187B7F] hover:bg-[#E8F7F8] transition-colors cursor-pointer"
            >
              聯絡我們
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3 py-1.5 rounded-xl bg-[#FCEEF6] text-[#9E4566] font-medium hover:bg-[#F7DCEB] transition-colors cursor-pointer"
            >
              {isAdmin ? 'Admin Studio' : 'Admin Login'}
            </button>
          </div>

          <div className="text-xs text-[#6E6670] tabular-nums">
            © {new Date().getFullYear()} {BRAND_NAME}
          </div>
        </div>
      </footer>

      <PieceModal
        piece={inspectedPiece}
        onClose={() => setInspectedPiece(null)}
        onInquireIG={handleInquireIG}
      />

      <InstagramRedirectModal
        piece={igRedirectPiece}
        onClose={() => setIgRedirectPiece(null)}
      />
    </div>
  );
}
