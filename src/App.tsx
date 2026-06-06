/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OptimizationFlags } from './types';
import DashboardSandbox from './components/DashboardSandbox';
import NextVsQF from './components/NextVsQF';
import CodeViewer from './components/CodeViewer';
import DocReference from './components/DocReference';
import TaskBoardConverter from './components/TaskBoardConverter';
import {
  Sliders,
  Cpu,
  FileCode,
  BookOpen,
  Network,
  Clock,
  Layers,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'battleground' | 'converter' | 'code' | 'docs'>('sandbox');
  const [currentTime, setCurrentTime] = useState<string>('');
  
  // Manage sandbox selections so they can populate the workspace Code Viewer in real-time
  const [sandboxConfig, setSandboxConfig] = useState({
    currentPath: '/',
    refreshInterval: 200,
    metricType: 'financial' as 'financial' | 'telemetry' | 'traffic',
    isWorkerEnabled: true,
  });

  const [optimizationFlags, setOptimizationFlags] = useState<OptimizationFlags>({
    workerChart: true,
    progressiveHydration: true,
    virtualScroll: true,
    stateZustand: true,
    assetPreload: false,
  });

  // Tick the real-time clock to align with live system stream tracking
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace('T', ' ').substr(0, 19) + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSandboxState = (state: typeof sandboxConfig) => {
    setSandboxConfig(state);
  };

  const tabsInfo = [
    { id: 'sandbox', label: 'Interactive Sandbox', icon: Sliders, desc: 'Configure widgets, streams, paths & inspect live layout DOM cycles.' },
    { id: 'battleground', label: 'Speed Battleground', icon: Cpu, desc: 'Real-time animated Next.js side-by-side painting race.' },
    { id: 'converter', label: 'TaskBoard Converter', icon: Network, desc: 'Compile the reference application into high-performance web binaries.' },
    { id: 'code', label: 'Workspace Code Viewer', icon: FileCode, desc: 'Inspect compiling React components matching your live sandbox layout.' },
    { id: 'docs', label: 'Guides & QF API Doc', icon: BookOpen, desc: 'Explore file routing, high frequency loaders, worker offloads & CLI commands.' },
  ] as const;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans antialiased selection:bg-cyan-500/25 selection:text-cyan-400 border-8 border-[#1a1a1a]">
      
      {/* 1. Global Navigation Workspace Header */}
      <header className="bg-[#050505] border-b border-white/10 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo Branding Pairings */}
          <div className="flex items-center gap-3">
            <div className="text-2xl font-black tracking-tighter italic text-white uppercase shrink-0">
              QUICK-FRAME
            </div>
            <div className="text-white/30 text-3xs tracking-widest uppercase font-mono hidden sm:block">
              BUILD STUDIO
            </div>
            <div className="px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest text-[#a855f7] bg-[#a855f7]/10">
              v2.4.0-stable
            </div>
          </div>

          {/* Clean system clock status dashboard card */}
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2 bg-[#0a0a0a] border border-white/10 rounded-lg p-2 px-3.5 font-mono text-xs text-white/80 shadow-inner">
              <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="font-bold">{currentTime || 'SYNCHRONIZING...'}</span>
            </div>

            <div className="flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-lg p-2 px-3.5 font-mono text-3xs text-[#10b981] shrink-0 font-bold uppercase tracking-wider animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
              CLUSTER HEARTBEAT OK
            </div>
          </div>

        </div>
      </header>

      {/* 2. Top Banner Statistics overview */}
      <section className="bg-black/60 text-white border-b border-white/10 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between text-2xs font-mono gap-3">
          <div className="flex flex-wrap items-center gap-3 text-white/50">
            <span className="text-white font-bold uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded border border-white/10 text-[9px]">
              Framework State
            </span>
            <span>Compiled Routes: <strong className="text-cyan-400 font-bold">3</strong></span>
            <span className="text-white/20">|</span>
            <span>Optimized Bundle Payload: <strong className="text-purple-400 font-bold">~3.4 KB</strong></span>
            <span className="text-white/20">|</span>
            <span>Worker Bypass Strategy: <strong className="text-teal-400 font-bold">Active Threads</strong></span>
          </div>

          <div className="flex items-center gap-2 text-cyan-400 font-bold tracking-wider uppercase text-[10px]">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Targeting sub-10ms route hydrations natively.</span>
          </div>
        </div>
      </section>

      {/* 3. Primary Content Grid Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Tab switcher options bar */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 bg-[#0a0a0a] p-2 rounded-xl border border-white/10 shadow-lg">
          {tabsInfo.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`text-left p-4 rounded-lg border transition-all relative overflow-hidden group cursor-pointer ${
                  isActive
                    ? 'bg-white text-black border-white font-black shadow-2xl'
                    : 'bg-[#050505] border-white/5 text-white/60 hover:text-white hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-md shrink-0 ${isActive ? 'bg-black text-white' : 'bg-white/5 text-white/70 group-hover:bg-white/10'}`}>
                    <TabIcon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-black leading-none tracking-widest uppercase font-mono">
                    {tab.label}
                  </span>
                </div>
                <p className={`text-[10px] mt-2 leading-snug line-clamp-1 ${isActive ? 'text-black/70' : 'text-white/40'}`}>
                  {tab.desc}
                </p>
                
                {/* Visual glow indicator for active tabs */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-cyan-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Route View container with animations */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              {activeTab === 'sandbox' && (
                <DashboardSandbox
                  onStateChange={handleSandboxState}
                  optimizationFlags={optimizationFlags}
                  setOptimizationFlags={setOptimizationFlags}
                />
              )}

              {activeTab === 'battleground' && <NextVsQF />}

              {activeTab === 'converter' && <TaskBoardConverter />}

              {activeTab === 'code' && (
                <CodeViewer
                  currentPathValue={sandboxConfig.currentPath}
                  refreshRate={sandboxConfig.refreshInterval}
                  selectedMetricType={sandboxConfig.metricType}
                  isWorkerEnabled={sandboxConfig.isWorkerEnabled}
                />
              )}

              {activeTab === 'docs' && <DocReference />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* 4. Layout Footer branding stats */}
      <footer className="bg-[#050505] border-t border-white/10 mt-16 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white uppercase tracking-wider">Quick-frame v1.2 Release Candidate</span>
            <span>•</span>
            <span>Brotli optimized bundles enabled natively</span>
          </div>
          <div>
            <span>Platform Cloud Run ID: CQ675S4OBCYF7PKL5WRVU2</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
