import { useEffect, useMemo, useState } from 'react';
import {
  CHARACTERS,
  CharacterId,
  GalleryItem,
  GuestbookEntry,
  INITIAL_GUESTBOOK_ENTRIES,
} from './data/archiveData';
import {
  createGuestbookEntry,
  CUSTOM_CHAR_IMAGES_STORAGE_KEY,
  CUSTOM_GALLERY_STORAGE_KEY,
  GUESTBOOK_STORAGE_KEY,
  mergeCharacterImages,
  safeLoadArray,
  safeLoadRecord,
  toggleWishlistId,
  WISHLIST_STORAGE_KEY,
} from './utils/archiveLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CharactersSection } from './components/CharactersSection';
import { CharacterModal } from './components/CharacterModal';
import { WorldviewSection } from './components/WorldviewSection';
import { GallerySection } from './components/GallerySection';
import { GuestbookSection } from './components/GuestbookSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCharacterId, setSelectedCharacterId] = useState<CharacterId | null>(null);

  const [customCharImages, setCustomCharImages] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return {};
    return safeLoadRecord<string>(
      window.localStorage.getItem(CUSTOM_CHAR_IMAGES_STORAGE_KEY),
      {}
    );
  });

  const [customGalleryItems, setCustomGalleryItems] = useState<GalleryItem[]>(() => {
    if (typeof window === 'undefined') return [];
    return safeLoadArray<GalleryItem>(
      window.localStorage.getItem(CUSTOM_GALLERY_STORAGE_KEY),
      []
    );
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return safeLoadArray<string>(window.localStorage.getItem(WISHLIST_STORAGE_KEY), []);
  });

  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>(() => {
    if (typeof window === 'undefined') return INITIAL_GUESTBOOK_ENTRIES;
    return safeLoadArray<GuestbookEntry>(
      window.localStorage.getItem(GUESTBOOK_STORAGE_KEY),
      INITIAL_GUESTBOOK_ENTRIES
    );
  });

  const characters = useMemo(
    () => mergeCharacterImages(CHARACTERS, customCharImages),
    [customCharImages]
  );

  const selectedCharacter = useMemo(
    () => characters.find((c) => c.id === selectedCharacterId) ?? null,
    [characters, selectedCharacterId]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_CHAR_IMAGES_STORAGE_KEY, JSON.stringify(customCharImages));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customCharImages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_GALLERY_STORAGE_KEY, JSON.stringify(customGalleryItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customGalleryItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(guestbookEntries));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [guestbookEntries]);

  const handleUploadCharacterImage = (characterId: CharacterId, dataUrl: string) => {
    setCustomCharImages((prev) => ({ ...prev, [characterId]: dataUrl }));
  };

  const handleResetCharacterImage = (characterId: CharacterId) => {
    setCustomCharImages((prev) => {
      const next = { ...prev };
      delete next[characterId];
      return next;
    });
  };

  const handleAddCustomGalleryItem = (item: GalleryItem) => {
    setCustomGalleryItems((prev) => [item, ...prev]);
  };

  const handleDeleteCustomGalleryItem = (itemId: string) => {
    setCustomGalleryItems((prev) => prev.filter((item) => item.id !== itemId));
    setWishlistIds((prev) => prev.filter((id) => id !== itemId));
  };

  const handleToggleWishlist = (itemId: string) => {
    setWishlistIds((prev) => toggleWishlistId(prev, itemId));
  };

  const handleAddGuestbookEntry = (
    nickname: string,
    favoriteCharacterId: CharacterId,
    message: string
  ) => {
    const newEntry = createGuestbookEntry(nickname, favoriteCharacterId, message);
    setGuestbookEntries((prev) => [newEntry, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#4A3F35]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <CharactersSection
          characters={characters}
          onSelectCharacter={(char) => setSelectedCharacterId(char.id)}
        />
        <WorldviewSection />
        <GallerySection
          customItems={customGalleryItems}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddCustomItem={handleAddCustomGalleryItem}
          onDeleteCustomItem={handleDeleteCustomGalleryItem}
        />
        <GuestbookSection
          characters={characters}
          entries={guestbookEntries}
          onAddEntry={handleAddGuestbookEntry}
        />
      </main>

      <Footer />

      <CharacterModal
        character={selectedCharacter}
        hasCustomImage={Boolean(selectedCharacterId && customCharImages[selectedCharacterId])}
        onUploadCharacterImage={handleUploadCharacterImage}
        onResetCharacterImage={handleResetCharacterImage}
        onClose={() => setSelectedCharacterId(null)}
      />
    </div>
  );
}
