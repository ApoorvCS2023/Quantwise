"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User } from "lucide-react";

/* ── Message types ── */
interface Message {
  id: number;
  role: "ai" | "user";
  text: string;
  time: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "ai",
    text: "Hi Apoorv! 👋 I noticed you have $50 left in your entertainment budget. Want me to move it to savings?",
    time: "Just now",
  },
];

const AI_RESPONSES = [
  "Great question! Based on your spending patterns, I'd recommend setting aside at least 20% of your income each month. You're currently at 15% — let's close that gap! 💪",
  "I can see your food spending is trending down this week — nice work on the meal prep! You've saved $32 so far compared to last week. 🎉",
  "Looking at your savings goal, you're on track to hit $1,000 by mid-May. If you save an extra $25/week, you could reach it 2 weeks early! 🚀",
  "Your credit score tip of the day: keeping your credit utilization below 30% is key. Right now you're at 22% — you're doing great! ✨",
];

/* ══════════════════════════════════════════
   AI Assistant Component
   ══════════════════════════════════════════ */
export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Auto-scroll to bottom */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /* Focus input when chat opens */
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    /* Add user message */
    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      text: trimmed,
      time: "Just now",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    /* Simulate AI typing */
    setIsTyping(true);
    setTimeout(() => {
      const aiText =
        AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: "ai",
        text: aiText,
        time: "Just now",
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* ── Floating Action Button ── */}
      <button
        id="ai-fab"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          fixed z-50 h-14 w-14 rounded-full
          flex items-center justify-center
          transition-all duration-300 ease-out
          ${isOpen
            ? "bottom-22 right-5 bg-white/10 backdrop-blur-xl border border-white/20 rotate-45 scale-90"
            : "bottom-22 right-5 bg-gradient-to-br from-neon-pink to-electric-purple shadow-[0_0_20px_rgba(255,46,147,0.4)] hover:shadow-[0_0_30px_rgba(255,46,147,0.6)] hover:scale-110 active:scale-95"
          }
        `}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        {isOpen ? (
          <X size={22} className="text-white/70" />
        ) : (
          <>
            {/* Pulse ring */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full animate-ping bg-neon-pink/20"
              style={{ animationDuration: "3s" }}
            />
            <Sparkles size={22} className="relative text-white" />
          </>
        )}
      </button>

      {/* ── Chat Window ── */}
      <div
        id="ai-chat-window"
        className={`
          fixed z-40 right-4 bottom-24
          w-[calc(100vw-2rem)] max-w-sm
          transition-all duration-300 ease-out
          ${isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-8 pointer-events-none"
          }
        `}
      >
        <div className="flex flex-col h-[28rem] rounded-2xl bg-[#1A1F36]/90 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/40 overflow-hidden">
          {/* ── Header ── */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-electric-purple/30 blur-md animate-pulse-glow pointer-events-none"
              />
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-neon-pink to-electric-purple flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">QuantWise AI</p>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse" />
                <span className="text-[10px] text-white/40">
                  Always online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/5 transition-all"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* ── Messages ── */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {/* Avatar */}
                <div
                  className={`
                    h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5
                    ${msg.role === "ai"
                      ? "bg-electric-purple/20"
                      : "bg-cyan/20"
                    }
                  `}
                >
                  {msg.role === "ai" ? (
                    <Bot size={14} className="text-electric-purple" />
                  ) : (
                    <User size={14} className="text-cyan" />
                  )}
                </div>

                {/* Bubble */}
                <div
                  className={`
                    max-w-[80%] rounded-2xl px-3.5 py-2.5
                    ${msg.role === "ai"
                      ? "bg-white/[0.06] rounded-tl-md"
                      : "bg-gradient-to-br from-neon-pink/20 to-electric-purple/20 border border-neon-pink/10 rounded-tr-md"
                    }
                  `}
                >
                  <p className="text-[13px] leading-relaxed text-white/80">
                    {msg.text}
                  </p>
                  <p
                    className={`text-[9px] mt-1.5 ${
                      msg.role === "ai" ? "text-white/20" : "text-white/25"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-2.5">
                <div className="h-7 w-7 rounded-lg bg-electric-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot size={14} className="text-electric-purple" />
                </div>
                <div className="bg-white/[0.06] rounded-2xl rounded-tl-md px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input area ── */}
          <div className="px-3 py-3 border-t border-white/10">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                id="ai-chat-input"
                type="text"
                placeholder="Ask QuantWise AI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="
                  flex-1 h-10 rounded-xl bg-white/[0.05] border border-white/10
                  px-4 text-sm text-white placeholder:text-white/25
                  focus:outline-none focus:border-electric-purple/40 focus:bg-white/[0.07]
                  transition-all duration-200
                "
              />
              <button
                id="ai-send-btn"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className={`
                  h-10 w-10 rounded-xl flex items-center justify-center
                  transition-all duration-200
                  ${input.trim() && !isTyping
                    ? "bg-gradient-to-br from-neon-pink to-electric-purple text-white shadow-[0_0_16px_rgba(255,46,147,0.3)] hover:shadow-[0_0_24px_rgba(255,46,147,0.5)] hover:scale-105 active:scale-95"
                    : "bg-white/[0.05] text-white/20 cursor-not-allowed"
                  }
                `}
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[9px] text-white/15 text-center mt-2">
              QuantWise AI • Powered by financial intelligence
            </p>
          </div>
        </div>
      </div>

      {/* ── Backdrop ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
