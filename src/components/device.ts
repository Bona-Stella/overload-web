// Touch-first tablets (including iPadOS with a desktop UA) should keep direct access.
export function device() {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iphone';
  if (/Mobile|Tablet/i.test(ua) || !matchMedia('(hover: hover) and (pointer: fine)').matches) return null;
  return 'pc';
}
