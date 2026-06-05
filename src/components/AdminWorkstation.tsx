import React, { useState } from 'react';
import { Lock, Unlock, ArrowLeft, ShieldAlert, Terminal, Activity, CheckCircle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BrandMediaKit from './BrandMediaKit';

interface AdminWorkstationProps {
  onClose: () => void;
}

export default function AdminWorkstation({ onClose }: AdminWorkstationProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const correctPasscode = 'aloine2026';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode) return;

    setLoading(true);
    setErrorMsg(null);

    // Minor simulated decryption lag for incredible high-fidelity cinematic pacing
    setTimeout(() => {
      setLoading(false);
      if (passcode.trim() === correctPasscode) {
        setIsAuthenticated(true);
      } else {
        setErrorMsg('SECURE_CORE: ACCESS_DENIED. Invalid administrative signature token.');
      }
    }, 850);
  };

  const handleQuickBypass = () => {
    setPasscode(correctPasscode);
  };

  return (
    <div className="fixed inset-0 bg-[#070F0D] text-slate-100 z-50 overflow-y-auto flex flex-col font-sans">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 bg-[#0C1916] border-b border-[#26A69A]/20 px-6 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26A69A]/10 border border-[#26A69A]/30">
            <Terminal className="w-5 h-5 text-[#26A69A]" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-mono tracking-widest text-[#26A69A] font-bold block">
              SECURE DEPLOYMENT
            </span>
            <span className="text-sm font-extrabold tracking-tight text-white font-sans">
              Aloine Workspace Workstation
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 border border-[#26A69A]/30 hover:bg-[#26A69A]/10 text-xs font-mono font-bold tracking-wider uppercase text-[#26A69A] rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Exit Workstation
        </button>
      </header>

      {/* WORKSPACE CENTRAL HUB */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 lg:p-12 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            
            // GATEWAY LOGIN PORTAL
            <motion.div
              key="auth-gate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-md w-full mx-auto bg-[#0C1916] border border-[#26A69A]/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
              {/* Abstract decorative layout lines */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#26A69A]/5 rounded-bl-full pointer-events-none" />
              
              <div className="text-center space-y-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 mx-auto">
                  <ShieldAlert className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Administrative Gateway Required
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This section contains proprietary brand guidelines, high-fidelity source assets, and system control layers isolated from public directories.
                  </p>
                </div>

                {/* Secret Key Form */}
                <form onSubmit={handleLogin} className="space-y-4 text-left">
                  <div className="space-y-1.5 focus-within:text-[#26A69A] transition-colors">
                    <label className="text-[10px] font-mono tracking-wider text-slate-400 font-bold block uppercase">
                      ENTER WORKSPACE SECURITY KEY
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        disabled={loading}
                        className="w-full bg-[#070F0D] border border-slate-700/50 focus:border-[#26A69A] rounded-xl px-4 py-3.5 text-sm tracking-widest text-[#26A69A] placeholder-slate-600 focus:outline-none transition-colors"
                        required
                        autoFocus
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {loading ? (
                          <div className="h-4 w-4 border-2 border-t-transparent border-[#26A69A] animate-spin rounded-full" />
                        ) : (
                          <Lock className="w-4 h-4 text-slate-500" />
                        )}
                      </div>
                    </div>
                  </div>

                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] font-mono text-red-400 bg-red-400/5 p-3 rounded-lg border border-red-500/10"
                    >
                      {errorMsg}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#004D40] hover:bg-emerald-850 text-white font-sans text-xs font-bold py-3.5 rounded-xl cursor-pointer transition-all hover:translate-y-[-1px] shadow-lg flex items-center justify-center gap-1.5"
                  >
                    Authenticate Console Key
                  </button>
                </form>

                {/* Helpful Autocomplete Demo Info (Keeps implementation easy to test out) */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Signed: <strong className="text-[#26A69A] select-all font-bold">Aloine Management</strong></span>
                  <button 
                    className="text-[#26A69A] hover:underline cursor-pointer font-bold uppercase text-[9px]"
                  >
                    
                  </button>
                </div>
              </div>
            </motion.div>

          ) : (
            
            // PRIVATE ADMIN HUB & MEDIA GRAPHICS CONTROLLER
            <motion.div
              key="private-console"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="space-y-8"
            >
              {/* Dynamic Status / Decryption Dashboard Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 select-none">
                
                <div className="bg-[#0C1916] border border-[#26A69A]/15 p-4 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Activity className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono block text-slate-400 font-bold uppercase">CONSOLE HEARTBEAT</span>
                    <span className="text-xs font-extrabold text-white block">ONLINE // SECURE_SOCKETS</span>
                  </div>
                </div>

                <div className="bg-[#0C1916] border border-[#26A69A]/15 p-4 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#26A69A]/15 text-[#26A69A] shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono block text-slate-400 font-bold uppercase">SECURITY STATE</span>
                    <span className="text-xs font-extrabold text-white block">LEVEL_3 ROOT CREDENTIALED</span>
                  </div>
                </div>

                <div className="bg-[#0C1916] border border-[#26A69A]/15 p-4 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#26A69A]/15 text-[#26A69A] shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono block text-slate-400 font-bold uppercase">LEDGER CDNs</span>
                    <span className="text-xs font-extrabold text-white block">COMPILED PNG/SVG ASSETS</span>
                  </div>
                </div>

                <div className="bg-[#0C1916] border border-[#26A69A]/15 p-4 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400 shrink-0">
                    <Unlock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono block text-slate-400 font-bold uppercase">CURRENT LOCK</span>
                    <span className="text-xs font-extrabold text-orange-450 block">BYPASSED FOR SYSTEM ADMIN</span>
                  </div>
                </div>

              </div>

              {/* Exclusive Graphics Generator Container */}
              <div className="bg-white text-brand-teal rounded-3xl p-1 shadow-2xl relative">
                {/* Visual marker inside light area */}
                <div className="absolute top-4 left-6 px-3.5 py-1.5 bg-brand-teal h-6 flex items-center rounded-lg text-white font-mono text-[9px] font-extrabold tracking-widest uppercase select-none">
                  ADMIN SECURITY PRIVILEGES ENABLED
                </div>
                <div className="pt-6">
                  <BrandMediaKit />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer system details */}
      <footer className="bg-[#0C1916]/80 px-6 py-4 border-t border-[#26A69A]/15 text-center text-[10px] font-mono text-slate-500 font-semibold select-none flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>ALOINE TECHNOLOGIES PRIVATE ADMINISTRATION LEDGER v2.4.9</span>
        <span>CONNECTED IP: 127.0.0.1 (SANDBOX SECURE TERMINAL)</span>
      </footer>
    </div>
  );
}
