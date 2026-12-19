import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Send, X } from 'lucide-react';
import { COMPANY } from '../data/company';

const QUICK_PROMPTS = [
  'Free quote for replacement windows',
  'Quote for bi-fold or front door',
  'Misted double glazing repair',
  'Roof lantern / porch / building work',
];

function WhatsAppGlyph({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.94 12.94 0 0 0 16.04 29C23.22 29 29.04 23.18 29.04 16S23.22 3 16.04 3Zm0 23.62c-1.99 0-3.94-.53-5.64-1.54l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.56 10.56 0 0 1 5.42 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62S21.9 26.62 16.04 26.62Zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function WhatsAppPopup() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const buildUrl = (text: string) =>
    `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start">
      <AnimatePresence>
        {open && (
          <motion.div
            key="wa-popup"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Chat on WhatsApp"
            className="mb-3 w-[310px] sm:w-[340px] rounded-xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#052647] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppGlyph className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{COMPANY.shortName}</p>
                  <p className="text-xs text-blue-200">WhatsApp free quotes</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp popup"
                className="w-8 h-8 rounded-md inline-flex items-center justify-center text-blue-100 hover:bg-white/10 hover:text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#F4F6F9] space-y-3">
              <div className="bg-white border border-slate-200/80 rounded-lg rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 shadow-xs">
                Hi! Tell us about your windows, doors, glazing repair, porch or building
                work. You can also send photos directly in the WhatsApp chat.
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500 px-0.5">Quick start</p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <a
                      key={prompt}
                      href={buildUrl(`Hello ${COMPANY.name}, I would like a ${prompt.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-left text-xs font-medium text-[#052647] bg-white hover:bg-[#052647] hover:text-white border border-slate-200 rounded-md px-3 py-2 transition-colors flex items-center justify-between gap-2"
                    >
                      <span>{prompt}</span>
                      <Send className="w-3 h-3 shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Composer */}
            <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                aria-label="WhatsApp message"
                className="flex-1 min-w-0 text-sm bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:bg-white focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20"
              />
              <a
                href={buildUrl(
                  message.trim() ||
                    'Hello London Glazing & Construction Ltd, I would like to request a free quotation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setOpen(false);
                  setMessage('');
                }}
                aria-label="Send message on WhatsApp"
                className="w-9 h-9 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>

            {/* Secondary Call Link */}
            <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>Prefer to call?</span>
              <a
                href={COMPANY.phonePrimaryHref}
                className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#052647] hover:text-[#15499F] tabular-nums"
              >
                <Phone className="w-3 h-3" />
                {COMPANY.phonePrimary}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Left Floating Circular WhatsApp Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={open}
        className="relative group w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ring pointer-events-none"
          />
        )}
        <span className="relative z-10">
          {open ? <X className="w-6 h-6" /> : <WhatsAppGlyph className="w-7 h-7" />}
        </span>
      </button>
    </div>
  );
}
