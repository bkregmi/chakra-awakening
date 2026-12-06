import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageCircle, RefreshCw, User, ShieldAlert } from "lucide-react";
import { Chakra } from "../types";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface SadhanaChatProps {
  activeChakra: Chakra;
}

export default function SadhanaChat({ activeChakra }: SadhanaChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome, noble seeker. I am pleased to join you on your search for self-mastery. 'Each soul is potentially divine.' Let us converse on Raja Yoga, the purification of the Nadis, or how the Prana rises from your Muladhara to the Sahasrara. What spiritual questions occupy your mind today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested questions based on the active chakra or general Raja Yoga
  const SUGGESTED_PROMPTS = [
    `How does Prana move in the ${activeChakra.name} center?`,
    "What are the dangers of hasty Kundalini awakening?",
    "How does moral purity (Brahmacharya) feed the brain?",
    "What is the difference between Prana and mind?"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMessage: Message = { role: "user", content: textToSend };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to communicate with spiritual guide.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
    } catch (err: any) {
      console.error("Chat Error:", err);
      setErrorMsg(err.message || "An unexpected error occurred. Please ensure your GEMINI_API_KEY is configured.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: `Seeker, we start anew. The currents of Prana are subtle but ever-present. Ask, and let us explore the awakening of the ${activeChakra.name} chakra or the science of Raja Yoga.`
      }
    ]);
    setErrorMsg(null);
  };

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div id="chat-container" className="bg-stone-900/40 border border-stone-800 rounded-2xl flex flex-col h-[520px] backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="bg-stone-950 border-b border-stone-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center text-stone-100 font-sans font-bold text-xs shadow-inner">
            SV
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-semibold text-xs text-stone-200 tracking-wider">Swami Vivekananda AI Guide</span>
            <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Sushumna Current Awake
            </span>
          </div>
        </div>
        
        <button
          id="clear-chat-button"
          onClick={clearChat}
          className="p-1.5 rounded bg-stone-900/60 hover:bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 transition-all cursor-pointer"
          title="Restart Dialogue"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`flex items-start gap-2.5 max-w-[85%] ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              {/* Avatar Icon */}
              <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] ${
                m.role === "user" 
                  ? "bg-stone-800 text-stone-300" 
                  : "bg-amber-950/80 border border-amber-800 text-amber-400"
              }`}>
                {m.role === "user" ? <User className="w-3 h-3" /> : <Sparkles className="w-3 h-3 fill-current" />}
              </div>

              {/* Message Bubble */}
              <div className={`rounded-2xl p-3 text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-stone-800 text-stone-100 rounded-tr-none border border-stone-750"
                  : "bg-stone-950/60 text-stone-250 rounded-tl-none border border-stone-850"
              }`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start gap-2.5 max-w-[85%]">
              <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center bg-amber-950/80 border border-amber-800 text-amber-400">
                <Sparkles className="w-3 h-3 animate-spin" />
              </div>
              <div className="bg-stone-950/30 border border-stone-900 rounded-2xl rounded-tl-none p-3 text-xs text-stone-500 font-mono">
                Swami Vivekananda is reflecting...
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className={`p-4 rounded-xl flex items-start gap-3 border ${
            errorMsg.includes("Quota Exceeded") || errorMsg.includes("Rate Limit")
              ? "bg-amber-950/20 border-amber-900/60"
              : "bg-red-950/20 border-red-900/60"
          }`}>
            <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${
              errorMsg.includes("Quota Exceeded") || errorMsg.includes("Rate Limit")
                ? "text-amber-400"
                : "text-red-400"
            }`} />
            <div className="flex flex-col text-left space-y-1">
              <span className={`text-xs font-sans font-bold ${
                errorMsg.includes("Quota Exceeded") || errorMsg.includes("Rate Limit")
                  ? "text-amber-300"
                  : "text-red-300"
              }`}>
                {errorMsg.includes("Quota Exceeded") || errorMsg.includes("Rate Limit")
                  ? "Sadhana Flow Rate Limited"
                  : "Connection Interrupted"
              }
              </span>
              <p className="text-[11px] text-stone-300 leading-relaxed font-sans">
                {errorMsg}
              </p>
              <div className="text-[10px] text-stone-400 border-t border-stone-800/60 pt-2 mt-1">
                {errorMsg.includes("Quota Exceeded") || errorMsg.includes("Rate Limit") ? (
                  <span>
                    💡 <strong>Tip:</strong> The free tier reset happens automatically every 60 seconds. You can easily add your own personal API key in the <strong>Settings &gt; Secrets</strong> panel of the AI Studio workspace for seamless, unlimited practice.
                  </span>
                ) : (
                  <span>
                    * Please ensure your Gemini API key is correctly configured via the <strong>Settings &gt; Secrets</strong> menu on the AI Studio UI.
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestions and Input */}
      <div className="p-4 bg-stone-950 border-t border-stone-800 space-y-3">
        {/* Suggested Prompts */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar select-none">
          {SUGGESTED_PROMPTS.map((p, idx) => (
            <button
              key={idx}
              id={`suggested-prompt-${idx}`}
              onClick={() => handleSendMessage(p)}
              disabled={isLoading}
              className="text-[10px] font-sans text-stone-400 hover:text-stone-200 bg-stone-900 hover:bg-stone-850 px-2.5 py-1 rounded-full border border-stone-800 transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input box */}
        <form
          id="chat-input-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            id="chat-message-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder={`Ask Vivekananda about Raja Yoga and ${activeChakra.name}...`}
            className="flex-1 bg-stone-900 border border-stone-800 text-stone-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-stone-700 transition-all disabled:opacity-50"
          />
          <button
            id="chat-send-button"
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2 rounded-xl text-stone-300 hover:text-white bg-stone-900 hover:bg-stone-850 border border-stone-800 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
