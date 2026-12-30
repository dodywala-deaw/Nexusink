import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import {
  buildFacebookDmUrl,
  buildInstagramDmUrl,
  buildWhatsAppUrl,
} from '../config/studio';
import { TranslationPack } from '../data/translations';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface ChatWidgetProps {
  t: TranslationPack;
}

interface ChatMessage {
  id: string;
  sender: 'studio' | 'user';
  text: string;
}

function findInstantReply(input: string, t: TranslationPack): string {
  const q = input.toLowerCase();
  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('harga') ||
    q.includes('biaya') ||
    q.includes('deposit') ||
    q.includes('dp')
  ) {
    return t.chat.topics[0].reply;
  }
  if (
    q.includes('clean') ||
    q.includes('hygien') ||
    q.includes('steril') ||
    q.includes('ink') ||
    q.includes('vegan') ||
    q.includes('bersih') ||
    q.includes('tinta')
  ) {
    return t.chat.topics[1].reply;
  }
  if (
    q.includes('walk') ||
    q.includes('open') ||
    q.includes('hour') ||
    q.includes('where') ||
    q.includes('location') ||
    q.includes('address') ||
    q.includes('buka') ||
    q.includes('alamat') ||
    q.includes('jam')
  ) {
    return t.chat.topics[2].reply;
  }
  if (
    q.includes('swim') ||
    q.includes('beach') ||
    q.includes('pool') ||
    q.includes('flight') ||
    q.includes('fly') ||
    q.includes('heal') ||
    q.includes('aftercare') ||
    q.includes('renang') ||
    q.includes('terbang')
  ) {
    return t.chat.topics[3].reply;
  }
  return t.chat.fallbackReply;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ t }) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet-initial', sender: 'studio', text: t.chat.greeting },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Sync initial greeting when language changes if user hasn't started chatting yet
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'greet-initial'
        ? [{ id: 'greet-initial', sender: 'studio', text: t.chat.greeting }]
        : prev,
    );
  }, [t.chat.greeting]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleTopic = (label: string, reply: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: label },
      { id: `s-${Date.now() + 1}`, sender: 'studio', text: reply },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    const reply = findInstantReply(trimmed, t);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `s-${Date.now() + 1}`, sender: 'studio', text: reply },
    ]);
    setDraft('');
  };

  const waHref = buildWhatsAppUrl(draft.trim() || t.booking.form.templateIntro);

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={t.chat.headerTitle}
          className="mb-3 flex max-h-[75vh] w-[min(92vw,370px)] flex-col overflow-hidden rounded-2xl border border-[#262632] bg-[#121218] shadow-2xl shadow-black/60"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#262632] bg-[#0D0D12] px-4 py-3.5">
            <div>
              <h3 className="text-sm font-semibold text-[#F4F4F6]">{t.chat.headerTitle}</h3>
              <p className="text-xs text-[#9CA3AF]">{t.chat.headerSub}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.chat.close}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#191922] hover:text-[#F4F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D4FF00] font-medium text-[#08080B]'
                      : 'border border-[#262632] bg-[#191922] text-[#E4E4E7]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick reply topics */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {t.chat.topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopic(topic.label, topic.reply)}
                  className="min-h-[32px] rounded-lg border border-[#262632] bg-[#08080B] px-2.5 py-1 text-left text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                >
                  {topic.label}
                </button>
              ))}
            </div>
            <div ref={endRef} />
          </div>

          {/* Direct social handoff */}
          <div className="border-t border-[#262632] bg-[#0D0D12] px-4 py-2.5">
            <p className="text-[11px] text-[#71717A]">{t.chat.handoffPrompt}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-md bg-[#191922] px-2 text-xs font-medium text-[#D4FF00] transition-colors hover:bg-[#232330]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={buildInstagramDmUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-md bg-[#191922] px-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:bg-[#232330]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>IG DM</span>
              </a>
              <a
                href={buildFacebookDmUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-md bg-[#191922] px-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:bg-[#232330]"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
                <span>FB DM</span>
              </a>
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#262632] bg-[#121218] p-3"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
              className="min-h-[38px] flex-1 rounded-lg border border-[#262632] bg-[#08080B] px-3 text-xs text-[#F4F4F6] placeholder:text-[#52525B] focus:border-[#D4FF00] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t.chat.send}
              className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg bg-[#D4FF00] text-[#08080B] transition-colors hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Compact floating trigger (keeps mobile sticky footprint minimal) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.chat.triggerLabel}
        className="ml-auto flex h-12 items-center gap-2 rounded-full bg-[#D4FF00] px-4 text-sm font-semibold text-[#08080B] shadow-lg shadow-black/50 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#E1FF47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080B]"
      >
        {open ? (
          <X className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden whitespace-nowrap sm:inline">{t.chat.triggerLabel}</span>
      </button>
    </div>
  );
};
