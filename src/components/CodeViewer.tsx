import { useState } from 'react';
import { Files, FileCode, Folder, FolderOpen, ChevronRight, Copy, Check } from 'lucide-react';

interface CodeFile {
  name: string;
  path: string;
  language: string;
  code: string;
}

interface CodeViewerProps {
  currentPathValue: string;
  refreshRate: number;
  selectedMetricType: string;
  isWorkerEnabled: boolean;
}

export default function CodeViewer({
  currentPathValue,
  refreshRate,
  selectedMetricType,
  isWorkerEnabled,
}: CodeViewerProps) {
  const [activeFileIndex, setActiveFileIndex] = useState(1); // Default to app/page.tsx
  const [copied, setCopied] = useState(false);

  // Dynamic code structure depending on active components inside sandbox
  const files: CodeFile[] = [
    {
      name: 'layout.tsx',
      path: 'app/layout.tsx',
      language: 'TypeScript / React',
      code: `/**
 * Quick-frame PERSISTENT WORKSPACE LAYOUT
 * Preserves high volume state transitions without re-mounting shells.
 */
import { WorkspaceLayout } from '@quick-frame/core';
import { Header, Sidebar, MetricStrip } from '@quick-frame/ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceLayout theme="slate-clinical" performanceMode="high-speed">
      <Sidebar branding="QF Platform" logo="/cdn/qf-logo.svg">
        <Sidebar.Group title="Enterprise Console">
          <Sidebar.Link href="/" icon="dashboard" active />
          <Sidebar.Link href="/analytics" icon="chart-gantt" />
          <Sidebar.Link href="/infrastructure" icon="cluster" />
        </Sidebar.Group>
      </Sidebar>

      <div className="flex-1 flex flex-col min-w-0">
        <Header user="wisetega007@gmail.com">
          <MetricStrip source="qf://gateway/heartbeat" interval={2000} />
        </Header>
        
        {/* Sub-route dynamic hydration points */}
        <div className="flex-1 p-6 space-y-6 overflow-auto">
          {children}
        </div>
      </div>
    </WorkspaceLayout>
  );
}`,
    },
    {
      name: 'page.tsx',
      path: `app${currentPathValue === '/' ? '' : currentPathValue}/page.tsx`,
      language: 'TypeScript / React',
      code: `/**
 * QUICK-FRAME TARGET ROUTE: app${currentPathValue}
 * Compiled: zero bundle-size layout, parsed on Edge nodes.
 */
import { useQFStream, useWorkerGrid } from '@quick-frame/hooks';
import { FlexGrid, MetricCard, ChartComponent, DataTable } from '@quick-frame/core';

export default function DashboardPage() {
  // Bind high frequency server-side metrics payload
  const streamData = useQFStream("ws://gateway.qf-cluster.internal/stream", {
    metrics: ["${selectedMetricType}"],
    refreshInterval: ${refreshRate}, 
    workerBypass: ${isWorkerEnabled}
  });

  return (
    <FlexGrid columns={{ sm: 1, md: 2, lg: 12 }} gap={6}>
      {/* Dynamic pre-hydrated KPI block */}
      <FlexGrid.Item span={4}>
        <MetricCard
          title="${selectedMetricType.toUpperCase()} Stream rate"
          value={streamData.currentValue}
          trend={streamData.trendPercent}
          format="currency"
        />
      </FlexGrid.Item>

      {/* Real-time analytical chart widget */}
      <FlexGrid.Item span={8}>
        <ChartComponent
          title="Enterprise Live telemetry"
          data={streamData.history}
          metricKey="${selectedMetricType}"
          isWorkerDirect={${isWorkerEnabled}}
        />
      </FlexGrid.Item>

      {/* Virtualised table block */}
      <FlexGrid.Item span={12}>
        <DataTable
          source="qf://api/traces"
          enableWorkerThread={true}
          defaultSort="timestamp"
        />
      </FlexGrid.Item>
    </FlexGrid>
  );
}`,
    },
    {
      name: 'package.json',
      path: 'package.json',
      language: 'JSON manifest',
      code: `{
  "name": "quick-frame-dashboard",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "quick-frame dev --port 3000",
    "build": "quick-frame build --optimize=brotli",
    "start": "quick-frame start"
  },
  "dependencies": {
    "@quick-frame/core": "^1.2.4",
    "@quick-frame/hooks": "^1.2.4",
    "@quick-frame/ui": "^1.2.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "vite": "^5.2.0"
  }
}`,
    },
  ];

  const handleCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const activeFile = files[activeFileIndex] || files[1];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-linear-to-b from-white to-slate-50/50">
      {/* Left Workspace Tree Sidebar */}
      <div className="md:col-span-4 bg-slate-50 border-r border-slate-200/80 p-4 font-mono text-2xs md:min-h-[460px] flex flex-col justify-between">
        <div>
          <span className="text-3xs tracking-wider uppercase font-bold text-slate-400 block mb-3">
            WORKSPACE WORKSPACE FILE-TREE
          </span>

          {/* Simulated File Tree Folders */}
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold text-xs">
                <FolderOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>app</span>
              </div>

              {/* app folder contents */}
              <div className="pl-4 space-y-1">
                <button
                  onClick={() => setActiveFileIndex(0)}
                  className={`w-full flex items-center justify-between p-1 px-2 rounded-md hover:bg-slate-200/50 transition-all text-left group ${
                    activeFileIndex === 0 ? 'bg-indigo-50 border border-indigo-100/50 text-indigo-700' : 'text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <FileCode className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">layout.tsx</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <div className="pl-3 py-0.5 border-l border-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400 text-3xs py-0.5 select-none font-bold uppercase tracking-wider">
                    <Folder className="w-3 h-3 text-amber-500" />
                    <span>{currentPathValue === '/' ? 'index' : currentPathValue.substring(1)}</span>
                  </div>
                  <button
                    onClick={() => setActiveFileIndex(1)}
                    className={`w-full flex items-center justify-between p-1 px-2 rounded-md hover:bg-slate-200/50 transition-all text-left group ${
                      activeFileIndex === 1 ? 'bg-indigo-50 border border-indigo-100/50 text-indigo-700 font-medium' : 'text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <FileCode className="w-3.5 h-3.5 shrink-0 text-indigo-500" />
                      <span className="truncate">page.tsx</span>
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Config file workspace root items */}
            <div className="space-y-1 pt-1.5 border-t border-slate-200/60">
              <button
                onClick={() => setActiveFileIndex(2)}
                className={`w-full flex items-center justify-between p-1 px-2 rounded-md hover:bg-slate-200/50 transition-all text-left ${
                  activeFileIndex === 2 ? 'bg-indigo-50 border border-indigo-100/50 text-indigo-700 font-semibold' : 'text-slate-600'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Files className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>package.json</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic code descriptor */}
        <div className="mt-8 p-3 bg-slate-100 border border-slate-200/80 rounded-lg text-slate-500">
          <p className="font-bold text-slate-700 flex items-center gap-1 text-[10px] uppercase">
            <span>🚀 QuickCompiler v1.2</span>
          </p>
          <p className="text-[10px] mt-1 leading-normal">
            This workspace translates page hooks into low-latency stream connections compiled down to native Web Workers.
          </p>
        </div>
      </div>

      {/* Right File Content Pre View code panel */}
      <div className="md:col-span-8 bg-slate-900 text-slate-200 flex flex-col justify-between min-h-[460px]">
        {/* Editor tab top bar */}
        <div className="bg-slate-950 p-3 px-4 flex items-center justify-between border-b border-slate-800 text-3xs font-mono select-none">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-sm bg-indigo-600/20 text-indigo-400 font-bold uppercase border border-indigo-500/20">
              Active File
            </span>
            <span className="text-slate-300 font-semibold">{activeFile.path}</span>
          </div>

          <button
            onClick={() => handleCopy(activeFile.code)}
            className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-all text-slate-300 hover:text-white cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy Output
              </>
            )}
          </button>
        </div>

        <div className="flex-1 p-4 overflow-auto font-mono text-2xs leading-relaxed max-h-[400px]">
          <pre className="text-emerald-400 select-all whitespace-pre-wrap">
            <code>{activeFile.code}</code>
          </pre>
        </div>

        {/* Editor footer metrics info */}
        <div className="bg-slate-950 p-2.5 px-4 text-3xs font-mono text-slate-500 border-t border-slate-800 flex items-center justify-between">
          <span>{activeFile.language}</span>
          <span>Brotli load: ~{(activeFile.code.length / 1024).toFixed(2)} KB</span>
        </div>
      </div>
    </div>
  );
}
