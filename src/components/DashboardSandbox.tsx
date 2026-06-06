import { useState, useEffect, useMemo, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MetricStream, OptimizationFlags } from '../types';
import ChartWrapper from './ChartWrapper';
import DataGridComponent from './DataGridComponent';
import {
  Activity,
  Maximize2,
  Sliders,
  Sparkles,
  Layers,
  Zap,
  Cpu,
  RefreshCw,
  HardDrive,
  Network
} from 'lucide-react';

interface DashboardSandboxProps {
  onStateChange: (state: {
    currentPath: string;
    refreshInterval: number;
    metricType: 'financial' | 'telemetry' | 'traffic';
    isWorkerEnabled: boolean;
  }) => void;
  optimizationFlags: OptimizationFlags;
  setOptimizationFlags: Dispatch<SetStateAction<OptimizationFlags>>;
}

export default function DashboardSandbox({
  onStateChange,
  optimizationFlags,
  setOptimizationFlags,
}: DashboardSandboxProps) {
  const [currentPath, setCurrentPath] = useState('/');
  const [refreshInterval, setRefreshInterval] = useState(200); // ms
  const [metricType, setMetricType] = useState<'financial' | 'telemetry' | 'traffic'>('financial');
  const [streamData, setStreamData] = useState<MetricStream[]>([]);
  const [ticksCount, setTicksCount] = useState(0);

  // Synchronise state options back to parent code exporter/viewers
  useEffect(() => {
    onStateChange({
      currentPath,
      refreshInterval,
      metricType,
      isWorkerEnabled: optimizationFlags.workerChart,
    });
  }, [currentPath, refreshInterval, metricType, optimizationFlags.workerChart, onStateChange]);

  // Handle dynamic stream data updates based on configured refresh duration
  useEffect(() => {
    // Spin up initial pool of 12 metric streams to paint the chart immediately
    const initialPool: MetricStream[] = Array.from({ length: 15 }, (_, idx) => {
      const timeStr = new Date(Date.now() - (15 - idx) * 5000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      return {
        timestamp: timeStr,
        revenue: Math.round(500 + Math.random() * 200 + idx * 8),
        users: Math.round(1200 + Math.random() * 400),
        cpu: Math.round(15 + Math.random() * 45),
        ram: Math.round(62 + Math.random() * 12),
        loadTime: Math.round(4 + Math.random() * 6),
        requests: Math.round(250 + Math.cos(idx) * 80),
      };
    });
    setStreamData(initialPool);

    const interval = setInterval(() => {
      setStreamData((prev) => {
        const nextTime = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        // Compute new realistic data nodes according to metric type fluctuations
        const lastNode = prev[prev.length - 1] || initialPool[0];
        const multiplier = metricType === 'financial' ? 1.02 : metricType === 'telemetry' ? 0.98 : 1.0;

        const newNode: MetricStream = {
          timestamp: nextTime,
          revenue: Math.round(Math.max(100, lastNode.revenue + (Math.random() - 0.45) * 50 * multiplier)),
          users: Math.round(Math.max(500, lastNode.users + (Math.random() - 0.5) * 60)),
          cpu: Math.round(Math.max(5, Math.min(100, lastNode.cpu + (Math.random() - 0.5) * 12))),
          ram: Math.round(Math.max(20, Math.min(100, lastNode.ram + (Math.random() - 0.5) * 3))),
          loadTime: Math.round(Math.max(2, lastNode.loadTime + (Math.random() - 0.5) * 2)),
          requests: Math.round(Math.max(20, lastNode.requests + (Math.random() - 0.48) * 35)),
        };

        const list = [...prev.slice(1), newNode];
        return list;
      });
      setTicksCount((t) => t + 1);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [refreshInterval, metricType]);

  const toggleFlag = (key: keyof OptimizationFlags) => {
    setOptimizationFlags((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Pre-calculate aggregate metrics for the active view to display in real-time widgets
  const activeMetrics = useMemo(() => {
    if (streamData.length === 0) {
      return {
        primary: '0',
        sub: '0',
        format: '',
        title: 'Initial Streams Loading...',
        colorClass: 'text-neutral-600',
        activeIcon: Sparkles
      };
    }
    const latest = streamData[streamData.length - 1];
    
    if (metricType === 'financial') {
      return {
        primary: `$${latest.revenue.toLocaleString()}k/s`,
        sub: `+${Math.round(latest.revenue * 0.08)}% vs hr`,
        activeIcon: Sparkles,
        title: 'Streaming Sales Revenue',
        colorClass: 'text-emerald-600'
      };
    } else if (metricType === 'telemetry') {
      return {
        primary: `${latest.cpu}% CPU`,
        sub: `${latest.ram}% Memory cached`,
        activeIcon: Cpu,
        title: 'Cluster Node Resource Load',
        colorClass: 'text-rose-600'
      };
    } else {
      return {
        primary: `${latest.requests.toLocaleString()} req/s`,
        sub: `${latest.users.toLocaleString()} gateway listeners`,
        activeIcon: Network,
        title: 'Enterprise Traffic Load',
        colorClass: 'text-indigo-600'
      };
    }
  }, [streamData, metricType]);

  // Simulated metrics regarding layout health
  const telemetryHealth = useMemo(() => {
    const isOptimized = Object.values(optimizationFlags).filter(Boolean).length;
    // Base loads
    let cpuLoadVal = 32 - isOptimized * 5 + (ticksCount % 3);
    let domDepth = 642 - isOptimized * 80;
    let blockingOverhead = 24 - isOptimized * 4;

    if (!optimizationFlags.workerChart) {
      cpuLoadVal += 12;
      blockingOverhead += 40;
    }
    if (!optimizationFlags.virtualScroll) {
      domDepth += 450;
      cpuLoadVal += 18;
    }

    return {
      cpuLoad: Math.round(Math.max(2, cpuLoadVal)),
      domDepth: Math.round(domDepth),
      blockingMs: Math.round(Math.max(1, blockingOverhead)),
    };
  }, [optimizationFlags, ticksCount]);

  const renderedRoutes = [
    { path: '/', title: 'Main Core Overview' },
    { path: '/analytics', title: 'Data Analytics' },
    { path: '/infrastructure', title: 'System Trace Streams' },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
      {/* Dynamic Sandbox Layout Settings Container */}
      <div className="xl:col-span-1 bg-[#0a0a0a] border border-white/10 rounded-lg p-5 flex flex-col gap-6 h-fit text-white">
        <div>
          <span className="text-3xs tracking-widest uppercase font-black text-white/40 block mb-1 font-mono">
            Sandbox Controller
          </span>
          <h3 className="font-black text-sm text-white uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Control Panel
          </h3>
        </div>

        {/* 1. Metric Category selector */}
        <div className="space-y-2">
          <label className="text-3xs uppercase tracking-widest font-black text-white/50 block font-mono">
            Active Data Stream
          </label>
          <div className="flex flex-col gap-2 font-mono">
            {([
              { id: 'financial', label: 'FINANCIAL REVENUE' },
              { id: 'telemetry', label: 'CLOUD CPU LOAD' },
              { id: 'traffic', label: 'API THROUGHPUT' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setMetricType(opt.id)}
                className={`w-full text-left py-2.5 px-3 rounded text-2xs border transition-all flex items-center justify-between font-bold ${
                  metricType === opt.id
                    ? 'bg-white border-white text-black font-extrabold tracking-wider'
                    : 'bg-[#050505] border-white/10 text-white/60 hover:text-white hover:border-white/20'
                }`}
              >
                <span>{opt.label}</span>
                {metricType === opt.id && (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Frequency Refresh Slider */}
        <div className="space-y-3 font-mono">
          <div className="flex justify-between items-center">
            <span className="text-3xs uppercase tracking-widest font-black text-white/50">
              Refresh Interval
            </span>
            <span className="text-xs font-black text-cyan-400">{refreshInterval}ms</span>
          </div>
          <input
            type="range"
            min="100"
            max="1500"
            step="50"
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(Number(e.target.value))}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-hidden"
          />
          <div className="flex justify-between text-[9px] uppercase font-bold text-white/30">
            <span>MAX SPEED (100ms)</span>
            <span>STATIC (1.5s)</span>
          </div>
        </div>

        {/* 3. Real-Time Optimization flags / QuickFrame Feature Switches */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <span className="text-3xs uppercase tracking-widest font-black text-white/50 block font-mono">
            Optimizations
          </span>

          <div className="space-y-2">
            {[
              {
                id: 'workerChart',
                label: 'WEB WORKER CHARTS',
                desc: 'Offloads layouts from main loop.',
              },
              {
                id: 'virtualScroll',
                label: 'VIRTUAL TRACE GRID',
                desc: 'Limits active live DOM tree sizing.',
              },
              {
                id: 'progressiveHydration',
                label: 'CLS NULL PROG HYDRATION',
                desc: 'Phased visual components initialization.',
              },
              {
                id: 'stateZustand',
                label: 'COMPRESSED LOCAL STORAGE',
                desc: 'Bypasses standard context refreshes.',
              },
            ].map((flag) => {
              const active = optimizationFlags[flag.id as keyof OptimizationFlags];
              return (
                <button
                  key={flag.id}
                  onClick={() => toggleFlag(flag.id as keyof OptimizationFlags)}
                  className={`w-full text-left p-3 rounded border transition-all flex items-center gap-3 ${
                    active
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-[#050505] border-white/10 text-white/60 hover:text-white hover:border-white/25'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors font-mono ${
                      active ? 'bg-emerald-500 border-emerald-500 text-black font-black' : 'bg-transparent border-white/20'
                    }`}
                  >
                    {active && <span className="text-[10px]">✓</span>}
                  </div>
                  <div>
                    <p className="text-2xs font-bold leading-none uppercase tracking-wide font-mono">{flag.label}</p>
                    <p className="text-[9px] text-white/40 mt-1 leading-none font-sans font-medium">{flag.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Render Screen Workspace (The App Screen Simulation) */}
      <div className="xl:col-span-3 flex flex-col gap-6">
        
        {/* Real-time Simulator Layout Head Bar */}
        <div className="bg-[#050505] text-white p-4 rounded-lg border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-2xs">
            <div className="flex items-center gap-1.5 bg-white/5 p-1 px-2.5 rounded border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="font-bold text-white/50 uppercase">SANDBOX NODE:</span>
              <span className="text-white font-black">PORT 3000 (ONLINE)</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-white/30 font-bold font-sans">▸</span>
              <span className="text-white/50 font-bold uppercase tracking-wider text-3xs">Path:</span>
              <code className="bg-black p-0.5 px-2 rounded border border-white/10 text-cyan-400 font-extrabold uppercase text-3xs">
                {currentPath}
              </code>
            </div>
          </div>

          {/* Core route navigation links */}
          <div className="flex gap-1.5 font-mono">
            {renderedRoutes.map((route) => (
              <button
                key={route.path}
                onClick={() => setCurrentPath(route.path)}
                className={`py-1 px-3 rounded text-3xs uppercase font-extrabold tracking-wider transition-all border ${
                  currentPath === route.path
                    ? 'bg-white border-white text-black'
                    : 'bg-black text-white/50 border-white/5 hover:text-white hover:border-white/10'
                }`}
              >
                {route.path === '/' ? 'index' : route.path.substring(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Real-Time Live Performance HUD / Telemetry stats */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-lg p-5 grid grid-cols-1 md:grid-cols-4 gap-5 text-white">
          <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 pb-3 md:pb-0 pr-0 md:pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-cyan-400" /> Live Stream Ticks
            </span>
            <span className="text-lg font-black font-mono text-white mt-1.5 tracking-tight">{ticksCount} events</span>
            <p className="text-3xs text-white/30 font-mono uppercase font-bold mt-1">QF-Heartbeat Synced</p>
          </div>

          <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 pb-3 md:pb-0 pr-0 md:pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-purple-400" /> DOM Web Elements
            </span>
            <span className="text-lg font-black font-mono text-purple-400 mt-1.5 tracking-tight">{telemetryHealth.domDepth} nodes</span>
            <p className="text-3xs text-white/30 font-mono uppercase font-bold mt-1">
              {optimizationFlags.virtualScroll ? 'Bypassing idle scroll paint' : 'Direct DOM rendering loaded'}
            </p>
          </div>

          <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 pb-3 md:pb-0 pr-0 md:pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-red-400" /> Main Thread CPU
            </span>
            <span className="text-lg font-black font-mono text-white mt-1.5 tracking-tight">{telemetryHealth.cpuLoad}%</span>
            <p className="text-3xs text-white/30 font-mono uppercase font-bold mt-1">JS Main Heap overhead</p>
          </div>

          <div className="flex flex-col justify-between">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-emerald-400" /> Blocking Latency
            </span>
            <span className="text-lg font-black font-mono text-emerald-400 mt-1.5 tracking-tight">{telemetryHealth.blockingMs}ms</span>
            <p className="text-3xs text-white/30 font-mono uppercase font-bold mt-1">
              {optimizationFlags.workerChart ? 'Worker Bypass active' : 'UI Block Warning'}
            </p>
          </div>
        </div>

        {/* Dynamic Client Sandbox Simulator viewport Screen */}
        <div className="bg-[#050505] border border-white/10 rounded-lg p-5 relative min-h-[440px] overflow-hidden flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {/* Overview / Content Area Route switcher */}
            {currentPath === '/' && (
              <motion.div
                key="root"
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* 3 Core KPI dynamic metric cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-black border border-white/10 p-4 rounded relative overflow-hidden">
                    <span className="text-3xs uppercase tracking-widest font-black text-white/40 block font-mono">
                      {activeMetrics.title}
                    </span>
                    <h4 className={`text-base font-black font-mono mt-1.5 ${activeMetrics.colorClass.replace('-600', '-400')}`}>
                      {activeMetrics.primary}
                    </h4>
                    <span className="text-3xs px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white font-mono font-bold mt-2.5 inline-block uppercase tracking-wider">
                      {activeMetrics.sub}
                    </span>
                  </div>

                  <div className="bg-black border border-white/10 p-4 rounded relative overflow-hidden">
                    <span className="text-3xs uppercase tracking-widest font-black text-white/40 block font-mono flex items-center gap-1">
                      <HardDrive className="w-3.5 h-3.5 text-white/40" /> PARTITION HEALTH
                    </span>
                    <h4 className="text-base font-black font-mono text-cyan-400 mt-1.5">99.98% OK</h4>
                    <span className="text-3xs text-white/30 mt-2.5 block font-mono uppercase font-bold tracking-wider">15/15 Active parsed</span>
                  </div>

                  <div className="bg-black border border-white/10 p-4 rounded relative overflow-hidden">
                    <span className="text-3xs uppercase tracking-widest font-black text-white/40 block font-mono">
                      HYDRATOR STATE
                    </span>
                    <h4 className="text-base font-black font-mono text-purple-400 mt-1.5">QF-ACTIVE</h4>
                    <span className="text-3xs text-white/30 mt-2.5 block font-mono uppercase font-bold tracking-wider">Ticks every {refreshInterval}ms</span>
                  </div>
                </div>

                {/* Simulated Quick-frame graph */}
                <div className="flex-1 min-h-[220px]">
                  <ChartWrapper
                    data={streamData}
                    metricKey={
                      metricType === 'financial'
                        ? 'revenue'
                        : metricType === 'telemetry'
                        ? 'cpu'
                        : 'requests'
                    }
                    title={`${metricType.toUpperCase()} Stream (Interactive Area Trend)`}
                    isWorkerEnabled={optimizationFlags.workerChart}
                    refreshInterval={refreshInterval}
                  />
                </div>
              </motion.div>
            )}

            {currentPath === '/analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                className="space-y-5 flex-1 flex flex-col justify-between"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
                  <ChartWrapper
                    data={streamData}
                    metricKey="cpu"
                    title="System Node Cpu Overhead (Live)"
                    isWorkerEnabled={optimizationFlags.workerChart}
                    refreshInterval={refreshInterval}
                  />
                  <ChartWrapper
                    data={streamData}
                    metricKey="requests"
                    title="Dynamic Loadbalancer Network Volume"
                    isWorkerEnabled={optimizationFlags.workerChart}
                    refreshInterval={refreshInterval}
                  />
                </div>
              </motion.div>
            )}

            {currentPath === '/infrastructure' && (
              <motion.div
                key="infra"
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                className="flex-1"
              >
                <DataGridComponent isVirtualScrollEnabled={optimizationFlags.virtualScroll} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick-frame visual watermark placeholder inside client simulation */}
          <div className="mt-4 flex items-center justify-between text-3xs font-mono text-white/30 border-t border-white/10 pt-3 bg-transparent">
            <span>ENTERPRISE PORTAL REALTIME EMULATOR</span>
            <span className="text-cyan-400 font-extrabold uppercase tracking-widest">
              ✦ QUICK-FRAME ZERO LAG HYDRATION ENGINE active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
