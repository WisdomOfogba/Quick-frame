import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MetricStream } from '../types';
import { TrendingUp, Cpu, Users, BarChart3, HelpCircle } from 'lucide-react';

interface ChartWrapperProps {
  data: MetricStream[];
  metricKey: 'revenue' | 'users' | 'cpu' | 'ram' | 'requests';
  title: string;
  isWorkerEnabled: boolean;
  refreshInterval: number;
}

export default function ChartWrapper({
  data,
  metricKey,
  title,
  isWorkerEnabled,
  refreshInterval,
}: ChartWrapperProps) {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: number; label: string } | null>(null);

  // Derive mini-dashboard style configuration
  const config = useMemo(() => {
    switch (metricKey) {
      case 'revenue':
        return {
          color: '#10B981', // emerald
          fillColor: 'rgba(16, 185, 129, 0.08)',
          label: 'Revenue Tracker',
          icon: TrendingUp,
          unit: '$',
          suffix: 'k/s',
        };
      case 'users':
        return {
          color: '#6366F1', // indigo
          fillColor: 'rgba(99, 102, 241, 0.08)',
          label: 'Concurrent Active Users',
          icon: Users,
          unit: '',
          suffix: ' active',
        };
      case 'cpu':
        return {
          color: '#EF4444', // red
          fillColor: 'rgba(239, 68, 68, 0.08)',
          label: 'System CPU Load',
          icon: Cpu,
          unit: '',
          suffix: '%',
        };
      case 'requests':
        return {
          color: '#F59E0B', // amber
          fillColor: 'rgba(245, 158, 11, 0.08)',
          label: 'Load Balancer Throughput',
          icon: BarChart3,
          unit: '',
          suffix: ' req/s',
        };
      default:
        return {
          color: '#3B82F6', // blue
          fillColor: 'rgba(59, 130, 246, 0.08)',
          label: 'Memory Footprint',
          icon: HelpCircle,
          unit: '',
          suffix: 'MB',
        };
    }
  }, [metricKey]);

  // Compute SVG Points based on canvas size
  const svgWidth = 500;
  const svgHeight = 160;
  const padding = 20;

  const chartBounds = useMemo(() => {
    if (data.length === 0) return { points: '', areaPoints: '', rawPoints: [] };

    const vals = data.map((d) => d[metricKey]);
    const minVal = Math.min(...vals) * 0.95;
    const maxVal = Math.max(...vals) * 1.05 || 1;
    const valRange = maxVal - minVal;

    const rawPoints = data.map((d, index) => {
      const x = padding + (index / (data.length - 1)) * (svgWidth - padding * 2 || 1);
      const relativeY = valRange > 0 ? (d[metricKey] - minVal) / valRange : 0.5;
      const y = svgHeight - padding - relativeY * (svgHeight - padding * 2);
      return { x, y, val: d[metricKey], label: d.timestamp };
    });

    const pointsStr = rawPoints.map((p) => `${p.x},${p.y}`).join(' ');
    const areaPointsStr = `${padding},${svgHeight - padding} ${pointsStr} ${svgWidth - padding},${svgHeight - padding}`;

    return { points: pointsStr, areaPoints: areaPointsStr, rawPoints };
  }, [data, metricKey, svgWidth, svgHeight, padding]);

  const Icon = config.icon;

  // Let's compute average and peak
  const { avg, peak } = useMemo(() => {
    if (data.length === 0) return { avg: 0, peak: 0 };
    const vals = data.map((d) => d[metricKey]);
    return {
      avg: Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10,
      peak: Math.round(Math.max(...vals) * 10) / 10,
    };
  }, [data, metricKey]);

  return (
    <div className="bg-black rounded-lg border border-white/10 overflow-hidden flex flex-col h-full">
      <div className="p-4 flex items-center justify-between border-b border-white/10 bg-black">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded"
            style={{ backgroundColor: `${config.color}22`, color: config.color }}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">{title}</h4>
            <p className="text-3xs text-white/40 font-mono">
              qf://app/components/charts/{metricKey}.qfc
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isWorkerEnabled ? (
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-3xs font-mono font-bold border border-emerald-500/20 uppercase tracking-widest animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              WORKER ACTIVE
            </span>
          ) : (
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-3xs font-mono font-bold border border-amber-500/20 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              MAIN LOOP
            </span>
          )}
          <span className="text-3xs font-mono font-bold px-2 py-0.5 bg-white/5 border border-white/10 rounded text-white/70 uppercase">
            {refreshInterval}ms
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        {/* Metric Values Summary Header */}
        <div className="grid grid-cols-3 gap-2 mb-2 p-2 bg-white/5 border border-white/10 rounded">
          <div>
            <p className="text-3xs text-white/50 font-mono uppercase font-bold tracking-wider">Current</p>
            <p className="text-sm font-black text-white font-mono mt-0.5" style={{ color: config.color }}>
              {config.unit}
              {data[data.length - 1]?.[metricKey]?.toLocaleString() || '0'}
              {config.suffix}
            </p>
          </div>
          <div>
            <p className="text-3xs text-white/50 font-mono uppercase font-bold tracking-wider">Average</p>
            <p className="text-xs font-bold text-white/80 font-mono mt-0.5">
              {config.unit}
              {avg.toLocaleString()}
              {config.suffix}
            </p>
          </div>
          <div>
            <p className="text-3xs text-white/50 font-mono uppercase font-bold tracking-wider">Peak</p>
            <p className="text-xs font-bold text-white/80 font-mono mt-0.5">
              {config.unit}
              {peak.toLocaleString()}
              {config.suffix}
            </p>
          </div>
        </div>

        {/* The SVG Chart Body */}
        <div className="relative flex-1 min-h-[140px] flex items-center justify-center">
          {data.length < 2 ? (
            <div className="text-center p-4">
              <div className="w-6 h-6 border-2 border-white/10 border-t-cyan-400 rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-2xs text-white/40 font-mono uppercase font-bold tracking-wider">Hydrating stream metrics...</p>
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full"
              onMouseLeave={() => setHoveredPoint(null)}
            >
               <defs>
                <linearGradient id={`grad-${metricKey}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={config.color} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={config.color} stopOpacity={0.05} />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0.25, 0.5, 0.75].map((ratio, idx) => (
                <line
                  key={idx}
                  x1={padding}
                  y1={padding + ratio * (svgHeight - padding * 2)}
                  x2={svgWidth - padding}
                  y2={padding + ratio * (svgHeight - padding * 2)}
                  stroke="#222222"
                  strokeWidth="0.5"
                  strokeDasharray="4 2"
                />
              ))}

              {/* Area Shading */}
              <path
                d={chartBounds.areaPoints}
                fill={`url(#grad-${metricKey})`}
                className="transition-all duration-300 ease-out"
              />

              {/* Line Stroke */}
              <path
                d={chartBounds.points}
                fill="none"
                stroke={config.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-300 ease-out"
              />

              {/* Data points & Hover Areas */}
              {chartBounds.rawPoints.map((pt, idx) => (
                <g key={idx}>
                  {/* Subtle point overlay on hover or endpoint */}
                  {(hoveredPoint?.label === pt.label || idx === chartBounds.rawPoints.length - 1) && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#FFFFFF"
                      stroke={config.color}
                      strokeWidth="2.5"
                      className="transition-all duration-100"
                    />
                  )}

                  {/* Wide transparent interactive hover column */}
                  <rect
                    x={pt.x - (svgWidth / (data.length * 2))}
                    y={padding}
                    width={svgWidth / data.length}
                    height={svgHeight - padding * 2}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() =>
                      setHoveredPoint({ x: pt.x, y: pt.y, val: pt.val, label: pt.label })
                    }
                  />
                </g>
              ))}
            </svg>
          )}

          {/* Interactive Tooltip HUD */}
          <AnimatePresence>
            {hoveredPoint && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 5 }}
                className="absolute bg-[#111111] text-white p-2 text-2xs rounded border border-white/20 pointer-events-none flex flex-col gap-0.5 font-mono z-30 shadow-2xl"
                style={{
                  left: `${(hoveredPoint.x / svgWidth) * 90}%`,
                  top: `${Math.max(10, (hoveredPoint.y / svgHeight) * 90 - 45)}%`,
                }}
              >
                <span className="text-white/40 text-3xs font-bold uppercase">{hoveredPoint.label}</span>
                <span className="font-black text-cyan-400">
                  {config.unit}
                  {hoveredPoint.val.toLocaleString()}
                  {config.suffix}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer info showing standard lightweight framework logs */}
        <div className="mt-3 flex items-center justify-between text-3xs font-mono text-white/30 border-t border-white/10 pt-2 bg-transparent">
          <span>QFT-OPTIMIZED ENGINE</span>
          <span className="text-teal-400 font-extrabold uppercase tracking-wider">
            {isWorkerEnabled ? 'THREAD BYPASS ACTIVE' : 'GC OVERHEAD WARNING'}
          </span>
        </div>
      </div>
    </div>
  );
}
