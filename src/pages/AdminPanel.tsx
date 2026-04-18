import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Download, Filter, RefreshCw, LogOut, Users, Clock, CheckCircle2, 
  XCircle, Eye, Trash2, ChevronDown, BarChart3, TrendingUp, ArrowLeft
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo-vertecho.png";

type Lead = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  service_type: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

const statusColors: Record<string, string> = {
  nouveau: "bg-blue-100 text-blue-700",
  contacté: "bg-yellow-100 text-yellow-700",
  qualifié: "bg-primary/10 text-primary",
  converti: "bg-emerald-100 text-emerald-700",
  perdu: "bg-red-100 text-red-700",
};

const statusOptions = ["nouveau", "contacté", "qualifié", "converti", "perdu"];

const AdminPanel = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("tous");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(!!data.session);
      if (data.session) fetchLeads();
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      setIsLoggedIn(!!session);
      if (session) fetchLeads();
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await (supabase.from("leads" as any).select("*").order("created_at", { ascending: false }) as any);
    if (!error && data) setLeads(data as Lead[]);
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthLoading(false);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setLeads([]);
  };

  const updateStatus = async (id: string, status: string) => {
    await (supabase.from("leads" as any).update({ status } as any).eq("id", id) as any);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, status });
    toast({ title: "Statut mis à jour" });
  };

  const deleteLead = async (id: string) => {
    await (supabase.from("leads" as any).delete().eq("id", id) as any);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setSelectedLead(null);
    toast({ title: "Lead supprimé" });
  };

  const exportCSV = () => {
    const filtered = getFilteredLeads();
    const headers = ["Nom", "Email", "Téléphone", "Service", "Message", "Statut", "Date"];
    const rows = filtered.map((l) => [
      l.full_name, l.email || "", l.phone || "", l.service_type || "", 
      (l.message || "").replace(/[\n,]/g, " "), l.status,
      new Date(l.created_at).toLocaleDateString("fr-FR"),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-vertecho-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getFilteredLeads = () =>
    leads.filter((l) => {
      const matchSearch =
        l.full_name.toLowerCase().includes(search.toLowerCase()) ||
        (l.email || "").toLowerCase().includes(search.toLowerCase()) ||
        (l.phone || "").includes(search);
      const matchStatus = statusFilter === "tous" || l.status === statusFilter;
      return matchSearch && matchStatus;
    });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-3xl p-8 shadow-elevated border border-border/50 w-full max-w-sm"
        >
          <div className="flex items-center gap-2 justify-center mb-6">
            <img src={logo} alt="VertEcho" className="h-[120px] w-[120px]" />
            <span className="text-xl font-heading font-bold text-primary">Admin</span>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full p-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary"
              required
            />
            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-50"
            >
              {authLoading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
          <a href="/" className="flex items-center gap-1 justify-center mt-4 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="w-4 h-4" /> Retour au site
          </a>
        </motion.div>
      </div>
    );
  }

  const filtered = getFilteredLeads();
  const stats = {
    total: leads.length,
    nouveau: leads.filter((l) => l.status === "nouveau").length,
    converti: leads.filter((l) => l.status === "converti").length,
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <img src={logo} alt="VertEcho" className="h-8 w-8" />
          <span className="font-heading font-bold text-foreground">VertEcho Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Site
          </a>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Leads", value: stats.total, icon: Users, color: "text-primary" },
            { label: "Nouveaux", value: stats.nouveau, icon: Clock, color: "text-blue-600" },
            { label: "Convertis", value: stats.converti, icon: TrendingUp, color: "text-emerald-600" },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div className="text-3xl font-heading font-bold text-foreground">{s.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-foreground outline-none focus:border-primary"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border bg-card text-foreground outline-none"
          >
            <option value="tous">Tous les statuts</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button onClick={fetchLeads} className="p-2.5 rounded-xl border border-border bg-card hover:bg-secondary">
            <RefreshCw className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={exportCSV}
            className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Exporter CSV
          </button>
        </div>

        {/* Table */}
        <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-muted-foreground">Chargement...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">Aucun lead trouvé.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Nom</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Contact</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Service</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Statut</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((lead, i) => (
                    <motion.tr
                      key={lead.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                    >
                      <td className="p-4 font-medium text-foreground">{lead.full_name}</td>
                      <td className="p-4 text-sm text-muted-foreground">
                        <div>{lead.email}</div>
                        <div>{lead.phone}</div>
                      </td>
                      <td className="p-4 text-sm text-foreground">{lead.service_type || "—"}</td>
                      <td className="p-4">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-xs font-medium border-0 outline-none cursor-pointer ${statusColors[lead.status] || "bg-muted text-muted-foreground"}`}
                        >
                          {statusOptions.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {new Date(lead.created_at).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="p-2 rounded-lg hover:bg-accent transition-colors"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button
                            onClick={() => deleteLead(lead.id)}
                            className="p-2 rounded-lg hover:bg-destructive/10 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Lead Detail Modal */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedLead(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl p-6 max-w-md w-full shadow-elevated border border-border"
            >
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">{selectedLead.full_name}</h3>
              <div className="space-y-3 text-sm">
                <div><span className="text-muted-foreground">Email:</span> <span className="text-foreground">{selectedLead.email || "—"}</span></div>
                <div><span className="text-muted-foreground">Téléphone:</span> <span className="text-foreground">{selectedLead.phone || "—"}</span></div>
                <div><span className="text-muted-foreground">Service:</span> <span className="text-foreground">{selectedLead.service_type || "—"}</span></div>
                <div><span className="text-muted-foreground">Statut:</span> <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[selectedLead.status]}`}>{selectedLead.status}</span></div>
                <div><span className="text-muted-foreground">Date:</span> <span className="text-foreground">{new Date(selectedLead.created_at).toLocaleString("fr-FR")}</span></div>
                {selectedLead.message && (
                  <div>
                    <span className="text-muted-foreground">Message:</span>
                    <p className="text-foreground mt-1 p-3 bg-secondary rounded-xl">{selectedLead.message}</p>
                  </div>
                )}
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="w-full mt-6 py-2.5 rounded-xl bg-secondary text-foreground font-medium hover:bg-accent transition-colors"
              >
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
