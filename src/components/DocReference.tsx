import { useState } from 'react';
import { BookOpen, Key, Terminal, Zap, Library, Code2, Clipboard, Check } from 'lucide-react';

interface DocSection {
  id: string;
  title: string;
  category: string;
  summary: string;
  codeSnippet: string;
  badge: string;
}

export default function DocReference() {
  const [activeCategory, setActiveCategory] = useState<'routing' | 'data' | 'rendering' | 'cli'>('routing');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const docSections: DocSection[] = [
    {
      id: 'routing-fs',
      category: 'routing',
      title: 'File-System Routing (Next-like but faster)',
      summary: 'Quick-frame maps directories inside `/app` in your workspace straightforwardly to web routes. But instead of generating complex nested router payloads, it bundles route templates as static virtualized JS trees, achieving sub-10ms navigation transitions.',
      badge: 'Zero Overhead Router',
      codeSnippet: `// app/analytics/page.tsx
import { QuickFrame } from '@quick-frame/core';

export default function AnalyticsPage() {
  return (
    <QuickFrame.Page class="p-6 space-y-4">
      <QuickFrame.Title>Enterprise Telemetry</QuickFrame.Title>
      <QuickFrame.Row>
        <MetricCard title="API Requests" qfKey="req_rate" />
        <MetricCard title="Server CPU Load" qfKey="cpu_load" />
      </QuickFrame.Row>
    </QuickFrame.Page>
  );
}`,
    },
    {
      id: 'routing-layouts',
      category: 'routing',
      title: 'Optimized Shell Layouts',
      summary: 'Define root elements inside your `app/layout.tsx`. Layout files in Quick-frame pre-render headers, sidebar configurations, and state engines only once. They never re-hydrate or flash during screen changes.',
      badge: 'Persistent Root Shell',
      codeSnippet: `// app/layout.tsx
import { SidebarShell, PerformancePanel } from '@quick-frame/ui';

export default function RootLayout({ children }) {
  return (
    <SidebarShell branding="QuickFrame Corp">
      <SidebarShell.Nav items={[
        { href: '/', icon: 'dashboard', label: 'Overview' },
        { href: '/analytics', icon: 'zap', label: 'Metrics' }
      ]} />
      
      {/* Dynamic Route Content sits inside main grid */}
      <main className="flex-1 overflow-auto bg-slate-50">
        {children}
      </main>

      <PerformancePanel overlay="hotkey-ctrl-p" />
    </SidebarShell>
  );
}`,
    },
    {
      id: 'data-loaders',
      category: 'data',
      title: 'Dynamic Data Hydrators & Stream bindings',
      summary: 'Quick-frame supports simple offline-first loaders. By declaring `export const loader` on a page, the server streams essential structures first, while the UI binds to direct web socket streaming feeds with single millisecond latency updates.',
      badge: 'High Frequency Streams',
      codeSnippet: `// app/analytics/page.tsx
import { useQFStream } from '@quick-frame/hooks';

// Static meta loader computed on serve edge
export const loader = async () => {
  return {
    initialRows: await db.traces.getRecent(100),
    systemLoad: await system.getMetrics()
  };
};

export default function MetricsFeed() {
  // Bind live WebSocket feed to client with zero react re-render thrashing
  const liveStats = useQFStream('ws://telemetry-node:8080', {
    refreshMs: 150,
    workerBypass: true // Compute points directly inside Worker Thread
  });

  return <PerformanceChart data={liveStats} />;
}`,
    },
    {
      id: 'rendering-workers',
      category: 'rendering',
      title: 'Worker Thread Offload Optimization',
      summary: 'Heavy calculation like parsing CSV lines, sorting massive datagrids, or drawing canvas paths are automatically offloaded to a non-blocking Web Worker thread, allowing you to sustain 120FPS rendering in the customer browser.',
      badge: 'Worker Bypass Logic',
      codeSnippet: `import { useWorkerGrid } from '@quick-frame/grid';

export default function HeavyTable({ rawData }) {
  // Sorting, search, filtering, and indexing runs outside the JS main thread
  const { filteredRows, runQuery } = useWorkerGrid({
    data: rawData,
    sortBy: 'latency',
    sortOrder: 'desc',
    enableVirtualLayout: true
  });

  return (
    <div className="space-y-2">
      <input onChange={(e) => runQuery(e.target.value)} placeholder="Fast query..." />
      <VirtualizedGrid data={filteredRows} rowHeight={35} />
    </div>
  );
}`,
    },
    {
      id: 'rendering-progressive',
      category: 'rendering',
      title: 'Progressive Layout Chunk Hydration',
      summary: 'Quick-frame implements modern progressive rendering. Important UI components like main KPIs hydrate first, while charts and raw activity grids are animated into view later without blocking document layout parsing (CLS of exactly 0.00).',
      badge: 'CLS Zero Hydration',
      codeSnippet: `import { ProgressiveHydrate } from '@quick-frame/core';

export default function MainStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Core numerical KPI - hydrates immediately */}
      <KPICard title="Revenue Today" amount={120400} />

      {/* Heavy analytical scatter plot - hydrates progressively */}
      <ProgressiveHydrate delayMs={200} placeholder={<Skeleton />}>
        <ScatterPlot dataset="historic_revenue_all" />
      </ProgressiveHydrate>
    </div>
  );
}`,
    },
    {
      id: 'cli-commands',
      category: 'cli',
      title: 'Quickframe command CLI',
      summary: 'Initialize, optimize, and build production packages in seconds. The Quick-frame compiler runs tree-shaking algorithms that purge any unused layout styling, leaving a raw runtime load of less than 4KB.',
      badge: 'Brotli Optimised CLI',
      codeSnippet: `# Create a brand new workspace
$ npx quick-frame init my-enterprise-portal

# Spin up high performance dev server with simulated websocket bridge
$ npx quick-frame dev --port 3000

# Compile code to Brotli-compressed production bundles
$ npx quick-frame build --profile=dashboard
# Output:
# ✓ index.js (3.4 KB) -- compiled inside dist/
# ✓ index.css (0.9 KB)`,
    },
  ];

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const categories = [
    { id: 'routing', label: 'Routing & Layouts', icon: BookOpen },
    { id: 'data', label: 'Dynamic Data Loaders', icon: Key },
    { id: 'rendering', label: 'Worker Offloads', icon: Zap },
    { id: 'cli', label: 'Quickframe CLI', icon: Terminal },
  ] as const;

  const currentDocs = docSections.filter((sec) => sec.category === activeCategory);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 min-h-[500px]">
      {/* Navigation list */}
      <div className="lg:col-span-4 bg-white p-4 border border-slate-200 rounded-xl shadow-xs flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <Library className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-slate-800">QF API Documentation</h3>
            <p className="text-3xs text-slate-400 font-mono">v1.2.4-enterprise-ready</p>
          </div>
        </div>

        <nav className="space-y-1">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full flex items-center justify-between text-left p-3 rounded-lg text-xs transition-all border ${
                  activeCategory === cat.id
                    ? 'bg-slate-800 text-white border-slate-800 font-medium shadow-sm'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CatIcon className="w-4 h-4 shrink-0" />
                  <span>{cat.label}</span>
                </div>
                <div className={`text-3xs font-mono uppercase px-1.5 py-0.5 rounded ${activeCategory === cat.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  {docSections.filter((s) => s.category === cat.id).length} APIs
                </div>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-3 bg-indigo-50/70 border border-indigo-100 rounded-lg text-2xs text-indigo-700 font-mono leading-relaxed space-y-1">
          <div className="flex items-center gap-1.5 font-bold mb-1">
            <Code2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Developer Tip</span>
          </div>
          <p className="text-3xs text-indigo-600">
            For enterprise setups, enable <code className="bg-indigo-100/80 px-1 py-0.5 rounded font-bold">workerBypass: true</code> in your hooks. This offloads DOM indexing directly to the web worker thread.
          </p>
        </div>
      </div>

      {/* Docs read view */}
      <div className="lg:col-span-8 flex flex-col gap-5">
        {currentDocs.map((doc) => (
          <div key={doc.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs relative overflow-hidden">
            {/* Header section card */}
            <div className="flex items-start justify-between mb-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-3xs tracking-wider uppercase font-bold text-indigo-600 bg-indigo-50 border border-indigo-200/50 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                  {doc.badge}
                </span>
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight font-mono">{doc.title}</h4>
              </div>

              {/* Copy Snippet button */}
              <button
                onClick={() => handleCopy(doc.id, doc.codeSnippet)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/80 text-3xs font-mono font-medium text-slate-600 transition-colors cursor-pointer"
              >
                {copiedId === doc.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Clipboard className="w-3.5 h-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>

            {/* Description Paragraph */}
            <p className="text-xs text-slate-500 leading-relaxed mb-4 font-normal">
              {doc.summary}
            </p>

            {/* Simulated Code Panel */}
            <div className="rounded-xl border border-slate-200/90 overflow-hidden font-mono text-xs bg-slate-900 shadow-md">
              <div className="bg-slate-950 p-2.5 px-4 flex items-center justify-between border-b border-slate-800 text-3xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="ml-1.5 font-semibold text-slate-300">Workspace IDE</span>
                </div>
                <span className="font-mono text-indigo-400">TypeScript</span>
              </div>
              <pre className="p-4 overflow-x-auto text-emerald-400 select-all max-h-[220px] text-xs leading-normal">
                <code>{doc.codeSnippet}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
