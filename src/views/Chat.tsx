import { useState, useRef, useEffect } from "react";
import { fetchWithAuth } from "../lib/api.ts";
import { ArrowLeft, Send, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";

export default function Chat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([
    { role: 'model', text: 'Hi there. I am your Calmify companion. This is a safe space. How can I support you today?' }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    
    const newMessages = [...messages, { role: 'user' as const, text: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetchWithAuth("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: userMsg, history: messages.slice(1) })
      });
      setMessages([...newMessages, { role: 'model', text: res.response }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'model', text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] md:h-screen max-w-4xl mx-auto bg-[#FDFCF9]">
      <header className="px-8 py-6 bg-[#FAF9F6]/80 backdrop-blur border-b border-[#E0E0D5] flex items-center sticky top-0 z-10">
        <button onClick={() => navigate("/")} className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white border border-transparent hover:border-[#E0E0D5] transition-colors mr-6">
          <ArrowLeft className="w-5 h-5 text-[#4A4A4A]" />
        </button>
        <div>
          <h1 className="font-serif italic text-2xl text-[#1D1D1D]">Calmify Support</h1>
          <p className="text-[10px] uppercase tracking-widest font-bold text-[#A0A090] mt-1">AI Companion • Safe Space</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
        <div className="bg-[#708D81]/10 text-[#708D81] p-4 rounded-2xl text-sm mb-8 text-center border border-[#708D81]/20 max-w-2xl mx-auto font-medium">
          Calmify is an AI companion and does not provide medical advice or therapy. If you are in crisis, please contact local emergency services.
        </div>

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] rounded-[24px] px-8 py-5 ${
              m.role === 'user' 
                ? 'bg-[#2D3436] text-white rounded-tr-sm' 
                : 'bg-white border border-[#E0E0D5] shadow-sm rounded-tl-sm text-[#2D3436]'
            }`}>
              {m.role === 'model' ? (
                <div className="prose prose-sm md:prose-base prose-stone max-w-none">
                  <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              ) : (
                <p className="whitespace-pre-wrap">{m.text}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#E0E0D5] shadow-sm rounded-[24px] rounded-tl-sm px-8 py-5 text-[#A0A090] flex items-center gap-3">
              <Loader2 className="w-4 h-4 animate-spin text-[#708D81]" />
              <span className="text-sm font-medium">Typing...</span>
            </div>
          </div>
        )}
        <div ref={endRef} className="h-4"></div>
      </main>

      <footer className="p-6 bg-[#FAF9F6] border-t border-[#E0E0D5] sticky bottom-0">
        <div className="relative flex items-center max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="w-full bg-white border border-[#E0E0D5] rounded-full py-5 pl-8 pr-16 focus:outline-none focus:ring-2 focus:ring-[#708D81] focus:border-transparent text-[#2D3436] shadow-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-2 w-12 h-12 flex items-center justify-center bg-[#2D3436] text-white rounded-full disabled:opacity-30 hover:bg-black transition-colors"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </footer>
    </div>
  );
}
