import {
  CharacterId,
  CharacterProfile,
  GalleryCategory,
  GalleryItem,
  GuestbookEntry,
} from '../data/archiveData';

export type GalleryFilter = 'all' | GalleryCategory;

export const WISHLIST_STORAGE_KEY = 'chiikawa_archive_wishlist_v1';
export const GUESTBOOK_STORAGE_KEY = 'chiikawa_archive_guestbook_v1';
export const CUSTOM_CHAR_IMAGES_STORAGE_KEY = 'chiikawa_archive_char_images_v1';
export const CUSTOM_GALLERY_STORAGE_KEY = 'chiikawa_archive_custom_gallery_v1';

export function filterGalleryItems(
  items: GalleryItem[],
  filter: GalleryFilter,
  onlyWishlisted = false,
  wishlistIds: string[] = []
): GalleryItem[] {
  const wishlistSet = new Set(wishlistIds);
  return items.filter((item) => {
    const matchesCategory = filter === 'all' || item.category === filter;
    const matchesWishlist = !onlyWishlisted || wishlistSet.has(item.id);
    return matchesCategory && matchesWishlist;
  });
}

export function toggleWishlistId(wishlistIds: string[], itemId: string): string[] {
  if (wishlistIds.includes(itemId)) {
    return wishlistIds.filter((id) => id !== itemId);
  }
  return [...wishlistIds, itemId];
}

export interface GuestbookValidationResult {
  valid: boolean;
  errors: {
    nickname?: string;
    message?: string;
  };
}

export function validateGuestbookInput(nickname: string, message: string): GuestbookValidationResult {
  const trimmedNickname = nickname.trim();
  const trimmedMessage = message.trim();
  const errors: { nickname?: string; message?: string } = {};

  if (!trimmedNickname) {
    errors.nickname = '닉네임을 입력해 주세요.';
  } else if (trimmedNickname.length > 20) {
    errors.nickname = '닉네임은 20자 이내로 작성해 주세요.';
  }

  if (!trimmedMessage) {
    errors.message = '응원 메시지를 입력해 주세요.';
  } else if (trimmedMessage.length > 200) {
    errors.message = '응원 메시지는 200자 이내로 작성해 주세요.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatTimestamp(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function createGuestbookEntry(
  nickname: string,
  favoriteCharacterId: CharacterId,
  message: string,
  now: Date = new Date()
): GuestbookEntry {
  return {
    id: `guest-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    nickname: nickname.trim(),
    favoriteCharacterId,
    message: message.trim(),
    createdAt: formatTimestamp(now),
  };
}

export function nextQuoteIndex(currentIndex: number | null, totalQuotes: number): number {
  if (totalQuotes <= 0) {
    return 0;
  }
  if (currentIndex === null) {
    return 0;
  }
  return (currentIndex + 1) % totalQuotes;
}

export function safeLoadArray<T>(raw: string | null, fallback: T[]): T[] {
  if (!raw) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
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

export interface CustomGalleryValidationResult {
  valid: boolean;
  errors: {
    title?: string;
    image?: string;
  };
}

export function validateCustomGalleryInput(
  title: string,
  imageDataUrl: string | null
): CustomGalleryValidationResult {
  const errors: { title?: string; image?: string } = {};
  if (!title.trim()) {
    errors.title = '제목을 입력해 주세요.';
  } else if (title.trim().length > 40) {
    errors.title = '제목은 40자 이내로 작성해 주세요.';
  }
  if (!imageDataUrl) {
    errors.image = '이미지 파일을 선택해 주세요.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createCustomGalleryItem(
  title: string,
  category: GalleryCategory,
  subtitle: string,
  imageDataUrl: string,
  now: Date = new Date()
): GalleryItem {
  const cleanTitle = title.trim();
  const cleanSubtitle = subtitle.trim() || '직접 추가한 아카이브 이미지';
  return {
    id: `custom-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    category,
    categoryLabel: category === 'scene' ? '내 명장면' : '내 굿즈',
    title: cleanTitle,
    subtitle: cleanSubtitle,
    description: cleanSubtitle,
    imageUrl: imageDataUrl,
    meta: '사용자 추가 이미지',
    toneBg: category === 'scene' ? '#FFF4F7' : '#F2F9FF',
  };
}
