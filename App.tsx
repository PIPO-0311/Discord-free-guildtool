import React, { useState, useEffect, useCallback } from 'react';
import { 
  Trophy,
  History,
  Trash2,
  Download,
  Terminal,
  Cpu,
  Zap,
  Activity,
  Layers,
  Search,
  Wifi,
  Radio,
  Share2,
  ShieldCheck,
  Shield,
  Settings
} from 'lucide-react';

interface HistoryItem {
  id: string;
  hash: number;
  rarity: string;
  timestamp: number;
}

const App: React.FC = () => {
  const [manualId, setManualId] = useState("");
  const [calcResult, setCalcResult] = useState<{hash: number, isTarget: boolean, rarity: string} | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const targets = [
    {min: 10, max: 19, label: "RARE (10-19)"},
    {min: 60, max: 99, label: "LEGENDARY (60-99)"},
    {min: 600, max: 699, label: "EPIC (600-699)"},
    {min: 1500, max: 1999, label: "MYTHIC (1500-1999)"}
  ];

  const calculateHash = useCallback((id: string) => {
    const trimmedId = id.trim();
    if (!trimmedId || isScanning) return;
    
    setIsScanning(true);
    setCalcResult(null);

    setTimeout(() => {
      const salt = "2025-02_skill_trees:";
      const key = salt + trimmedId;
      const modulo = 10000;
      
      let h1 = 0, c1 = 0xcc9e2d51, c2 = 0x1b873593;
      const bytes = new TextEncoder().encode(key);
      for (let i = 0; i < bytes.length - (bytes.length % 4); i += 4) {
          let k1 = (bytes[i] & 0xff) | ((bytes[i+1] & 0xff) << 8) | ((bytes[i+2] & 0xff) << 16) | ((bytes[i+3] & 0xff) << 24);
          k1 = Math.imul(k1, c1); k1 = (k1 << 15) | (k1 >>> 17); k1 = Math.imul(k1, c2);
          h1 ^= k1; h1 = (h1 << 13) | (h1 >>> 19); h1 = Math.imul(h1, 5) + 0xe6546b64;
      }
      let k1 = 0; const tail = bytes.length % 4; const offset = bytes.length - tail;
      if (tail >= 3) k1 ^= (bytes[offset + 2] & 0xff) << 16;
      if (tail >= 2) k1 ^= (bytes[offset + 1] & 0xff) << 8;
      if (tail >= 1) { k1 ^= (bytes[offset] & 0xff); k1 = Math.imul(k1, c1); k1 = (k1 << 15) | (k1 >>> 17); k1 = Math.imul(k1, c2); h1 ^= k1; }
      h1 ^= bytes.length; h1 ^= h1 >>> 16; h1 = Math.imul(h1, 0x85ebca6b); h1 ^= h1 >>> 13; h1 = Math.imul(h1, 0xc2b2ae35); h1 ^= h1 >>> 16;
      const hash = (h1 >>> 0) % modulo;
      
      const targetInfo = targets.find(r => hash >= r.min && hash <= r.max);
      const result = { hash, isTarget: !!targetInfo, rarity: targetInfo ? targetInfo.label : "COMMON" };
      
      setCalcResult(result);
      setIsScanning(false);
      
      const newItem: HistoryItem = { id: trimmedId, hash, rarity: result.rarity, timestamp: Date.now() };
      setHistory(prev => {
        const next = [newItem, ...prev].slice(0, 50);
        localStorage.setItem('id_history', JSON.stringify(next));
        return next;
      });
    }, 1200);
  }, [history, isScanning]);

  useEffect(() => {
    const saved = localStorage.getItem('id_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  return (
    <div className="min-h-screen bg-[#020202] text-[#d1d1d1] font-mono relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Background Decor */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none opacity-20"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.08),transparent_80%)] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto px-6 py-10 relative z-10 animate-in fade-in duration-1000">
        
        {/* Header Area */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-8 group">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-10 group-hover:opacity-30 transition-opacity"></div>
              {/* Left Top Floating Icon */}
              <div className="w-20 h-20 bg-black border-2 border-cyan-500/40 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)] animate-vertical-float">
                <Terminal className="text-cyan-400" size={40} />
              </div>
            </div>
            <div>
              <h1 className="text-5xl font-black tracking-tighter text-white">
                VOID<span className="text-cyan-500">.DECODER</span>
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-cyan-500 animate-pulse"></div>
                  <div className="w-1 h-1 bg-cyan-500/50 animate-pulse" style={{animationDelay:'0.2s'}}></div>
                </div>
                <span className="text-[10px] text-slate-600 uppercase font-black tracking-[0.4em]">Murmur3 Node Stable</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
             {/* Small Gears Area */}
             <div className="flex items-center gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
               <Settings className="text-cyan-900 animate-spin-slow" size={16} />
               <Cpu className="text-cyan-900 animate-spin-reverse-slow" size={20} />
               <Settings className="text-cyan-900 animate-spin-slow" size={14} />
             </div>
             
             <button className="px-8 py-4 bg-black border border-white/10 rounded-full hover:border-cyan-500/50 transition-all text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-slate-400 hover:text-cyan-400 group">
                <Download size={16} className="group-hover:animate-bounce" />
                GET_PAYLOAD.js
              </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-[#050505] border border-white/5 p-10 rounded-3xl shadow-2xl relative overflow-hidden group/main">
              <div className="absolute -top-10 -right-10 p-10 opacity-[0.03] group-hover/main:opacity-[0.08] transition-opacity duration-1000 pointer-events-none animate-spin-slow">
                <Cpu size={280} />
              </div>

              <div className="flex items-center gap-3 mb-12">
                <Zap size={18} className="text-cyan-500 animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-[0.5em] text-cyan-500/60">Sequence Injection Point</span>
              </div>

              <div className="space-y-10">
                {/* ID input and DECODE button row */}
                <div className="flex flex-col md:flex-row gap-4 items-stretch h-20">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      placeholder="ENTER GUILD ID SNOWFLAKE..." 
                      className="w-full h-full bg-black border-2 border-white/10 rounded-2xl px-8 text-cyan-400 font-mono text-2xl focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-900 shadow-inner"
                      value={manualId}
                      onChange={(e) => setManualId(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && calculateHash(manualId)}
                    />
                  </div>

                  <button 
                    onClick={() => calculateHash(manualId)}
                    disabled={isScanning || !manualId.trim()}
                    className={`px-12 h-full font-black uppercase text-base tracking-[0.5em] rounded-2xl transition-all border-2 whitespace-nowrap relative group/btn ${
                      isScanning || !manualId.trim() 
                      ? 'bg-slate-950 text-slate-800 border-white/5 cursor-not-allowed' 
                      : 'bg-cyan-500 border-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] hover:scale-[1.05] active:scale-[0.98]'
                    }`}
                  >
                    <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-0 group-hover/btn:opacity-60 transition-opacity rounded-2xl pointer-events-none"></div>
                    <span className="relative z-10">{isScanning ? 'WAIT...' : 'DECODE'}</span>
                  </button>
                </div>
              </div>

              {/* Result display */}
              <div className="mt-12 min-h-[320px] bg-black border border-white/5 rounded-3xl flex items-center justify-center p-10 relative overflow-hidden group/res">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.03),transparent)]"></div>
                
                {isScanning ? (
                  <div className="flex flex-col items-center gap-8">
                    <div className="flex gap-2.5 h-12 items-end">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-2.5 bg-cyan-500 animate-[bar_1.2s_infinite]" style={{height: '40%', animationDelay: `${i*0.1}s`}}></div>
                      ))}
                    </div>
                    <p className="text-[10px] text-cyan-500/40 uppercase tracking-[1em] font-black">Syncing Stream</p>
                  </div>
                ) : calcResult ? (
                  <div className="w-full flex flex-col md:flex-row items-center justify-between gap-12 animate-in zoom-in duration-500">
                    <div className="text-center md:text-left">
                      <span className="text-[10px] text-slate-700 font-black uppercase tracking-[0.4em] mb-2 block">Extraction Result</span>
                      <div className={`text-[130px] font-black font-mono leading-none tracking-tighter ${calcResult.isTarget ? 'text-cyan-400 drop-shadow-[0_0_50px_rgba(6,182,212,0.5)]' : 'text-slate-900'}`}>
                        #{calcResult.hash}
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      <div className={`px-10 py-4 rounded-full text-[12px] font-black tracking-[0.5em] border-2 transition-all ${calcResult.isTarget ? 'bg-cyan-500 border-cyan-300 text-black shadow-[0_0_30px_rgba(6,182,212,0.3)]' : 'border-slate-800 text-slate-800'}`}>
                        {calcResult.rarity}
                      </div>
                      {calcResult.isTarget ? (
                        <Trophy size={110} className="text-cyan-400 animate-float drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]" />
                      ) : (
                        <Layers size={110} className="text-slate-900 opacity-20" />
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center opacity-5 group-hover/res:opacity-10 transition-opacity">
                    <Search size={100} className="mx-auto mb-6 animate-float" />
                    <p className="text-[12px] uppercase font-black tracking-[1em]">ID Input Standby</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <MetricBox icon={<Wifi size={14}/>} label="Node Sync" value="99.9%" />
              <MetricBox icon={<Radio size={14}/>} label="Signal" value="STABLE" />
              <MetricBox icon={<Share2 size={14}/>} label="Traffic" value="SECURE" />
            </div>
          </div>

          {/* Capture Stream Sidebar */}
          <div className="lg:col-span-5 space-y-10">
            <div className="bg-[#050505] border border-white/5 rounded-3xl flex flex-col h-[560px] shadow-2xl relative overflow-hidden group/history">
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                <div className="flex items-center gap-4">
                  <History size={20} className="text-cyan-500" />
                  <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white">Capture Stream</h3>
                </div>
                <button 
                  onClick={() => { setHistory([]); localStorage.removeItem('id_history'); }} 
                  className="p-2 text-slate-800 hover:text-rose-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-5">
                    <Activity size={60} className="mb-6 animate-pulse" />
                    <p className="text-[10px] uppercase font-black tracking-widest text-center">Capture Stream Empty</p>
                  </div>
                ) : (
                  history.map((h, i) => (
                    <div key={i} className="flex justify-between items-center p-6 bg-black border border-white/5 rounded-2xl hover:border-cyan-500/30 transition-all hover:translate-x-1 group/item">
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] text-slate-800 font-mono truncate w-32">{h.id}</span>
                        <span className={`text-4xl font-black font-mono tracking-tighter ${h.rarity !== 'COMMON' ? 'text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'text-slate-800'}`}>
                          #{h.hash}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className={`text-[10px] px-3 py-1 rounded font-black mb-2 ${h.rarity !== 'COMMON' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-900 border border-white/5'}`}>
                          {h.rarity.split(' ')[0]}
                        </div>
                        <span className="text-[9px] text-slate-900 font-black uppercase">{new Date(h.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="p-8 bg-black border border-white/5 rounded-3xl group relative overflow-hidden">
               <div className="absolute top-2 right-2 opacity-10">
                 <Settings className="animate-spin-slow" size={40} />
               </div>
               <div className="flex items-center gap-3 mb-4 text-cyan-500">
                  <ShieldCheck size={18} />
                  <h4 className="text-[11px] font-black uppercase tracking-widest">Engine Info</h4>
               </div>
               <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                 Murmur3 32-bit Hashing Implementation. <br/>
                 Input: Discord Guild Snowflake ID <br/>
                 Seed: 0x0 | Result: Modulo 10k
               </p>
            </div>
          </div>
        </div>

        {/* Footer Signature */}
        <footer className="mt-40 pt-20 border-t border-white/5 flex flex-col items-center gap-16">
          <div className="flex gap-16 text-[10px] text-slate-800 font-black uppercase tracking-[0.5em]">
            <span>NODE_VOID_ALPHA</span>
            <span>RSA_PIPO_ENGINE</span>
          </div>

          <div className="group relative cursor-default">
            <div className="absolute inset-0 bg-cyan-500/5 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative px-20 py-10 bg-black border border-white/10 rounded-[30px] shadow-[0_0_60px_rgba(0,0,0,1)] overflow-hidden flex flex-col items-center gap-4 group-hover:border-cyan-500/40 transition-all duration-700">
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(6,182,212,0.02)_50%)] bg-[size:100%_4px] pointer-events-none"></div>
              <div className="flex items-center gap-4">
                <Settings size={14} className="text-slate-800 animate-spin-slow" />
                <span className="text-[9px] font-black uppercase tracking-[1.2em] text-slate-600 group-hover:text-cyan-500 transition-colors">SYSTEM_DEVELOPED_BY_PIPO</span>
                <Cpu size={14} className="text-slate-800 animate-spin-reverse-slow" />
              </div>
              <div className="relative text-center">
                <div className="text-[32px] font-black text-white tracking-[0.5em] leading-none mb-2">
                  MADE BY <span className="text-cyan-500">PIPO</span>
                </div>
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
              </div>
              <div className="flex gap-10 mt-2">
                <SignatureStat label="SYS" value="X-9" />
                <SignatureStat label="VER" value="1.2.5" />
                <SignatureStat label="AUTH" value="OK" />
              </div>
              <Shield className="absolute bottom-4 right-8 text-cyan-900 group-hover:text-cyan-500 transition-all duration-700 opacity-10 group-hover:opacity-100" size={24} />
            </div>
          </div>
          <p className="text-[10px] text-slate-900 font-black uppercase tracking-[0.8em] mb-20">ENCRYPTION GRANTED // BY_PIPO_STUDIO</p>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #111; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #222; }

        @keyframes bar {
          0%, 100% { height: 40%; opacity: 0.3; }
          50% { height: 100%; opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes vertical-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slow-spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-vertical-float { animation: vertical-float 4s ease-in-out infinite; }
        .animate-spin-slow { animation: slow-spin 20s linear infinite; }
        .animate-spin-reverse-slow { animation: slow-spin-reverse 15s linear infinite; }
      `}} />
    </div>
  );
};

const MetricBox: React.FC<{icon: React.ReactNode, label: string, value: string}> = ({icon, label, value}) => (
  <div className="bg-black border border-white/5 p-6 rounded-2xl flex items-center justify-between hover:border-cyan-500/20 transition-all">
    <div className="flex items-center gap-4">
      <div className="text-slate-800">{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">{label}</span>
    </div>
    <span className="text-[11px] font-black text-cyan-900">{value}</span>
  </div>
);

const SignatureStat: React.FC<{label: string, value: string}> = ({label, value}) => (
  <div className="flex flex-col items-center">
    <span className="text-[7px] font-black text-slate-800 uppercase mb-0.5 tracking-tighter">{label}</span>
    <span className="text-[10px] font-black text-slate-500 group-hover:text-cyan-400 transition-colors">{value}</span>
  </div>
);

export default App;