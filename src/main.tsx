import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register service worker explicitly so PWA works cleanly even with HMR disabled
if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Non-fatal in restricted preview sandboxes
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
