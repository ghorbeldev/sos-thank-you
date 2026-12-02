import { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { answerFor } from '../lib/content';
import { useDialogLock } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

export function ChatDrawer({ open, onOpen, onClose }) {
  const { lang, copy } = useI18n();
  const [messages, setMessages] = useState([{ role: 'assistant', text: copy.chat.intro }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(0);

  useDialogLock(open, onClose);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: copy.chat.intro }]);
    setInput('');
    setTyping(false);
    clearTimeout(timerRef.current);
  }, [lang, copy.chat.intro]);

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => inputRef.current?.focus(), 260);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function ask(question) {
    const clean = question.trim();
    if (!clean || typing) return;
    setMessages((previous) => [...previous, { role: 'user', text: clean }]);
    setInput('');
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: answerFor(clean, lang) },
      ]);
      setTyping(false);
    }, 520);
  }

  const quickQuestions = copy.chat.faq.slice(0, 4).map((item) => item.question);

  return (
    <>
      {!open && (
        <button
          type="button"
          className="chat-fab"
          onClick={onOpen}
          aria-label={copy.chat.open}
          aria-expanded={false}
        >
          <MessageCircle size={22} aria-hidden="true" />
          <span className="fab-label">{copy.chat.fab}</span>
        </button>
      )}

      {open && (
        <>
          <button
            type="button"
            className="chat-backdrop"
            aria-label={copy.chat.close}
            onClick={onClose}
          />
          <aside className="chat-drawer" role="dialog" aria-modal="true" aria-labelledby="chat-title">
            <div className="chat-header">
              <div className="chat-title-wrap">
                <span className="chat-avatar">
                  <Heart size={17} fill="currentColor" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="chat-title">{copy.chat.title}</h3>
                  <p>
                    <span className="chat-online" aria-hidden="true" />
                    {copy.chat.status}
                  </p>
                </div>
              </div>
              <button type="button" className="chat-close" onClick={onClose} aria-label={copy.install.close}>
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="chat-quick" aria-label={copy.chat.quickTitle}>
              {quickQuestions.map((question) => (
                <button
                  type="button"
                  className="chat-chip"
                  key={question}
                  onClick={() => ask(question)}
                >
                  {question}
                </button>
              ))}
            </div>

            <div className="chat-messages" ref={listRef} aria-live="polite">
              {messages.map((message, index) => (
                <div className={`chat-msg ${message.role}`} key={index}>
                  {message.role === 'assistant' && (
                    <span className="msg-avatar" aria-hidden="true">
                      <Sparkles size={12} />
                    </span>
                  )}
                  <p>{message.text}</p>
                </div>
              ))}
              {typing && (
                <div className="chat-msg assistant">
                  <span className="msg-avatar" aria-hidden="true">
                    <Sparkles size={12} />
                  </span>
                  <p className="typing" aria-label={copy.chat.typing}>
                    <span />
                    <span />
                    <span />
                  </p>
                </div>
              )}
            </div>

            <form
              className="chat-input"
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={copy.chat.placeholder}
                aria-label={copy.chat.inputLabel}
              />
              <button type="submit" aria-label={copy.chat.send} disabled={!input.trim()}>
                <Send className="rtl-flip" size={17} aria-hidden="true" />
              </button>
            </form>

            <p className="chat-foot">{copy.chat.foot}</p>
          </aside>
        </>
      )}
    </>
  );
}
