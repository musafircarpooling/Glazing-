import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 rounded-full bg-[#041B33] text-[#E0A938] border border-[#E0A938]/50 px-4 py-2 text-xs font-semibold shadow-xl"
      style={{ backgroundColor: '#041B33' }}
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline mode — viewing saved pages</span>
    </div>
  );
}
