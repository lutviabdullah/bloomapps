import { useEffect, useRef, useState } from 'react';
import { generateCompanionReply } from '../../data/bloomwellData';
import TherapistAvatar from '../icons/TherapistAvatar';

const QUICK_CHIPS = [
  'Feeling a bit anxious 🫧',
  'Really tired today 🌙',
  'Had a small win! 🌸',
];

export default function LiveChatModal({
  therapist,
  messages,
  userName,
  onAppendMessage,
  onClose,
}) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    onAppendMessage(therapist.id, { sender: 'me', text: clean });
    setInputText('');
    setIsTyping(true);

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }
    replyTimerRef.current = setTimeout(() => {
      onAppendMessage(therapist.id, {
        sender: 'them',
        text: generateCompanionReply(clean, userName),
      });
      setIsTyping(false);
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-[430px]">
      <div className="flex items-center justify-between pb-3 border-b border-sakura-200/70 dark:border-twilight-border">
        <div className="flex items-center gap-2.5">
          <TherapistAvatar avatar={therapist.avatar} className="w-10 h-10" />
          <div>
            <div className="font-display text-sm font-bold leading-tight">{therapist.name}</div>
            <div className="text-[10.5px] font-bold text-matcha-500 dark:text-matcha-300">
              ● Online · Private Space
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto phone-scroll py-3 space-y-2.5">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                m.sender === 'me'
                  ? 'bg-sakura-400 text-white rounded-br-sm'
                  : 'bg-white dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border text-cocoa dark:text-twilight-text rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border text-xs font-bold text-cocoaSoft animate-pulse">
              {therapist.name.split(' ')[0]} is typing...
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-1.5 overflow-x-auto phone-scroll pb-2">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendMessage(chip)}
            className="squish-btn px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-bold whitespace-nowrap"
          >
            {chip}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Share what’s on your heart..."
          className="flex-1 px-3.5 py-2.5 rounded-full bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-sakura-400"
        />
        <button
          type="submit"
          className="squish-btn px-4 py-2.5 rounded-full bg-sakura-400 text-white font-display text-xs font-bold"
        >
          Send
        </button>
      </form>
    </div>
  );
}
