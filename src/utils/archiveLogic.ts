import { CharacterProfile } from '../data/archiveData';

export const CUSTOM_CHAR_IMAGES_STORAGE_KEY = 'chiikawa_archive_char_images_v1';

export function nextQuoteIndex(currentIndex: number | null, totalQuotes: number): number {
  if (totalQuotes <= 0) {
    return 0;
  }
  if (currentIndex === null) {
    return 0;
  }
  return (currentIndex + 1) % totalQuotes;
}

export function safeLoadRecord<T>(
  raw: string | null,
  fallback: Record<string, T>
): Record<string, T> {
  if (!raw) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, T>;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function mergeCharacterImages(
  characters: CharacterProfile[],
  customImages: Record<string, string>
): CharacterProfile[] {
  return characters.map((char) =>
    customImages[char.id] ? { ...char, imageUrl: customImages[char.id] } : char
  );
}
