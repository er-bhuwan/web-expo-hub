import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogOut, MessageCircle, Mail, Phone, Search, Sparkles } from "lucide-react";

type Lead = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  message: string | null;
  source: "form" | "chatbot";
  ai_score: number | null;
  ai_intent: string | null;
  ai_summary: string | null;
  ai_reply: string | null;
  status: "new" | "contacted" | "qualified" | "won" | "lost";
  notes: string | null;
  created_at: string;
};

const STATUSES: Lead["status"][] = ["new", "contacted", "qualified", "won", "lost"];

const scoreColor = (s: number | null) => {
  if (s == null) return "bg-muted text-muted-foreground";
  if (s >= 75) return "bg-green-500/20 text-green-400 border border-green-500/40";
  if (s >= 50) return "bg-gold/20 text-gold border border-gold/40";
  return "bg-red-500/20 text-red-400 border border-red-500/40";
};

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/auth", { replace: true }); return; }
      setUserEmail(session.user.email ?? null);
      const { data: roles } = await supabase
        .from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin");
      const admin = !!roles?.length;
      if (!mounted) return;
      setIsAdmin(admin);
      if (admin) await loadLeads();
      setLoading(false);
    };
    init();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate("/auth", { replace: true });
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, [navigate]);

  const loadLeads = async () => {
    const { data, error } = await supabase
      .from("leads").select("*").order("created_at", { ascending: false }).limit(500);
    if (error) toast({ title: "Load failed", description: error.message, variant: "destructive" });
    else setLeads((data ?? []) as Lead[]);
  };

  // Realtime updates
  useEffect(() => {
    if (!isAdmin) return;
    const ch = supabase.channel("leads-rt")
      .on("postgres_changes", { event: "*", schema: "public", table: "leads" }, () => loadLeads())
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [isAdmin]);

  const updateStatus = async (id: string, status: Lead["status"]) => {
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);
    if (error) toast({ title: "Update failed", description: error.message, variant: "destructive" });
  };
  const updateNotes = async (id: string, notes: string) => {
    await supabase.from("leads").update({ notes }).eq("id", id);
  };
  const signOut = async () => { await supabase.auth.signOut(); };

  const filtered = leads.filter(l => {
    if (statusFilter !== "all" && l.status !== statusFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return [l.name, l.email, l.phone, l.service, l.message, l.ai_summary]
        .filter(Boolean).some(v => (v as string).toLowerCase().includes(s));
    }
    return true;
  });

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === "new").length,
    hot: leads.filter(l => (l.ai_score ?? 0) >= 75).length,
    won: leads.filter(l => l.status === "won").length,
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-gold" />
    </div>
  );

  if (!isAdmin) return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md text-center card-gradient border border-border rounded-2xl p-8">
        <h1 className="text-xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground text-sm mb-1">Signed in as {userEmail}</p>
        <p className="text-muted-foreground text-sm mb-6">Your account doesn't have admin access. Ask the owner to grant you the admin role.</p>
        <Button variant="outline" onClick={signOut}>Sign out</Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-dark via-gold to-gold-light flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Lead Dashboard</h1>
              <p className="text-muted-foreground text-xs">{userEmail}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut className="w-4 h-4" /> Sign out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Leads", v: stats.total, c: "text-foreground" },
            { label: "New", v: stats.new, c: "text-gold" },
            { label: "Hot (75+)", v: stats.hot, c: "text-green-400" },
            { label: "Won", v: stats.won, c: "text-green-400" },
          ].map(s => (
            <div key={s.label} className="card-gradient border border-border rounded-xl p-4">
              <p className="text-muted-foreground text-xs uppercase tracking-wider">{s.label}</p>
              <p className={`text-3xl font-bold mt-2 ${s.c}`}>{s.v}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="w-full bg-secondary border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-gold"
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-gold">
            <option value="all">All statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">No leads yet — they'll appear here in real-time.</div>
          )}
          {filtered.map(l => (
            <div key={l.id} className="card-gradient border border-border rounded-xl p-5 hover:border-gold/40 transition-colors">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-foreground font-semibold">{l.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${scoreColor(l.ai_score)}`}>
                      {l.ai_score ?? "?"}/100
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                      {l.source}
                    </span>
                    {l.ai_intent && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/30">
                        {l.ai_intent}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs mt-1">{new Date(l.created_at).toLocaleString()}</p>
                </div>
                <select
                  value={l.status} onChange={e => updateStatus(l.id, e.target.value as Lead["status"])}
                  className="bg-secondary border border-border rounded-lg px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-gold"
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {l.ai_summary && (
                <p className="text-sm text-foreground/80 italic mb-3 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" /> {l.ai_summary}
                </p>
              )}

              <div className="grid sm:grid-cols-2 gap-2 text-sm mb-3">
                {l.email && <div className="text-muted-foreground flex items-center gap-2"><Mail className="w-3.5 h-3.5" />{l.email}</div>}
                {l.phone && <div className="text-muted-foreground flex items-center gap-2"><Phone className="w-3.5 h-3.5" />{l.phone}</div>}
                {l.service && <div className="text-muted-foreground">🎯 {l.service}</div>}
              </div>

              {l.message && <p className="text-sm text-foreground/70 bg-secondary/50 rounded-lg p-3 mb-3">{l.message}</p>}

              {l.ai_reply && (
                <details className="mb-3">
                  <summary className="text-xs text-gold cursor-pointer hover:underline">AI-drafted reply</summary>
                  <p className="text-sm text-foreground/80 bg-gold/5 border border-gold/20 rounded-lg p-3 mt-2">{l.ai_reply}</p>
                </details>
              )}

              <textarea
                placeholder="Internal notes..."
                defaultValue={l.notes ?? ""}
                onBlur={e => updateNotes(l.id, e.target.value)}
                className="w-full bg-secondary/50 border border-border rounded-lg p-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold resize-none"
                rows={2}
              />

              <div className="flex gap-2 mt-3 flex-wrap">
                {l.phone && (
                  <a
                    href={`https://wa.me/${l.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(l.ai_reply ?? `Hi ${l.name}, thanks for reaching out to WebExpo!`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="text-xs inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-lg px-3 py-1.5 hover:bg-green-500/20"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                )}
                {l.email && (
                  <a href={`mailto:${l.email}`} className="text-xs inline-flex items-center gap-1.5 bg-secondary text-foreground border border-border rounded-lg px-3 py-1.5 hover:border-gold/40">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Admin;