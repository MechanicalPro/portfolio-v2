/**
 * Hybrid EdgeOne CDN Accelerator (for github.io entry)
 * - Keeps top-level URL on `https://mechanicalpro.github.io/` (zero WeChat ICP block).
 * - Routes heavy subresources (JS/CSS bundles, images, WebP animations, Three.js,
 *   and 3D .dat assemblies) through `https://zex666.cloud` (Tencent Cloud EdgeOne
 *   custom domain; note `*.edgeone.dev` default domains return 401 in Mainland China
 *   so we strictly use `https://zex666.cloud` + instant fallback to `./assets/...`).
 */

export const CDN_ORIGIN = 'https://zex666.cloud';

const MEDIA_PATH_RE = /^(?:\.\/|\/)?(assets\/.+\.(?:webp|png|jpe?g|gif|mp4|webm)(?:\?.*)?)$/i;

let cdnBroken = false;

export function isCdnEnabled(): boolean {
  // Enabled during GitHub Pages SSR prerender (`GITHUB_CDN=1`)
  const g = globalThis as unknown as { process?: { env?: Record<string, string | undefined> } };
  if (g.process?.env?.GITHUB_CDN === '1') {
    return true;
  }
  if (typeof window === 'undefined') return false;
  if ((window as unknown as { __CDN_BROKEN__?: boolean }).__CDN_BROKEN__) return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('cdn') || '';
    if (mode === 'off') return false;
    if (mode === 'edgeone') return true;
  } catch {
    // ignore
  }
  return /\.github\.io$/i.test(window.location.hostname);
}

export function cdnAsset(rawPath: string): string {
  if (cdnBroken || !rawPath || !isCdnEnabled()) return rawPath;
  const m = MEDIA_PATH_RE.exec(rawPath);
  if (!m) return rawPath;
  return `${CDN_ORIGIN}/${m[1]}`;
}

function upgradeImgElement(img: HTMLImageElement) {
  if (cdnBroken || img.dataset.cdnFallbackDone === '1') return;
  const attrSrc = img.getAttribute('src') || '';
  if (!attrSrc) return;
  const m = MEDIA_PATH_RE.exec(attrSrc);
  if (!m) return;
  if (!img.dataset.localSrc) {
    img.dataset.localSrc = `./${m[1]}`;
  }
  const target = `${CDN_ORIGIN}/${m[1]}`;
  if (attrSrc !== target) {
    img.setAttribute('src', target);
  }
}

export function initCdnAccelerator() {
  if (typeof window === 'undefined' || !isCdnEnabled()) return;

  window.addEventListener(
    'error',
    (ev) => {
      const target = ev.target;
      if (!(target instanceof HTMLImageElement)) return;
      const currentSrc = target.getAttribute('src') || '';
      const prefix = `${CDN_ORIGIN}/assets/`;
      if (!currentSrc.startsWith(prefix)) return;

      cdnBroken = true;
      target.dataset.cdnFallbackDone = '1';
      target.setAttribute('src', target.dataset.localSrc || `./assets/${currentSrc.slice(prefix.length)}`);
    },
    true
  );

  const scanRoot = (root: ParentNode) => {
    root.querySelectorAll('img').forEach((img) => upgradeImgElement(img));
  };

  queueMicrotask(() => {
    scanRoot(document);
    const observer = new MutationObserver((mutations) => {
      for (const mut of mutations) {
        if (mut.type === 'attributes' && mut.target instanceof HTMLImageElement) {
          upgradeImgElement(mut.target);
        } else if (mut.type === 'childList') {
          mut.addedNodes.forEach((node) => {
            if (node instanceof HTMLImageElement) upgradeImgElement(node);
            else if (node instanceof HTMLElement) scanRoot(node);
          });
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });
  });
}
