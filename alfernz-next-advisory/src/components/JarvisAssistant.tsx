"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, ArrowRight, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  sender: 'jarvis' | 'user';
  text: string;
  timestamp: string;
  actions?: { label: string; query: string }[];
}

// Module-scope helpers keep impure (time-based) calls out of the component body.
let _msgSeq = 0;
const nextId = (prefix: string) => `${prefix}_${++_msgSeq}`;
const nowLabel = () => new Date().toTimeString().split(' ')[0].slice(0, 5);

const STORAGE_KEY = 'alfernz_chat_history_v1';

const initialMessages = (): Message[] => [
  {
    id: 'init',
    sender: 'jarvis',
    text: '¡Hola! 👋 Soy Alfernz AI, tu consultor tecnológico de ALFERNZ. Estoy aquí para ayudarte con soluciones de IA, cloud y automatización, resolver tus dudas o preparar una propuesta a tu medida. ¿En qué proyecto estás pensando?',
    timestamp: '23:55',
    actions: [
      { label: '💡 Quiero una recomendación', query: 'Tengo un reto tecnológico en mi empresa y quiero una recomendación.' },
      { label: '📄 Solicitar una cotización', query: 'Me gustaría cotizar un proyecto con ustedes.' },
      { label: '📅 Agendar una llamada', query: 'Quiero agendar una llamada con un asesor de ALFERNZ.' }
    ]
  }
];

export default function JarvisAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleReset = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setMessages(initialMessages());
  };

  // Load persisted conversation on mount (client-only, avoids SSR mismatch).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Message[];
        // Loading persisted state on mount is the correct place for this; reading
        // localStorage during render would cause an SSR/hydration mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch { /* ignore corrupt storage */ }
  }, []);

  // Persist conversation whenever it changes (once past the initial greeting).
  useEffect(() => {
    try {
      if (messages.length > 1) localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch { /* ignore quota/serialization errors */ }
  }, [messages]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Jarvis cognitive answering engine (powered by /api/chat -> Gemini)
  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsg: Message = {
      id: nextId('user'),
      sender: 'user',
      text: textToSend,
      timestamp: nowLabel()
    };

    // Build conversation history from the existing thread (before the new turn).
    const history = messages.map(m => ({ role: m.sender, text: m.text }));

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    let responseText: string;
    let responseActions: { label: string; query: string }[] | undefined;
    try {
      // No 'lang': the API auto-detects the language from the message.
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history })
      });
      const data = await res.json().catch(() => ({}));
      responseText = data?.response
        || 'Lo siento, no pude procesar tu consulta en este momento. ¿Podrías reformularla?';
      responseActions = Array.isArray(data?.actions) && data.actions.length > 0
        ? data.actions
        : undefined;
    } catch {
      responseText = 'No he podido conectar con mi núcleo cognitivo. Intenta de nuevo en unos segundos o escríbenos por WhatsApp.';
    }

    const jarvisMsg: Message = {
      id: nextId('jarvis'),
      sender: 'jarvis',
      text: responseText,
      timestamp: nowLabel(),
      actions: responseActions
    };

    setMessages(prev => [...prev, jarvisMsg]);
    setIsTyping(false);
  };

  return (
    <div className="fixed right-4 sm:right-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen ? (
          /* Expandable Chat Window */
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-[calc(100vw-2rem)] sm:w-[400px] max-w-[400px] h-[70dvh] max-h-[550px] sm:h-[550px] glass-panel border border-cyan-500/30 rounded-3xl overflow-hidden flex flex-col shadow-[0_20px_50px_rgba(0,243,255,0.15)] relative"
          >
            {/* Holographic grid lines inside chat */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/60 to-[#02000c]/80 pointer-events-none -z-10" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none -z-10" />

            {/* Chat Header */}
            <div className="bg-[#0b0d1e]/90 px-5 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Pulsing AI Core */}
                <div className="relative w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 animate-ping absolute opacity-55" />
                  <Bot className="w-4 h-4 text-cyan-400 relative z-10" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">Alfernz AI</h3>
                  <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> NÚCLEO ONLINE (V4.2)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  title="Nueva conversación"
                  className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Cerrar"
                  className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Stream */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex gap-2 max-w-[85%] items-start ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {/* Avatar Icon */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-[10px] shrink-0 mt-0.5 ${
                      msg.sender === 'jarvis' 
                        ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                        : 'bg-violet-500/10 border-violet-500/30 text-violet-400'
                    }`}>
                      {msg.sender === 'jarvis' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    <div className="flex flex-col gap-1 text-left">
                      <div className={`rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                        msg.sender === 'jarvis'
                          ? 'bg-slate-900/60 border border-white/5 text-slate-300 rounded-tl-none'
                          : 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white rounded-tr-none shadow-[0_0_10px_rgba(0,243,255,0.1)]'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[8px] font-mono text-slate-500 self-end px-1">{msg.timestamp}</span>
                    </div>

                  </div>

                  {/* Actions Predefined Buttons (Jarvis only) */}
                  {msg.sender === 'jarvis' && msg.actions && (
                    <div className="flex flex-col gap-2 mt-2 ml-8 w-[80%] items-start">
                      {msg.actions.map(action => (
                        <button
                          key={action.label}
                          onClick={() => handleSend(action.query)}
                          className="text-left text-[10px] font-semibold text-cyan-400 border border-cyan-500/25 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-400/50 rounded-xl px-3 py-2 transition-all duration-200 flex items-center justify-between w-full group"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all translate-x-1" />
                        </button>
                      ))}
                    </div>
                  )}

                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2 items-start">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Bot className="w-3.5 h-3.5 animate-pulse" />
                  </div>
                  <div className="bg-slate-900/60 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-slate-400 flex items-center gap-1.5">
                    <span>Alfernz AI está analizando</span>
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputVal);
              }}
              className="p-4 bg-[#0a0c1a]/95 border-t border-white/5 flex gap-2"
            >
              <input
                type="text"
                placeholder="Escribe tu consulta tecnológica..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40"
              />
              <button
                type="submit"
                className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-xl flex items-center justify-center hover:opacity-95 shadow-[0_0_10px_rgba(0,243,255,0.2)] text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        ) : (
          /* Floating circular trigger button */
          <motion.button
            layoutId="jarvis-trigger"
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 rounded-full bg-[#05081c]/80 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.25)] relative group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Holographic rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-400/20 scale-110 animate-spin" style={{ animationDuration: '8s' }} />
            <div className="absolute inset-0 rounded-full border border-violet-400/10 scale-125 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
            
            {/* Center glowing core */}
            <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 flex items-center justify-center">
              <Bot className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            
            {/* Mini notification dot */}
            <span className="absolute top-1 right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-400"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
