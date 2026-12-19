import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { COMPANY } from '../data/company';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const SESSION_KEY = 'lgc_assistant_chat_v1';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hello! I'm LGC, the assistant for ${COMPANY.name}. Ask me anything about our windows, doors, repairs, roof lanterns, gallery sections, service areas, or how to get a free quote.`,
};

const QUICK_QUESTIONS = [
  'What windows and doors do you install?',
  'How do I request a free quote?',
  'Do you replace misted glass units?',
  'Which areas of London do you cover?',
];

interface LgcAssistantProps {
  onOpenQuote: () => void;
}

export function LgcAssistant({ onOpenQuote }: LgcAssistantProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return [WELCOME_MESSAGE];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [WELCOME_MESSAGE];
    } catch {
      return [WELCOME_MESSAGE];
    }
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore storage failures
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-10)
        .map(({ role, text }) => ({ role, text }));

      const res = await fetch('/api/lgc-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.reply !== 'string') {
        throw new Error(
          typeof data.error === 'string'
            ? data.error
            : 'Unable to get a response from LGC right now.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
        },
      ]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not reach LGC right now. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setInput('');
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            key="lgc-chat-panel"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Ask LGC Assistant"
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[385px] h-[500px] max-h-[75vh] rounded-xl bg-white shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div
              className="bg-[#063059] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0"
              style={{ backgroundColor: '#063059' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#041B33] border-2 border-[#E0A938] text-[#E0A938] flex items-center justify-center font-bold text-xs tracking-wider shrink-0 shadow-inner">
                  LGC
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight flex items-center gap-1.5">
                    Ask LGC
                    <Sparkles className="w-3.5 h-3.5 text-[#E0A938]" />
                  </p>
                  <p className="text-[11px] text-blue-200 truncate">
                    Discuss your queries with LGC
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Clear conversation"
                  title="New chat"
                  className="w-8 h-8 rounded-md inline-flex items-center justify-center text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close LGC assistant"
                  className="w-8 h-8 rounded-md inline-flex items-center justify-center text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 bg-[#F5F7FA] space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-[#063059] text-white rounded-br-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                    }`}
                    style={
                      msg.role === 'user' ? { backgroundColor: '#063059' } : undefined
                    }
                  >
                    {msg.role === 'assistant' && (
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#15499F] mb-1">
                        LGC
                      </span>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick Suggestions right after welcome */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-1 space-y-1.5">
                  <p className="text-[11px] font-medium text-slate-500 px-0.5">
                    Popular questions
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendMessage(q)}
                        className="text-left text-xs font-medium text-[#063059] bg-white hover:bg-[#063059] hover:text-white border border-slate-200 hover:border-[#063059] rounded-md px-3 py-2 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#063059] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-[#E0A938] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-2 h-2 rounded-full bg-[#063059] animate-bounce" />
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed"
                >
                  {error}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Ask LGC a question..."
                aria-label="Ask LGC a question"
                className="flex-1 min-w-0 text-sm bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:bg-white focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send question to LGC"
                className="w-9 h-9 rounded-md bg-[#E0A938] hover:bg-[#C99226] disabled:opacity-50 text-[#041B33] inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Handoff Footer */}
            <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenQuote();
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#063059] hover:text-[#15499F]"
              >
                <FileText className="w-3.5 h-3.5" />
                Free quote form
              </button>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:underline"
              >
                WhatsApp team
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating "Ask LGC" Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Ask LGC assistant' : 'Ask LGC — Discuss your queries with LGC'}
        aria-expanded={open}
        className="group flex items-center gap-2.5 rounded-full bg-[#063059] hover:bg-[#0A3864] text-white border-2 border-[#E0A938] shadow-[0_10px_28px_rgba(4,27,51,0.38)] pl-3 pr-4 sm:pr-5 py-2.5 transition-all duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E0A938]"
        style={{ backgroundColor: '#063059' }}
      >
        <span className="w-9 h-9 rounded-full bg-[#E0A938] text-[#041B33] flex items-center justify-center shrink-0">
          {open ? (
            <X className="w-5 h-5" />
          ) : (
            <MessageSquareText className="w-5 h-5" />
          )}
        </span>
        <span className="text-left leading-tight">
          <span className="block text-sm font-bold text-white tracking-tight">
            Ask LGC
          </span>
          <span className="hidden sm:block text-[10px] text-blue-200 font-medium">
            Discuss your queries with LGC
          </span>
        </span>
      </button>
    </div>
  );
}
