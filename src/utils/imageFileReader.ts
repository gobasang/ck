const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_DIMENSION = 720;

export async function readImageAsDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('이미지 파일(PNG, JPG, GIF, WEBP)만 업로드할 수 있어요.');
  }

  if (file.size > MAX_FILE_BYTES) {
    throw new Error('2MB 이하의 이미지 파일을 선택해 주세요.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('이미지를 읽을 수 없어요.'));
      }
    };
    reader.onerror = () => reject(new Error('이미지를 읽는 중 오류가 발생했어요.'));
    reader.readAsDataURL(file);
  });

  // Preserve animated GIFs directly
  if (file.type === 'image/gif') {
    return rawDataUrl;
  }

  // Downscale large static photos/screenshots to stay comfortably within localStorage quota
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const largest = Math.max(img.width, img.height);
      if (largest <= MAX_DIMENSION) {
        resolve(rawDataUrl);
        return;
      }
      const scale = MAX_DIMENSION / largest;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.86));
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}
