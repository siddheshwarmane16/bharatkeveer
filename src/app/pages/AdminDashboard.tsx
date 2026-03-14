import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  Shield,
  LogOut,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Eye,
  TrendingUp,
  Activity,
  Mail,
  Undo2,
  AlertTriangle,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import * as XLSX from "xlsx";

interface Message {
  id: number;
  fullName: string;
  mobile: string;
  email: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  email_sent?: boolean;
  email_sent_at?: string;
}

const API_BASE = "http://localhost:5000/api";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  
  const [undoId, setUndoId] = useState<number | null>(null);
  const [undoTimer, setUndoTimer] = useState(10);
  const undoIntervalRef = useRef<any>(null);
  const [confirmAction, setConfirmAction] = useState<{ id: number, status: Message['status'] } | null>(null);
  
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) { navigate('/admin/login'); return; }
    loadMessages();
  }, [navigate]);
  
  useEffect(() => {
    let filtered = messages;
    if (statusFilter !== "all") filtered = filtered.filter(msg => msg.status === statusFilter);
    if (searchQuery) {
      filtered = filtered.filter(msg =>
        msg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredMessages(filtered);
  }, [messages, searchQuery, statusFilter]);
  
  const loadMessages = async () => {
    try {
      const res = await fetch(`${API_BASE}/messages`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setMessages(data);
        const total = data.length;
        const pending = data.filter((m: Message) => m.status === 'pending').length;
        const approved = data.filter((m: Message) => m.status === 'approved').length;
        const rejected = data.filter((m: Message) => m.status === 'rejected').length;
        setStats({ total, pending, approved, rejected });
      }
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };
  
  const initiateStatusUpdate = (id: number, status: Message['status']) => {
    setConfirmAction({ id, status });
  };

  const handleStatusUpdate = async () => {
    if (!confirmAction) return;
    const { id, status } = confirmAction;
    setConfirmAction(null);

    try {
      const res = await fetch(`${API_BASE}/messages/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      
      if (res.ok) {
        loadMessages();
        startUndoTimer(id);
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const startUndoTimer = (id: number) => {
    setUndoId(id);
    setUndoTimer(10);
    if (undoIntervalRef.current) clearInterval(undoIntervalRef.current);
    
    undoIntervalRef.current = setInterval(() => {
      setUndoTimer(prev => {
        if (prev <= 1) {
          clearInterval(undoIntervalRef.current);
          setUndoId(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleUndo = async () => {
    if (!undoId) return;
    try {
      const res = await fetch(`${API_BASE}/messages/${undoId}/undo`, { method: 'POST' });
      if (res.ok) {
        clearInterval(undoIntervalRef.current);
        setUndoId(null);
        loadMessages();
      }
    } catch (err) {
      console.error("Undo failed:", err);
    }
  };
  
  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    navigate('/admin/login');
  };
  
  const pieData = [
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'Approved', value: stats.approved, color: '#10b981' },
    { name: 'Rejected', value: stats.rejected, color: '#ef4444' },
  ];
  
  const exportToExcel = () => {
    const dataToExport = filteredMessages.map(msg => ({
      "Source ID": msg.id,
      "Full Name": msg.fullName,
      "Mobile": msg.mobile,
      "Email": msg.email,
      "Intel Summary": msg.message,
      "Clearance Status": msg.status.toUpperCase(),
      "Submitted At": new Date(msg.submittedAt).toLocaleString(),
      "Email Dispatched": msg.email_sent ? "Yes" : "No",
      "Email Dispatch Time": msg.email_sent_at ? new Date(msg.email_sent_at).toLocaleString() : "N/A"
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Intel Data");
    XLSX.writeFile(workbook, "BharatKeVeer_Mission_Ledger.xlsx");
  };
  
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Undo Banner */}
      <AnimatePresence>
        {undoId && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] w-full max-w-md px-4"
          >
            <div className="bg-slate-900/80 backdrop-blur-xl border border-accent/30 p-4 rounded-2xl shadow-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                  <Undo2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-0.5">Tactical Revert</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">Window closes in {undoTimer}s</div>
                </div>
              </div>
              <Button 
                onClick={handleUndo} 
                className="h-10 px-6 rounded-xl bg-accent hover:bg-white text-navy font-black text-[10px] uppercase tracking-[0.2em] transition-all"
              >
                Abort Action
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Command Bar */}
      <div className="bg-slate-900/40 backdrop-blur-3xl border-b border-white/5 sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20 group hover:border-accent transition-all">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="text-white font-black text-xs uppercase tracking-[0.4em] leading-none mb-2">Comms Center <span className="text-accent underline decoration-accent/20 underline-offset-4">C2</span></h1>
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" />)}
                </div>
                <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Global Uplink: Optimal</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8 mr-8">
              <div className="text-right">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Last Sync</div>
                <div className="text-[10px] font-black text-white uppercase tracking-tighter">14:28:43 Zulu</div>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
            </div>
            <Button onClick={handleLogout} variant="ghost" className="h-12 px-8 border border-white/5 text-slate-400 hover:text-white hover:bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl group">
              <LogOut className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform" /> Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Tactical Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Reports', value: stats.total, icon: Activity, color: 'text-white', bg: 'bg-slate-900/40', accent: 'border-white/5' },
            { label: 'Awaiting Audit', value: stats.pending, icon: Clock, color: 'text-accent', bg: 'bg-accent/5', accent: 'border-accent/20' },
            { label: 'Clearance Granted', value: stats.approved, icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/5', accent: 'border-emerald-500/20' },
            { label: 'Denied Orders', value: stats.rejected, icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/5', accent: 'border-red-500/20' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`${stat.bg} ${stat.accent} p-10 rounded-[2.5rem] border backdrop-blur-xl group hover:-translate-y-1 transition-all duration-500 relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <stat.icon className="w-24 h-24" />
              </div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color} border border-white/5`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex gap-1">
                  {[1, 2].map(i => <div key={i} className="w-1 h-3 rounded-full bg-white/10" />)}
                </div>
              </div>
              <div className={`text-6xl font-black ${stat.color} tracking-tighter mb-2 relative z-10 leading-none`}>{stat.value}</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 relative z-10">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Intelligence Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card className="lg:col-span-2 bg-slate-900/40 border-white/5 overflow-hidden rounded-[3rem] backdrop-blur-2xl">
            <CardHeader className="p-10 border-b border-white/5 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-white font-black text-xl uppercase tracking-[0.2em]">Operational Analytics</CardTitle>
                <CardDescription className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Real-time Backend Data Stream</CardDescription>
              </div>
              <TrendingUp className="w-6 h-6 text-accent/20" />
            </CardHeader>
            <CardContent className="p-10 pt-16">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={pieData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: '900', fill: '#475569', letterSpacing: '0.1em' }} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                    contentStyle={{ borderRadius: '24px', backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
                    itemStyle={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  />
                  <Bar dataKey="value" radius={[12, 12, 12, 12]} barSize={80}>
                    {pieData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/40 border-white/5 overflow-hidden rounded-[3rem] backdrop-blur-2xl">
            <CardHeader className="p-10 border-b border-white/5">
              <CardTitle className="text-white font-black text-xl uppercase tracking-[0.2em]">Mission Split</CardTitle>
              <CardDescription className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Status Concentration</CardDescription>
            </CardHeader>
            <CardContent className="p-10 flex flex-col items-center">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-3 gap-6 w-full mt-10">
                {pieData.map((item: any) => (
                  <div key={item.name} className="text-center group cursor-pointer">
                    <div className="text-2xl font-black text-white group-hover:text-accent transition-colors">{item.value}</div>
                    <div className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-400 transition-colors">{item.name}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Intelligence Ledger (Table) */}
        <Card className="bg-slate-900/40 border-white/5 overflow-hidden rounded-[3rem] backdrop-blur-2xl shadow-2xl">
          <CardHeader className="p-10 bg-white/[0.02] border-b border-white/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <CardTitle className="text-white font-black text-3xl tracking-tighter uppercase italic">Mission Ledger</CardTitle>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <CardDescription className="text-slate-500 text-[10px] font-black uppercase tracking-widest leading-none">Live SQL Synchronization Active</CardDescription>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative group">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-accent transition-colors" />
                  <Input 
                    placeholder="Search Intel..." 
                    className="h-14 pl-14 pr-6 rounded-2xl bg-[#020617]/50 border-white/5 w-full md:w-80 font-black text-xs uppercase tracking-widest text-white focus:border-accent/40 focus:ring-0 transition-all placeholder-slate-700"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-14 w-44 rounded-2xl bg-[#020617]/50 border-white/5 font-black text-[10px] uppercase tracking-widest text-white focus:ring-0 focus:border-accent/40 transition-all">
                    <SelectValue placeholder="Status Filter" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/10 text-white">
                    <SelectItem value="all" className="uppercase font-black text-[9px]">All Intelligence</SelectItem>
                    <SelectItem value="pending" className="uppercase font-black text-[9px] text-accent">Pending Audit</SelectItem>
                    <SelectItem value="approved" className="uppercase font-black text-[9px] text-emerald-500">Live Cleared</SelectItem>
                    <SelectItem value="rejected" className="uppercase font-black text-[9px] text-red-500">Denied</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button 
                  onClick={exportToExcel}
                  className="h-14 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-black text-[10px] uppercase tracking-widest transition-all group"
                >
                  <Download className="w-4 h-4 mr-2 text-emerald-500 group-hover:-translate-y-1 transition-transform" />
                  Export Intel
                </Button>
              </div>
            </div>
          </CardHeader>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-white/[0.01]">
                <TableRow className="border-white/5">
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 h-20 pl-10">Source ID</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Intel Summary</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Clearance Status</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Transmission</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-right pr-10">Protocol</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence mode="popLayout">
                  {filteredMessages.map((msg, idx) => (
                    <motion.tr
                      key={msg.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <TableCell className="pl-10 py-8" onClick={() => setSelectedMessage(msg)}>
                        <div className="text-sm font-black text-white mb-2 group-hover:text-accent transition-colors">{msg.fullName}</div>
                        <div className="text-[9px] font-black text-slate-600 flex items-center gap-3 tracking-widest uppercase italic">
                          <Mail className="w-3 h-3" /> {msg.email}
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedMessage(msg)}>
                        <div className="max-w-md">
                          <p className="text-[10px] font-bold text-slate-500 line-clamp-2 leading-relaxed uppercase tracking-wider group-hover:text-slate-400">"{msg.message}"</p>
                        </div>
                      </TableCell>
                      <TableCell onClick={() => setSelectedMessage(msg)}>
                        <Badge className={`h-8 px-6 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border-none shadow-2xl ${
                          msg.status === 'approved' ? 'bg-emerald-500 text-slate-900' : 
                          msg.status === 'pending' ? 'bg-accent text-slate-900 animate-pulse' : 'bg-red-500 text-white'
                        }`}>
                          {msg.status}
                        </Badge>
                      </TableCell>
                      <TableCell onClick={() => setSelectedMessage(msg)}>
                        {msg.email_sent ? (
                          <div className="flex items-center gap-3 text-emerald-500">
                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Live Dispatch</span>
                          </div>
                        ) : msg.status === 'approved' ? (
                          <div className="flex items-center gap-3 text-slate-600">
                            <Clock className="w-4 h-4 animate-spin-slow" />
                            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Queue Sync</span>
                          </div>
                        ) : (
                          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-800">No Target</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right pr-10">
                        <div className="flex justify-end gap-3 p-1">
                          <motion.button 
                            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedMessage(msg)}
                            className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 hover:text-white transition-all border border-white/5"
                          >
                            <Eye className="w-5 h-5" />
                          </motion.button>
                          {msg.status === 'pending' && (
                            <>
                              <motion.button 
                                whileHover={{ scale: 1.1, backgroundColor: 'rgba(16,185,129,0.2)' }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => initiateStatusUpdate(msg.id, 'approved')}
                                className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20"
                              >
                                <CheckCircle className="w-5 h-5" />
                              </motion.button>
                              <motion.button 
                                whileHover={{ scale: 1.1, backgroundColor: 'rgba(239,68,68,0.2)' }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => initiateStatusUpdate(msg.id, 'rejected')}
                                className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20"
                              >
                                <XCircle className="w-5 h-5" />
                              </motion.button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Intel Detail Modal */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl rounded-[3rem] p-0 overflow-hidden border border-white/10 shadow-[0_64px_128px_-16px_rgba(0,0,0,0.8)] bg-slate-900">
          <div className="bg-navy p-12 text-white relative border-b border-white/5">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-emerald-500" />
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">Subject Decryption v4.2</div>
            <h2 className="text-5xl font-black tracking-tighter uppercase italic leading-none">{selectedMessage?.fullName}</h2>
          </div>
          <div className="p-12 space-y-10">
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-3">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Communication Channel</div>
                <div className="text-sm font-black text-white italic tracking-tighter">{selectedMessage?.email}</div>
              </div>
              <div className="space-y-3">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Frequency Identifier</div>
                <div className="text-sm font-black text-white tracking-tighter">+91 {selectedMessage?.mobile}</div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Transmitted Intelligence</div>
              <div className="p-10 rounded-[2.5rem] bg-[#020617] text-slate-400 font-bold italic text-xl leading-relaxed border border-white/5 relative group">
                <div className="absolute top-4 right-6 opacity-10 font-black text-xs uppercase tracking-[0.5em] group-hover:opacity-20 transition-opacity">Report Ref: {selectedMessage?.id}</div>
                "{selectedMessage?.message}"
              </div>
            </div>
            {selectedMessage?.status === 'pending' && (
              <div className="flex gap-4 pt-4">
                <Button onClick={() => { initiateStatusUpdate(selectedMessage.id, 'approved'); setSelectedMessage(null); }} className="flex-1 h-20 rounded-2xl bg-emerald-500 text-slate-900 font-black uppercase tracking-[0.2em] hover:bg-white transition-all text-xs">
                  Grant Clearance
                </Button>
                <Button onClick={() => { initiateStatusUpdate(selectedMessage.id, 'rejected'); setSelectedMessage(null); }} variant="outline" className="flex-1 h-20 rounded-2xl border-red-500/20 text-red-500 font-black uppercase tracking-[0.2em] hover:bg-red-500 hover:text-white transition-all text-xs">
                  Deny Protocol
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Protocol Confirmation Modal */}
      <Dialog open={!!confirmAction} onOpenChange={() => setConfirmAction(null)}>
        <DialogContent className="max-w-md rounded-[3rem] p-12 border border-white/10 shadow-3xl bg-slate-900 text-center">
          <div className="flex flex-col items-center">
            <motion.div 
              animate={{ scale: [0.9, 1.1, 1], rotate: [0, 5, -5, 0] }}
              className={`w-24 h-24 rounded-[2rem] mb-10 flex items-center justify-center ${confirmAction?.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.2)]' : 'bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.2)]'}`}
            >
              <AlertTriangle className="w-10 h-10" />
            </motion.div>
            <DialogHeader className="mb-10">
              <DialogTitle className="text-3xl font-black text-white uppercase italic tracking-tighter text-center leading-none">
                {confirmAction?.status === 'approved' ? 'Execute Approval?' : 'Initiate Rejection?'}
              </DialogTitle>
              <DialogDescription className="text-slate-500 font-bold uppercase tracking-widest text-[9px] text-center mt-4 px-6 leading-relaxed">
                {confirmAction?.status === 'approved' 
                  ? 'Confirming this clearance will initiate the automated email dispatch sequence to frontline commands.' 
                  : 'Rejecting this intelligence will terminate the transmission protocol and log the denial.'}
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-4 w-full">
              <Button 
                variant="ghost" 
                onClick={() => setConfirmAction(null)}
                className="flex-1 h-14 rounded-2xl border border-white/5 text-slate-500 font-black uppercase tracking-widest text-[9px] hover:bg-white/5 hover:text-white"
              >
                Abort
              </Button>
              <Button 
                onClick={handleStatusUpdate}
                className={`flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-[9px] ${confirmAction?.status === 'approved' ? 'bg-emerald-500 text-slate-900 hover:bg-white' : 'bg-red-500 hover:bg-white hover:text-slate-900 text-white'}`}
              >
                Confirm Dispatch
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

