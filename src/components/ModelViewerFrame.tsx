import { useEffect, useRef, useState } from 'react';
import {
  Boxes,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Move3d,
  RotateCw,
  ZoomIn,
} from 'lucide-react';

export interface ModelTab {
  id: string;
  label: string;
  sublabel?: string;
  src: string;
  supportsExplosion: boolean;
  supportsZoom: boolean;
}

interface ModelViewerFrameProps {
  models: ModelTab[];
  heightClass?: string;
}

declare global {
  interface Window {
    MechanicalViewer?: {
      setExplosion: (value: number) => void;
    };
  }
}

export function ModelViewerFrame({
  models,
  heightClass = 'h-[420px] sm:h-[520px]',
}: ModelViewerFrameProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [shouldMount, setShouldMount] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const current = models[activeIndex];
  const isLauncher = current.id === 'r1-robot';

  // Listen to progress / ready / error messages from the 3D iframe
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) return;
      const data = e.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'mechanical-progress' && typeof data.pct === 'number') {
        setLoadPct(data.pct);
      } else if (data.type === 'mechanical-ready') {
        setLoadPct(100);
        setLoadError(null);
        setViewerReady(true);
      } else if (data.type === 'mechanical-error') {
        setLoadError(data.message || '加载失败');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Lock body scroll when CSS fullscreen fallback is active (e.g., iOS Safari / WeChat)
  useEffect(() => {
    if (!pseudoFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [pseudoFullscreen]);

  // The R1 viewer can switch modes via its own dock, double-click or double-tap.
  useEffect(() => {
    if (!viewerReady || !isLauncher) return;
    const detail = iframeRef.current?.contentDocument?.getElementById('detail');
    if (!detail) return;
    const sync = () => setExploded(detail.getAttribute('aria-pressed') === 'true');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(detail, { attributes: true, attributeFilter: ['aria-pressed'] });
    return () => observer.disconnect();
  }, [viewerReady, isLauncher]);

  // Mount promptly as soon as section approaches viewport
  useEffect(() => {
    let settled = false;
    let inView = false;

    const tryMount = () => {
      if (settled && inView) {
        setShouldMount(true);
      }
    };

    const timer = setTimeout(() => {
      settled = true;
      tryMount();
    }, 120);

    const el = containerRef.current;
    if (!el) return () => clearTimeout(timer);

    if (typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          inView = true;
          tryMount();
          observer.disconnect();
        }
      },
      { rootMargin: '600px' }
    );
    observer.observe(el);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const handleSelectModel = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setExploded(false);
    setViewerReady(false);
    setLoadPct(0);
    setLoadError(null);
    setShouldMount(true);
  };

  const handleRetry = () => {
    setViewerReady(false);
    setLoadPct(0);
    setLoadError(null);
    setShouldMount(true);
    setReloadNonce((n) => n + 1);
  };

  const handleIframeLoad = () => {
    try {
      const win = iframeRef.current?.contentWindow as Window | null;
      if (win?.MechanicalViewer) {
        setLoadPct(100);
        setViewerReady(true);
      }
    } catch {
      // Same-origin postMessage handles normal flow
    }
  };

  const toggleExplosion = () => {
    const next = !exploded;
    setExploded(next);
    try {
      const win = iframeRef.current?.contentWindow as Window | null;
      win?.MechanicalViewer?.setExplosion(next ? 1 : 0);
    } catch {
      // User can also double-click inside the canvas
    }
  };

  const toggleFullscreen = () => {
    if (pseudoFullscreen) {
      setPseudoFullscreen(false);
      return;
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    const el = containerRef.current;
    if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => setPseudoFullscreen(true));
    } else {
      setPseudoFullscreen(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={
        pseudoFullscreen
          ? 'fixed inset-0 z-[95] flex flex-col bg-white'
          : 'overflow-hidden rounded-3xl border border-black/[0.09] bg-white shadow-[0_14px_40px_-16px_rgba(15,23,42,0.14)]'
      }
    >
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-black/[0.07] bg-[#F5F6F9] px-4 py-3 sm:gap-3 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
          {models.length > 1 ? (
            <div className="segmented-dock inline-flex flex-wrap items-center gap-1 rounded-xl p-1">
              {models.map((m, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectModel(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:gap-2 sm:px-4 sm:py-2 sm:text-sm cursor-pointer ${
                      active
                        ? 'bg-[#161920] text-white shadow-sm'
                        : 'text-[#5C6370] hover:bg-white/80 hover:text-[#14171F]'
                    }`}
                  >
                    <Move3d className={`h-4 w-4 shrink-0 ${active ? 'text-[#4DA3FF]' : ''}`} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066CC]/10 text-[#0066CC]">
                <Move3d className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-[#14171F]">{current.label}</div>
                {current.sublabel && (
                  <div className="truncate text-[11px] text-[#5C6370]">{current.sublabel}</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {current.supportsExplosion && (
            <button
              type="button"
              disabled={!viewerReady}
              onClick={toggleExplosion}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition sm:gap-2 sm:px-5 sm:py-2 sm:text-sm cursor-pointer disabled:opacity-50 ${
                exploded
                  ? 'bg-[#161920] text-white hover:bg-[#242936]'
                  : 'bg-[#0066CC] text-white shadow-sm hover:bg-[#0071E3]'
              }`}
            >
              {exploded ? (
                <>
                  <Boxes className="h-4 w-4" />
                  <span>{isLauncher ? '返回整车' : '装配复原'}</span>
                </>
              ) : (
                <>
                  <Layers className="h-4 w-4" />
                  <span>{isLauncher ? '发射端爆炸图' : '爆炸视图'}</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-white px-3.5 py-1.5 text-xs font-bold text-[#14171F] transition hover:border-[#0066CC] hover:text-[#0066CC] sm:px-4 sm:py-2 sm:text-sm cursor-pointer"
          >
            {pseudoFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" />
                <span>退出</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" />
                <span>全屏</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Seamless Light-Silver CAD Canvas */}
      <div
        className={`relative w-full bg-[#F3F5F7] ${
          pseudoFullscreen ? 'min-h-0 flex-1' : heightClass
        }`}
      >
        {(!shouldMount || !viewerReady) && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#F3F5F7] px-6 text-center text-[#5C6370]">
            {loadError ? (
              <>
                <span className="text-xs font-medium text-[#3A404C]">
                  三维模型加载受阻（{loadError}）
                </span>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0066CC] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0071E3] cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>点击重新加载</span>
                </button>
              </>
            ) : (
              <>
                <Loader2 className="h-6 w-6 animate-spin text-[#0066CC]" />
                <span className="text-xs font-medium">
                  {loadPct > 0
                    ? `正在加载三维交互模型 ${loadPct}%...`
                    : '正在加载三维交互模型...'}
                </span>
                {loadPct > 0 && (
                  <div className="h-1.5 w-40 overflow-hidden rounded-full bg-black/[0.08]">
                    <div
                      className="h-full rounded-full bg-[#0066CC] transition-all duration-200"
                      style={{ width: `${Math.max(6, loadPct)}%` }}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {shouldMount && (
          <iframe
            key={`${current.id}-${reloadNonce}`}
            ref={iframeRef}
            src={`${current.src}?embed=1${
              typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('cdn')
                ? `&cdn=${encodeURIComponent(new URLSearchParams(window.location.search).get('cdn')!)}`
                : ''
            }${reloadNonce ? `&r=${reloadNonce}` : ''}`}
            title={current.label}
            onLoad={handleIframeLoad}
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
          />
        )}
      </div>

      {/* Interaction Guide */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] bg-white px-4 py-2.5 text-xs text-[#5C6370] sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#14171F]">
            <Move3d className="h-4 w-4 text-[#0066CC]" />
            单指/拖动旋转
          </span>
          {current.supportsZoom ? (
            <span className="inline-flex items-center gap-1.5 font-bold text-[#14171F]">
              <ZoomIn className="h-4 w-4 text-[#0066CC]" />
              {isLauncher ? '双指或滚轮缩放' : '滚轮/按钮缩放'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#5C6370]">
              <ZoomIn className="h-4 w-4" />
              整车全景定焦旋转
            </span>
          )}
          {current.supportsExplosion && (
            <span className="inline-flex items-center gap-1.5 font-bold text-[#0066CC]">
              <MousePointerClick className="h-4 w-4" />
              {isLauncher ? '双击切换整车与双电机爆炸图' : '双击拆解或复原'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
