import { useEffect, useMemo, useState } from 'react';
import { CHARACTERS, CharacterId, SITE_BACKGROUND_URL } from './data/archiveData';
import {
  CUSTOM_CHAR_IMAGES_STORAGE_KEY,
  mergeCharacterImages,
  safeLoadRecord,
} from './utils/archiveLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CharactersSection } from './components/CharactersSection';
import { CharacterModal } from './components/CharacterModal';
import { WorldviewSection } from './components/WorldviewSection';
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

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F8EA] text-[#4A3F35]">
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <img
          src={SITE_BACKGROUND_URL}
          alt=""
          className="w-full h-full object-cover object-center opacity-55 blur-[1px] scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/45 via-[#FFFDF7]/40 to-[#FFEBF0]/45" />
      </div>

      <Header />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <CharactersSection
          characters={characters}
          onSelectCharacter={(char) => setSelectedCharacterId(char.id)}
        />
        <WorldviewSection />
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
