import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

type Msg = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat-lead-bot`;
const QUALIFY_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/qualify-lead`;

const INITIAL: Msg = {
  role: "assistant",
  content: "Hi 👋 I'm Webby from **WebExpo**. What are you looking to build — a website, branding kit, or something else?",
};

const AIChatbot = () => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [convId, setConvId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const detectAndSaveLead = async (text: string) => {
    const idx = text.indexOf("[LEAD_READY]");
    if (idx === -1) return;
    const after = text.slice(idx + "[LEAD_READY]".length).trim();
    const match = after.match(/\{[\s\S]*?\}/);
    if (!match) return;
    try {
      const lead = JSON.parse(match[0]);
      const res = await fetch(QUALIFY_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ ...lead, source: "chatbot", conversation_id: convId }),
      });
      if (res.ok) {
        const data = await res.json();
        toast({ title: "✨ Lead captured!", description: "We'll reach out shortly." });
        if (data.ownerWa) window.open(data.ownerWa, "_blank");
      }
    } catch (e) { console.error("lead save error", e); }
  };

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: next.map(m => ({ role: m.role, content: m.content })),
          conversation_id: convId,
        }),
      });
      if (!res.ok || !res.body) {
        if (res.status === 429) toast({ title: "Slow down", description: "Too many requests, try again in a moment.", variant: "destructive" });
        else if (res.status === 402) toast({ title: "AI quota reached", description: "Please contact us directly.", variant: "destructive" });
        else toast({ title: "Error", description: "Chat unavailable, please use the form.", variant: "destructive" });
        setLoading(false);
        return;
      }
      const cid = res.headers.get("x-conversation-id");
      if (cid && !convId) setConvId(cid);

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      let acc = "";
      setMessages(m => [...m, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, idx); buf = buf.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const j = line.slice(6).trim();
          if (j === "[DONE]") continue;
          try {
            const p = JSON.parse(j);
            const c = p.choices?.[0]?.delta?.content;
            if (c) {
              acc += c;
              setMessages(m => m.map((mm, i) => i === m.length - 1 ? { ...mm, content: acc } : mm));
            }
          } catch { buf = line + "\n" + buf; break; }
        }
      }
      // Strip the LEAD_READY block from displayed message and trigger save
      if (acc.includes("[LEAD_READY]")) {
        await detectAndSaveLead(acc);
        const cleaned = acc.split("[LEAD_READY]")[0].trim() + "\n\n✅ Got it! I've shared your details with our team.";
        setMessages(m => m.map((mm, i) => i === m.length - 1 ? { ...mm, content: cleaned } : mm));
      }
    } catch (e) {
      console.error(e);
      toast({ title: "Connection error", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI chat"
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-gold-dark via-gold to-gold-light shadow-[0_0_30px_hsl(38_92%_50%/0.5)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
          <span className="absolute -top-1 -right-1 bg-background border border-gold rounded-full px-1.5 py-0.5 text-[10px] text-gold flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5" /> AI
          </span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[65vh] sm:h-[600px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-gold-dark via-gold to-gold-light p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-background/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-primary-foreground font-bold text-sm">Webby — AI Assistant</p>
                <p className="text-primary-foreground/80 text-xs">Online · Replies instantly</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-primary-foreground hover:opacity-70">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                  m.role === "user"
                    ? "bg-gold text-primary-foreground rounded-br-sm"
                    : "bg-secondary text-foreground rounded-bl-sm"
                }`}>
                  <div className="prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_strong]:text-foreground">
                    <ReactMarkdown>{m.content || "…"}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-gold" />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-3 border-t border-border bg-card flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              maxLength={1000}
              className="flex-1 bg-secondary border border-border rounded-xl px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-dark via-gold to-gold-light flex items-center justify-center disabled:opacity-50 hover:scale-105 transition-transform"
              aria-label="Send"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin text-primary-foreground" /> : <Send className="w-4 h-4 text-primary-foreground" />}
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default AIChatbot;