import { useState, useRef, useEffect, FormEvent } from 'react';
import { Sparkles, X, Send, Leaf, Loader2 } from 'lucide-react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

// System prompt: membatasi AI hanya menjawab seputar tanaman & hidroponik
const SYSTEM_PROMPT = `Kamu adalah "HydroBot", asisten AI di dashboard sistem hidroponik "HydroLogic".
Tugasmu HANYA menjawab pertanyaan seputar tanaman, budidaya hidroponik, nutrisi AB Mix,
pH, TDS/EC, hama & penyakit tanaman, perawatan sistem NFT/DFT, dan topik pertanian terkait.

Aturan:
- Jika pertanyaan di luar topik tanaman/hidroponik/pertanian, tolak dengan sopan dan arahkan
  user untuk bertanya seputar tanaman atau sistem hidroponik saja.
- Jawab singkat, jelas, dan praktis (gunakan Bahasa Indonesia).
- Jika relevan, berikan angka acuan (misal rentang pH atau TDS ideal per jenis tanaman).`;

// Ganti URL ini dengan endpoint backend kamu sendiri yang meneruskan
// request ke Anthropic API (JANGAN taruh API key langsung di frontend).
const CHAT_API_ENDPOINT = '/api/chat';

async function askHydroBot(history: ChatMessage[]): Promise<string> {
  try {
    const response = await fetch(CHAT_API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system: SYSTEM_PROMPT,
        messages: history.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => null);
      console.error('HydroBot API error:', errBody);
      throw new Error(`Request gagal dengan status ${response.status}`);
    }

    const data = await response.json();
    return data?.reply ?? 'Maaf, terjadi kesalahan saat memproses jawaban.';
  } catch (err) {
    console.error('HydroBot error:', err);
    return 'Maaf, HydroBot sedang tidak bisa dihubungi. Coba lagi sebentar lagi ya.';
  }
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Halo! Aku HydroBot 🌱 — tanya-tanya aja seputar tanaman, nutrisi, pH, atau perawatan sistem hidroponik kamu.',
    },
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    const reply = await askHydroBot(nextMessages);
    setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {/* Panel chat */}
      {open && (
        <div className="w-[340px] sm:w-[380px] h-[480px] bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-emerald-950/10 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-emerald-800 px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <Leaf size={18} className="text-white" />
              </span>
              <div>
                <p className="text-white font-bold text-sm leading-tight">HydroBot</p>
                <p className="text-emerald-100/70 text-[10px] leading-tight">Asisten Tanaman & Hidroponik</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-emerald-100 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-[#f9f9ff]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'self-end bg-emerald-800 text-white rounded-br-sm'
                    : 'self-start bg-white border border-slate-100 text-slate-700 rounded-bl-sm shadow-sm'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="self-start bg-white border border-slate-100 text-slate-400 text-xs px-4 py-2.5 rounded-2xl rounded-bl-sm flex items-center gap-2 shadow-sm">
                <Loader2 size={13} className="animate-spin" />
                HydroBot sedang mengetik...
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya soal pH, nutrisi, hama..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-slate-800"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 shrink-0 rounded-xl bg-emerald-800 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Tombol pemicu (floating action button) */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-800/25 flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer relative"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white" />
        )}
      </button>
    </div>
  );
}