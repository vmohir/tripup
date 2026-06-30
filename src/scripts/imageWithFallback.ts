import { ImageOff } from 'lucide';

type IconNode = [string, Record<string, string>][];

const PLACEHOLDER_ICON = (() => {
  const icon = ImageOff as unknown as IconNode;
  const inner = icon
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
})();

function showPlaceholder(img: HTMLImageElement): void {
  img.style.display = 'none';
  img.parentElement?.querySelector('.img-error-ph')?.remove();
  const ph = document.createElement('div');
  ph.className = 'img-error-ph';
  ph.innerHTML = `${PLACEHOLDER_ICON}<span>تصویر در دسترس نیست</span>`;
  img.parentElement?.appendChild(ph);
}

/**
 * Cycles through urls[] on load error, then shows a placeholder when exhausted.
 * img.src must already be set to urls[0] before calling.
 * Safe to call again on the same element — clears previous state.
 */
export function withImageFallback(img: HTMLImageElement, urls: string[]): void {
  if (!urls.length) return;

  // Clear state from a previous call on the same element
  img.style.display = '';
  img.parentElement?.querySelector('.img-error-ph')?.remove();

  let idx = 0;

  function tryNext() {
    idx++;
    if (idx < urls.length) {
      img.src = urls[idx];
    } else {
      img.onerror = null;
      showPlaceholder(img);
    }
  }

  img.onerror = tryNext;

  // Handle images that already errored before the listener was attached (innerHTML path)
  if (img.complete && img.naturalWidth === 0 && img.src) tryNext();
}
