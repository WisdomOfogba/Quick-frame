import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, ShieldCheck, AlertTriangle, Cpu, Gauge, Weight } from 'lucide-react';

export default function NextVsQF() {
  const [testState, setTestState] = useState<'idle' | 'parsing' | 'hydrating' | 'painting' | 'completed'>('idle');
  const [qfProgress, setQfProgress] = useState(0);
  const [nextProgress, setNextProgress] = useState(0);
  const [activeLog, setActiveLog] = useState<string>('Press Launch Benchmark to begin real-time enterprise emulation.');

  // Animation cycle of the profile race
  useEffect(() => {
    if (testState === 'idle') {
      setQfProgress(0);
      setNextProgress(0);
      return;
    }

    if (testState === 'parsing') {
      setActiveLog('📡 Phase 1: Payload Transmission & Compilation parsing...');
      const interval = setInterval(() => {
        setQfProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 12; // Quick-frame loads extremely fast (4KB)
        });
        setNextProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 3; // Next.js is heavy (280KB)
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [testState]);

  // Monitor race progress to step into subsequent phases
  useEffect(() => {
    if (testState === 'parsing' && qfProgress >= 100) {
      setTestState('hydrating');
      setQfProgress(0);
      setActiveLog('⚡ Phase 2: Layout parsing & Stream Bridge hydration initialized...');
    }
  }, [qfProgress, testState]);

  useEffect(() => {
    if (testState === 'hydrating') {
      const interval = setInterval(() => {
        setQfProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 15; // Directly layout streaming (CLS 0.0)
        });
        setNextProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 2; // Next.js is parsing standard context trees
        });
      }, 70);

      return () => clearInterval(interval);
    }
  }, [testState]);

  useEffect(() => {
    if (testState === 'hydrating' && qfProgress >= 100) {
      setTestState('painting');
      setQfProgress(0);
      setActiveLog('🎨 Phase 3: Main thread rendering offloads & Paint Cycles stream...');
    }
  }, [qfProgress, testState]);

  useEffect(() => {
    if (testState === 'painting') {
      const interval = setInterval(() => {
        setQfProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 18; // Worker thread chart rendering
        });
        setNextProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 4; // Main thread CPU loop
        });
      }, 60);

      return () => clearInterval(interval);
    }
  }, [testState]);

  useEffect(() => {
    if (testState === 'painting' && nextProgress >= 100) {
      setTestState('completed');
      setActiveLog('🏆 Race Finished! Quick-frame reaches Time-to-Interactive in 0.28s (vs Next.js 1.45s).');
    }
  }, [nextProgress, testState]);

  const startBenchmark = () => {
    setQfProgress(0);
    setNextProgress(0);
    setTestState('parsing');
  };

  const resetBenchmark = () => {
    setTestState('idle');
    setActiveLog('Profiler idle. Standing by to run performance benchmarks.');
  };

  return (
    <div className="bg-[#0a0a0a] rounded-lg border border-white/10 p-5 flex flex-col gap-6 text-white text-sans">
      {/* Profiler description and header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/10 pb-5 gap-4">
        <div>
          <h3 className="font-sans font-black text-sm uppercase tracking-wider text-white">
            Next.js vs Quick-frame Speed Battleground
          </h3>
          <p className="text-2xs text-white/50 leading-normal max-w-xl font-sans font-medium mt-1">
            Watch a real-time layout rendering simulation! Most modern frameworks load unnecessary bundle libraries during initial page paint. Quick-frame bypasses this using **dynamic Worker thread pipelines** and **stream hydrating state engines**.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {testState === 'idle' || testState === 'completed' ? (
            <button
              onClick={startBenchmark}
              className="flex items-center gap-1.5 py-2 px-4 bg-white hover:bg-cyan-400 text-black rounded text-xs font-mono font-black uppercase tracking-wider cursor-pointer transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              Launch Race
            </button>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#a855f7]/10 border border-[#a855f7]/20 text-[#a855f7] text-2xs font-mono uppercase font-black rounded-md tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#a855f7] animate-ping"></span>
              Emulating...
            </div>
          )}

          <button
            onClick={resetBenchmark}
            className="flex items-center gap-1.5 py-2 px-3 bg-black border border-white/10 text-white/70 hover:text-white rounded text-xs font-mono uppercase tracking-wider cursor-pointer transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Log feed readout screen */}
      <div className="bg-black rounded border border-white/10 p-3 px-4 font-mono text-xs flex items-center justify-between shadow-inner">
        <span className="text-white/80 truncate max-w-[85%]">{activeLog}</span>
        <span className="text-cyan-400 font-extrabold uppercase text-[10px] bg-white/5 border border-white/10 px-2.5 py-0.5 rounded tracking-widest font-mono">
          {testState}
        </span>
      </div>

      {/* Animated tracks (race bars) */}
      <div className="space-y-4">
        {/* QuickFrame Track */}
        <div className="bg-[#050505] border border-white/10 rounded-lg p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase font-mono tracking-widest">
                ⚡ Quick-frame (enterprise)
              </span>
              <span className="text-3xs text-white/40 font-mono font-bold uppercase tracking-wider">Brotli direct compiler</span>
            </div>
            <span className="font-mono text-xs font-black text-emerald-400">
              {testState === 'completed'
                ? '0.28s'
                : testState === 'idle'
                ? '0.00s'
                : `${Math.round((qfProgress / 100) * 0.28 * 100) / 100}s`}
            </span>
          </div>

          <div className="h-4 bg-white/5 rounded-full overflow-hidden relative border border-white/10 shadow-inner">
            <motion.div
              className="h-full bg-linear-to-r from-emerald-500 to-teal-400 rounded-full"
              style={{
                width: testState === 'completed' ? '100%' : `${testState === 'idle' ? 0 : qfProgress}%`,
              }}
              transition={{ type: 'spring', stiffness: 85 }}
            />
          </div>
        </div>

        {/* Next.js Track */}
        <div className="bg-[#050505] border border-white/10 rounded-lg p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/20 text-white/80 text-[9px] font-black uppercase font-mono tracking-widest">
                📦 Next.js (general)
              </span>
              <span className="text-3xs text-white/40 font-mono font-bold uppercase tracking-wider">Standard server pack</span>
            </div>
            <span className="font-mono text-xs font-black text-amber-500">
              {testState === 'completed'
                ? '1.45s'
                : testState === 'idle'
                ? '0.00s'
                : `${Math.round((nextProgress / 100) * 1.45 * 100) / 100}s`}
            </span>
          </div>

          <div className="h-4 bg-white/5 rounded-full overflow-hidden relative border border-white/10 shadow-inner">
            <motion.div
              className="h-full bg-linear-to-r from-amber-500 to-orange-400 rounded-full"
              style={{
                width: testState === 'completed' ? '100%' : `${testState === 'idle' ? 0 : nextProgress}%`,
              }}
              transition={{ type: 'spring', stiffness: 35 }}
            />
          </div>
        </div>
      </div>

      {/* Comparative Matrix Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/10 pt-5">
        {/* Core bundle comparison */}
        <div className="bg-black border border-white/10 p-4 rounded relative flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-black text-white/50 uppercase tracking-widest flex items-center gap-1.5">
              <Weight className="w-4 h-4 text-white/30" /> Bundle script size
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black font-mono text-emerald-400">4 KB</span>
            <span className="text-3xs text-white/30 font-mono uppercase font-bold tracking-wider">vs 286 KB Next.js</span>
          </div>
          <p className="text-[10px] text-white/40 mt-3 font-medium leading-normal font-sans">
            Quick-frame purges layout libraries from pre-compiled assets. Your runtime only imports lightweight reactivity kernels.
          </p>
        </div>

        {/* TTI comparison */}
        <div className="bg-black border border-white/10 p-4 rounded relative flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-black text-white/50 uppercase tracking-widest flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-white/30" /> Time to interactive
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black font-mono text-emerald-400">0.28s</span>
            <span className="text-3xs text-white/30 font-mono uppercase font-bold tracking-wider">vs 1.45s Next.js</span>
          </div>
          <p className="text-[10px] text-white/40 mt-3 font-medium leading-normal font-sans">
            Streamlined hydrates boot widgets chronologically. Page controls respond to cursor gestures instantly.
          </p>
        </div>

        {/* CPU usage comparison */}
        <div className="bg-black border border-white/10 p-4 rounded relative flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-black text-white/50 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-white/30" /> Main Thread Block
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black font-mono text-emerald-400">12ms</span>
            <span className="text-3xs text-white/30 font-mono uppercase font-bold tracking-wider">vs 240ms Next.js</span>
          </div>
          <p className="text-[10px] text-white/40 mt-3 font-medium leading-normal font-sans">
            Offloading data tables & canvas math directly to web workers eliminates layout rendering micro-stutters completely.
          </p>
        </div>
      </div>
    </div>
  );
}
