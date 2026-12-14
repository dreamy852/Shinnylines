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
import { IG_HANDLE, IG_URL, INITIAL_COMMENTS, JADE_CATALOG } from './data/jadeCatalog';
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
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111211]">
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

      {/* Architectural Footer */}
      <footer className="border-t border-[#E2E4E0] bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-serif text-xl font-semibold tracking-wide text-[#111211]">
              shinnylines
            </div>
            <p className="text-xs text-[#5A605D]">
              天然緬甸帕敢老坑 A 貨翡翠 · 購買及諮詢請聯絡 IG{' '}
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F4C3A] font-medium hover:underline"
              >
                {IG_HANDLE}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#5A605D]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              典藏畫廊
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('rationale');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              品牌理念
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('comments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              藏家心語
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('craft');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              鑑玉工藝
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              聯絡我們
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#111211] font-medium hover:text-[#0F4C3A] transition-colors cursor-pointer"
            >
              {isAdmin ? 'Admin Studio' : 'Admin Login'}
            </button>
          </div>

          <div className="text-xs text-[#5A605D] tabular-nums">
            © {new Date().getFullYear()} shinnylines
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
