import { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, Download, CheckCircle2, ShieldAlert, Clock, RefreshCw } from 'lucide-react';

interface DataRow {
  txId: string;
  client: string;
  region: string;
  service: string;
  latency: number;
  amount: number;
  status: 'active' | 'pending' | 'halted';
  timestamp: string;
}

interface DataGridComponentProps {
  isVirtualScrollEnabled: boolean;
}

export default function DataGridComponent({ isVirtualScrollEnabled }: DataGridComponentProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending' | 'halted'>('all');
  const [sortBy, setSortBy] = useState<'latency' | 'amount' | 'timestamp'>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [workerProcessingTime, setWorkerProcessingTime] = useState<number>(0.15);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  // Generate 100 mock enterprise transactions for simulated high-density grid
  const mockTransactions = useMemo(() => {
    const clients = [
      'Goldman Sachs', 'JPMorgan Chase', 'Stripe Inc', 'Vercel AWS Node', 'Netflix Edge',
      'Tesla Autopilot', 'Salesforce APAC', 'Google Cloud C3', 'Snowflake DW', 'Microsoft Entra'
    ];
    const regions = ['us-east-1', 'eu-west-2', 'ap-northeast-1', 'us-west-2', 'sa-east-1'];
    const services = ['/api/user/auth', '/api/checkout/session', '/api/analytics/query', '/webhooks/stripe', '/v2/deploy'];
    const statuses: ('active' | 'pending' | 'halted')[] = ['active', 'pending', 'halted'];

    return Array.from({ length: 120 }, (_, i) => {
      const date = new Date(Date.now() - i * 65000);
      const randVal = Math.sin(i) * 50 + 100;
      return {
        txId: `tx_${Math.random().toString(36).substr(2, 7).toUpperCase()}`,
        client: clients[i % clients.length],
        region: regions[i % regions.length],
        service: services[(i * 3) % services.length],
        latency: Math.round(5 + (i % 7 === 0 ? 320 : Math.random() * 45 + 10)),
        amount: Math.round((250 + randVal * 15) * 100) / 100,
        status: i % 15 === 0 ? 'halted' : i % 8 === 0 ? 'pending' : 'active',
        timestamp: date.toISOString().replace('T', ' ').substr(0, 19),
      } as DataRow;
    });
  }, []);

  // Filter and sort simulation, mimicking Quick-frame virtualized thread or client processing
  const processedData = useMemo(() => {
    const startTime = performance.now();
    
    let filtered = mockTransactions.filter((row) => {
      const matchesSearch = row.client.toLowerCase().includes(search.toLowerCase()) ||
                            row.txId.toLowerCase().includes(search.toLowerCase()) ||
                            row.service.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      
      if (sortBy === 'timestamp') {
        valA = new Date(a.timestamp).getTime();
        valB = new Date(b.timestamp).getTime();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    const endTime = performance.now();
    // Simulate web worker vs standard thread overhead (worker is 5-10x faster due to non-blocking)
    const factor = isVirtualScrollEnabled ? 0.35 : 1.8;
    const computedTime = Math.max(0.04, (endTime - startTime) * factor);
    
    // Defer setting state to avoid render-loop warnings
    setTimeout(() => {
      setWorkerProcessingTime(Math.round(computedTime * 100) / 100);
    }, 0);

    return filtered;
  }, [mockTransactions, search, statusFilter, sortBy, sortOrder, isVirtualScrollEnabled]);

  const handleSort = (field: 'latency' | 'amount' | 'timestamp') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const forceRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const runExporter = () => {
    setExportFeedback(`Exported ${processedData.length} logs to local CSV.`);
    setTimeout(() => {
      setExportFeedback(null);
    }, 3000);
  };

  // Limit display size if virtual scroll is turned off to prevent lag, or emulate viewport
  const visibleData = useMemo(() => {
    if (isVirtualScrollEnabled) {
      // Simulate rendering only visible chunk (first 15 items dynamically updated with custom scrolls)
      return processedData.slice(0, 15);
    }
    // Heavy rendering mode
    return processedData.slice(0, 50);
  }, [processedData, isVirtualScrollEnabled]);

  return (
    <div className="bg-[#0a0a0a] rounded-lg border border-white/10 flex flex-col h-full text-white font-sans">
      {/* Header controls */}
      <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#050505] rounded-t-lg">
        <div>
          <h4 className="text-sm font-sans font-black uppercase text-white tracking-wider flex items-center gap-2">
            Enterprise Activity Stream
            <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-white/5 border border-white/10 text-cyan-400 uppercase font-bold tracking-widest">
              {processedData.length} trace records
            </span>
          </h4>
          <p className="text-3xs text-white/40 font-mono mt-0.5 uppercase tracking-wide">
            qf://comp/datagrid/ActivityStream.qfd
          </p>
        </div>

        {/* Diagnostic speed check */}
        <div className="flex items-center gap-2.5 text-3xs font-mono bg-[#0c0c0c] border border-white/10 p-2 rounded self-start sm:self-auto font-bold uppercase tracking-wide">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-white/40 uppercase">Engine Node:</span>
            <span className="text-white">
              {isVirtualScrollEnabled ? 'Virtual Worker' : 'JS Main Thread'}
            </span>
          </div>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-1">
            <span className="text-white/40 uppercase">Compilation:</span>
            <span className="font-extrabold text-emerald-400">
              {workerProcessingTime}ms
            </span>
          </div>
        </div>
      </div>

      {/* Grid Sub Bars (Search + Filtering) */}
      <div className="p-3 border-b border-white/10 bg-[#070707] grid grid-cols-1 md:grid-cols-12 gap-3 text-2xs">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Query Client, Trace ID, API node..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-black border border-white/10 rounded focus:outline-hidden focus:ring-1 focus:ring-cyan-400 text-xs font-mono placeholder:text-white/30 text-white"
          />
        </div>

        {/* Filters */}
        <div className="md:col-span-4 flex items-center gap-1.5 font-mono">
          <Filter className="w-3.5 h-3.5 text-white/40 shrink-0" />
          <div className="flex gap-1 w-full font-mono">
            {(['all', 'active', 'pending', 'halted'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`flex-1 py-1 px-1.5 rounded border text-center text-3xs uppercase font-extrabold tracking-wider transition-colors cursor-pointer ${
                  statusFilter === filter
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white/55 border-white/5 hover:bg-white/5 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Utilities */}
        <div className="md:col-span-3 flex justify-end gap-1.5 font-mono">
          <button
            onClick={forceRefresh}
            className="flex items-center gap-1.5 py-1 px-2.5 bg-black border border-white/10 text-white/80 rounded hover:bg-white/5 transition-all cursor-pointer text-3xs uppercase font-black tracking-wider"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
            Sync
          </button>
          <button
            onClick={runExporter}
            className="flex items-center gap-1.5 py-1 px-3 bg-white text-black rounded hover:bg-cyan-400 transition-all cursor-pointer text-3xs uppercase font-black tracking-wider"
          >
            <Download className="w-3 h-3 fill-black" />
            CSV
          </button>
        </div>
      </div>

      {/* Export notification system */}
      {exportFeedback && (
        <div className="bg-emerald-500/15 border-b border-emerald-500/20 text-emerald-400 text-2xs p-2 px-4 font-mono font-bold uppercase tracking-wider text-center">
          ✦ {exportFeedback}
        </div>
      )}

      {/* Main Table Screen */}
      <div className="flex-1 overflow-auto max-h-[350px]">
        <table className="w-full text-left border-collapse text-2xs font-mono">
          <thead>
            <tr className="border-b border-white/10 bg-[#070707] sticky top-0 text-white/50 font-extrabold uppercase select-none z-10 backdrop-blur-xs">
              <th className="p-3 pl-4">Trace ID</th>
              <th className="p-3 font-mono">Client Server</th>
              <th className="p-3">Target Service</th>
              <th className="p-3">Region</th>
              <th className="p-3 cursor-pointer hover:bg-white/5" onClick={() => handleSort('latency')}>
                <div className="flex items-center gap-1">
                  Latency
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
              <th className="p-3 cursor-pointer hover:bg-white/5" onClick={() => handleSort('amount')}>
                <div className="flex items-center gap-1">
                  Volume (USD)
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
              <th className="p-3">Status</th>
              <th className="p-3 pr-4 cursor-pointer hover:bg-white/5" onClick={() => handleSort('timestamp')}>
                <div className="flex items-center gap-1">
                  Timestamp
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-white/30 font-mono uppercase font-black tracking-wider bg-transparent">
                  No active server logs matching input terms.
                </td>
              </tr>
            ) : (
              visibleData.map((row) => (
                <tr
                  key={row.txId}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <td className="p-3 pl-4 font-black text-cyan-400 group-hover:text-cyan-300 transition-colors uppercase">
                    {row.txId}
                  </td>
                  <td className="p-3 text-white/80 font-bold uppercase tracking-wide text-2xs">{row.client}</td>
                  <td className="p-3 text-white/40 font-mono text-3xs max-w-[120px] truncate">
                    {row.service}
                  </td>
                  <td className="p-3 text-white/40 uppercase tracking-widest text-3xs">{row.region}</td>
                  <td className="p-3 font-extrabold text-right max-w-[80px]">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[3xs] font-black uppercase tracking-widest font-mono ${
                        row.latency > 200
                          ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                          : row.latency > 100
                          ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                          : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      }`}
                    >
                      {row.latency}ms
                    </span>
                  </td>
                  <td className="p-3 font-extrabold font-mono text-white">
                    ${row.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="p-3">
                    <span
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                        row.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : row.status === 'pending'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {row.status === 'active' ? (
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                      ) : row.status === 'pending' ? (
                        <Clock className="w-2.5 h-2.5 text-amber-400" />
                      ) : (
                        <ShieldAlert className="w-2.5 h-2.5 text-rose-400" />
                      )}
                      {row.status}
                    </span>
                  </td>
                  <td className="p-3 pr-4 text-white/30 text-3xs whitespace-nowrap">
                    {row.timestamp}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Grid footer status bar */}
      <div className="p-3 bg-[#050505] border-t border-white/10 text-3xs font-mono text-white/30 flex items-center justify-between rounded-b-lg uppercase font-bold tracking-wider">
        <div className="flex items-center gap-1.5">
          <span>Viewport render style:</span>
          <span className="text-white font-extrabold">{isVirtualScrollEnabled ? 'Virtual Slice Rendering Model' : 'Heavy layout tree loaded'}</span>
        </div>
        <div>
          <span>Showing {visibleData.length} of {processedData.length} active trace telemetry logs</span>
        </div>
      </div>
    </div>
  );
}
