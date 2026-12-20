import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { InstallGuideModal } from './PWAInstallButton';

const DISMISS_KEY = 'lgc_install_popup_dismissed';

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [visible, setVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (isInstalled) {
      setVisible(false);
      return;
    }

    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    // Show automatic Install App pop-up shortly after the splash screen finishes
    const timer = window.setTimeout(() => setVisible(true), 3200);
    return () => window.clearTimeout(timer);
  }, [isInstalled, isInstallable]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstall = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        setVisible(false);
        return;
      }
      if (outcome === 'dismissed') {
        handleDismiss();
        return;
      }
    }
    setVisible(false);
    setShowGuide(true);
  };

  if (isInstalled) return null;

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.aside
            key="pwa-install-popup"
            role="dialog"
            aria-label="Install London GC App"
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[80px] sm:top-[88px] right-4 left-4 sm:left-auto z-50 sm:w-[360px] rounded-xl bg-[#063059] text-white border border-[#E0A938]/55 shadow-2xl overflow-hidden"
            style={{ backgroundColor: '#063059' }}
          >
            <div className="p-4 flex items-start gap-3.5">
              <img
                src="/pwa-192x192.png"
                alt="London GC App icon"
                className="w-12 h-12 rounded-xl border border-[#E0A938]/60 shadow-md shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-sans text-sm font-bold text-white leading-snug">
                    Install London GC App
                  </h3>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss install pop-up"
                    className="w-6 h-6 -mt-0.5 -mr-1 rounded inline-flex items-center justify-center text-blue-200 hover:text-white hover:bg-white/10 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  {isIOS
                    ? 'Add to your home screen for one-tap access and offline browsing.'
                    : 'Get fast home-screen access, offline browsing, and instant free quotes.'}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleInstall()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Install now
                  </button>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="px-3 py-1.5 text-xs font-medium text-blue-100 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                  >
                    Not now
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <InstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isIOS={isIOS}
        isAndroid={isAndroid}
      />
    </>
  );
}
