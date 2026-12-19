import { useState } from 'react';
import { Download, Monitor, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface InstallGuideModalProps {
  open: boolean;
  onClose: () => void;
  isIOS: boolean;
  isAndroid: boolean;
}

export function InstallGuideModal({
  open,
  onClose,
  isIOS,
  isAndroid,
}: InstallGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="How to install London GC App"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(3, 19, 37, 0.8)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 bg-[#063059] text-white flex items-center justify-between gap-3"
          style={{ backgroundColor: '#063059' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="London GC"
              className="w-9 h-9 rounded-lg border border-[#E0A938]/50 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-tight truncate">
                Install London GC
              </h3>
              <p className="text-[11px] text-blue-200">Quick access from your home screen</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="w-8 h-8 rounded-md inline-flex items-center justify-center text-blue-100 hover:bg-white/10 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm text-slate-700 leading-relaxed">
          {isIOS ? (
            <div className="space-y-2.5">
              <p className="font-semibold text-[#063059] flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#E0A938]" />
                On iPhone or iPad (Safari)
              </p>
              <ol className="space-y-2 text-slate-800">
                <li>
                  <strong>1.</strong> Tap the{' '}
                  <Share className="inline w-4 h-4 text-[#15499F] mx-0.5 -mt-0.5" />{' '}
                  <strong>Share</strong> button in Safari.
                </li>
                <li>
                  <strong>2.</strong> Scroll down and choose{' '}
                  <strong>Add to Home Screen</strong>.
                </li>
                <li>
                  <strong>3.</strong> Tap <strong>Add</strong> in the top-right corner.
                </li>
              </ol>
            </div>
          ) : isAndroid ? (
            <div className="space-y-2.5">
              <p className="font-semibold text-[#063059] flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#E0A938]" />
                On Android (Chrome / Edge)
              </p>
              <ol className="space-y-2 text-slate-800">
                <li>
                  <strong>1.</strong> Tap the browser menu{' '}
                  <MoreVertical className="inline w-4 h-4 text-[#15499F] -mt-0.5" /> in the
                  top-right corner.
                </li>
                <li>
                  <strong>2.</strong> Select <strong>Install app</strong> or{' '}
                  <strong>Add to Home screen</strong>.
                </li>
                <li>
                  <strong>3.</strong> Confirm by tapping <strong>Install</strong>.
                </li>
              </ol>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="font-semibold text-[#063059] flex items-center gap-2">
                <Monitor className="w-4 h-4 text-[#E0A938]" />
                On Desktop (Chrome / Edge)
              </p>
              <ol className="space-y-2 text-slate-800">
                <li>
                  <strong>1.</strong> Open this website in its own browser tab if viewing
                  inside a preview frame.
                </li>
                <li>
                  <strong>2.</strong> Click the{' '}
                  <Download className="inline w-4 h-4 text-[#15499F] mx-0.5 -mt-0.5" />{' '}
                  <strong>Install</strong> icon on the right side of the address bar (or
                  menu → <strong>Save and share</strong> → <strong>Install page as app</strong>).
                </li>
              </ol>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const baseClass =
    variant === 'drawer'
      ? 'w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white border border-white/25 hover:border-[#E0A938] hover:text-[#E0A938] rounded-md transition-colors'
      : 'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white border border-white/30 hover:border-[#E0A938] hover:text-[#E0A938] rounded-md transition-colors whitespace-nowrap shrink-0';

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome !== 'unavailable') return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button type="button" onClick={() => void handleClick()} className={baseClass}>
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install App</span>
      </button>

      <InstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isIOS={isIOS}
        isAndroid={isAndroid}
      />
    </>
  );
}
