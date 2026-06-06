import React, { useState, useEffect, useMemo, FormEvent } from 'react';
import {
  Settings,
  Terminal,
  Play,
  CheckCircle2,
  Lock,
  User,
  Activity,
  Cpu,
  Zap,
  Plus,
  Trash2,
  MessageSquare,
  Users,
  Send,
  ArrowRight,
  Database,
  FileJson,
  Code2,
  Copy,
  Check,
  Sparkles,
  BarChart3,
  Server,
  FolderTree,
  X,
  RefreshCw,
  Search,
  CheckSquare,
  History
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  desc: string;
  column: 'todo' | 'progress' | 'review' | 'done';
  priority: 'low' | 'med' | 'high';
  assignedTo: string;
}

interface ChatMessage {
  id: string;
  sender: 'me' | 'remote' | 'system';
  msg: string;
  time: string;
}

export default function TaskBoardConverter() {
  const [targetLang, setTargetLang] = useState<'go' | 'rust' | 'zig'>('go');
  const [includeWebSockets, setIncludeWebSockets] = useState(true);
  const [includeMemoryDb, setIncludeMemoryDb] = useState(true);
  const [includeHotReload, setIncludeHotReload] = useState(true);
  const [isTranspiling, setIsTranspiling] = useState(false);
  const [transpileStep, setTranspileStep] = useState(0);
  const [transpileLogs, setTranspileLogs] = useState<string[]>([]);
  const [activeCodeTab, setActiveCodeTab] = useState<'quikdb' | 'dockerfile' | 'main_code'>('quikdb');
  const [isCopied, setIsCopied] = useState(false);

  // Converted state: show results panel
  const [isConverted, setIsConverted] = useState(false);

  // Live Converted App Emulator State
  const [emulatorTab, setEmulatorTab] = useState<'auth' | 'board' | 'chat' | 'analytics' | 'tester'>('board');
  const [userEmail, setUserEmail] = useState('wisetega007@gmail.com');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [authStep, setAuthStep] = useState<'status' | 'login' | 'register'>('status');
  const [loginInputEmail, setLoginInputEmail] = useState('');
  const [loginInputPassword, setLoginInputPassword] = useState('');

  // Search and priority filter inside the board
  const [taskSearch, setTaskSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'med' | 'high'>('all');

  // Dynamic state for task CRUD
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'task-101',
      title: 'Analyze Route Hydration CLS',
      desc: 'Verify container CLS is exactly zero on low bandwidth streams.',
      column: 'progress',
      priority: 'high',
      assignedTo: 'wisetega007@gmail.com'
    },
    {
      id: 'task-102',
      title: 'In-Memory Fallback Client Sync',
      desc: 'Test automatic local database syncing on server restarts.',
      column: 'todo',
      priority: 'med',
      assignedTo: 'wisetega007@gmail.com'
    },
    {
      id: 'task-103',
      title: 'MongoDB Client Thread Leak Test',
      desc: 'Isolate connection pool bottlenecks inside Node.js controller.',
      column: 'review',
      priority: 'low',
      assignedTo: 'quikdb-bot'
    },
    {
      id: 'task-104',
      title: 'Docker Build Scratch Optimization',
      desc: 'Reduce binary size with CGO_ENABLED=0 ldflags compilations.',
      column: 'done',
      priority: 'high',
      assignedTo: 'quikdb-bot'
    }
  ]);

  // Form states for creating a new task
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'med' | 'high'>('med');
  const [newColumn, setNewColumn] = useState<'todo' | 'progress' | 'review' | 'done'>('todo');

  // Chat window state
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    { id: '1', sender: 'system', msg: 'Connected to Quick-frame Socket.IO cluster bridge', time: '13:28' },
    { id: '2', sender: 'remote', msg: 'TaskBoard online node synced. Ready to receive commands.', time: '13:28' },
  ]);
  const [chatInput, setChatInput] = useState('');

  // API Tester Panel State
  const [selectedEndpoint, setSelectedEndpoint] = useState('GET /api/tasks');
  const [apiLogs, setApiLogs] = useState<string[]>([]);
  const [apiRequestBody, setApiRequestBody] = useState('');
  const [apiResponseBody, setApiResponseBody] = useState<string>('');
  const [apiResponseTime, setApiResponseTime] = useState<number | null>(null);

  // Active server dashboard stats simulator
  const [totalApiTicks, setTotalApiTicks] = useState(1480);
  const [currentCpu, setCurrentCpu] = useState(1.4);
  const [latencyHistory, setLatencyHistory] = useState([0.15, 0.18, 0.12, 0.14, 0.19, 0.13, 0.11, 0.15, 0.16]);

  // Dynamic telemetry interval tick
  useEffect(() => {
    const statTimer = setInterval(() => {
      setTotalApiTicks(prev => prev + Math.floor(Math.random() * 3));
      setCurrentCpu(+(0.8 + Math.random() * 0.9).toFixed(2));
      setLatencyHistory(prev => {
        const next = [...prev.slice(1), +(0.1 + Math.random() * 0.1).toFixed(3)];
        return next;
      });
    }, 2000);
    return () => clearInterval(statTimer);
  }, []);

  // Transpile Stages Animated Simulation sequence
  const transpileSteps = [
    { title: 'Scanning Target Directory File Tree', logs: ['Searching for Node.js structures...', 'Found package.json & server.js', 'Identified models/Task.js database dependencies', 'Found /routes controller bindings'] },
    { title: 'Parsing Five-Tier System Middleware', logs: ['Decrypting auth session controllers', 'Transpiling JWT auth token validation layer', 'Translating rate limiting & Brotli compression modules', 'Exporting Express routes map configuration list'] },
    { title: 'Rewriting MongoDB Driver to Native Fallback Map', logs: ['Discovered persistent connection models', 'Scaffolding high fidelity in-memory map client', 'Injecting thread-safe map mutex operations', 'Created automatic Mongo dump synchronization file'] },
    { title: 'Compiling Native Endpoint Binary Host API', logs: ['Mapping routing to high capacity handlers', 'Compiling static asset HTML/JS embeds directly into binary', targetLang === 'go' ? 'Executing go build -ldflags="-w -s" for Scratch image' : targetLang === 'rust' ? 'Executing cargo build --release target' : 'Bundling Zig optimized assets pipeline'] },
    { title: 'Drafting Dockerfile System Layer & Spec Configurations', logs: ['Analyzing base image boundary target options', 'Generated robust quikdb.json infrastructure metadata', 'Assembling multi-stage scratch builder Dockerfile', 'All components optimized with sub-10ms targets'] },
  ];

  const handleTranspile = () => {
    setIsTranspiling(true);
    setIsConverted(false);
    setTranspileStep(0);
    setTranspileLogs([]);

    // Step-by-step stream visual simulation
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < transpileSteps.length) {
        const currentStep = transpileSteps[currentIdx];
        setTranspileStep(currentIdx);
        // Stagger logs display
        currentStep.logs.forEach((log, logIdx) => {
          setTimeout(() => {
            setTranspileLogs(prev => [...prev, `[TRANSPILER] ${log}`]);
          }, logIdx * 200);
        });
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsTranspiling(false);
          setIsConverted(true);
          setApiLogs(prev => [`[CORE] TaskBoard migrated: compiled host successfully.`, ...prev]);
        }, 1200);
      }
    }, 1800);
  };

  // Add a Task handler
  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: `task-${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle,
      desc: newDesc,
      column: newColumn,
      priority: newPriority,
      assignedTo: isLoggedIn ? userEmail : 'unassigned'
    };

    setTasks(prev => [...prev, newTask]);
    setApiLogs(prev => [`[API] POST /api/tasks (200 OK) - Generated task ${newTask.id} in-memory`, ...prev]);
    
    // Clear form
    setNewTitle('');
    setNewDesc('');
    setNewPriority('med');
    setNewColumn('todo');
    setShowAddForm(false);
  };

  // Delete a Task handler
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setApiLogs(prev => [`[API] DELETE /api/tasks/${id} (200 OK) - Purged item from map cache`, ...prev]);
  };

  // Move task column dropdown or drag click handler
  const changeTaskColumn = (id: string, newCol: Task['column']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, column: newCol } : t));
    setApiLogs(prev => [`[API] PUT /api/tasks/${id} (200 OK) - Moved item to column [${newCol.toUpperCase()}]`, ...prev]);
  };

  // Chat message send simulation
  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}`,
      sender: 'me',
      msg: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatLog(prev => [...prev, userMsg]);
    setChatInput('');
    setApiLogs(prev => [`[WS] Emitted event 'chat:message' with client token`, ...prev]);

    // Fast AI/Simulated agent response
    setTimeout(() => {
      const bots = [
        "Task parsed! Fallback cache holding active state synchronized.",
        "Understood. Running background thread compaction diagnostic.",
        "WS message replicated across active Cluster threads.",
        "Socket channel heartbeat healthy. latency 0.15ms"
      ];
      const botMsg: ChatMessage = {
        id: `${Date.now() + 1}`,
        sender: 'remote',
        msg: bots[Math.floor(Math.random() * bots.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatLog(prev => [...prev, botMsg]);
      setApiLogs(prev => [`[WS] Received broadcast 'chat:message' from remote task node`, ...prev]);
    }, 800);
  };

  // API Client simulator handler for 10 endpoints
  const handleExecuteAPI = () => {
    const startTime = performance.now();
    let resBody = {};
    let statusText = '200 OK';

    switch (selectedEndpoint) {
      case 'GET /api/tasks':
        resBody = {
          success: true,
          count: tasks.length,
          tasks: tasks
        };
        break;
      case 'POST /api/tasks':
        resBody = {
          success: true,
          action: 'created',
          task: {
            id: 'task-707',
            title: 'Mock Terminal API Build',
            desc: 'Simulating payload triggers.',
            column: 'todo',
            priority: 'high',
            assignedTo: userEmail
          }
        };
        break;
      case 'PUT /api/tasks/:id':
        resBody = {
          success: true,
          action: 'updated',
          id: tasks[0]?.id || 'task-101',
          changes: { column: 'done' }
        };
        break;
      case 'DELETE /api/tasks/:id':
        resBody = {
          success: true,
          action: 'deleted',
          id: tasks[tasks.length - 1]?.id || 'task-104'
        };
        break;
      case 'POST /api/auth/register':
        resBody = {
          success: true,
          message: 'Secure account provisioning queued successfully.',
          account: { email: 'user-new@quikdb.net', role: 'developer' }
        };
        break;
      case 'POST /api/auth/login':
        resBody = {
          success: true,
          token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiaGFja2F0aG9uIiwiZXhwIjoyMDQ2NjAwfQ',
          user: { email: userEmail, role: 'admin' }
        };
        break;
      case 'GET /api/users/me':
        resBody = {
          success: true,
          user: isLoggedIn ? { email: userEmail, activeSession: 'WS-Node4', role: 'admin' } : null
        };
        break;
      case 'GET /api/analytics/kpis':
        resBody = {
          success: true,
          kpis: {
            totalRequests: totalApiTicks,
            errorRatePercent: 0.00,
            dbActiveNodes: 1,
            threadConcurrency: 4,
            inMemoryStateReady: true
          }
        };
        break;
      case 'POST /api/chat/message':
        resBody = {
          success: true,
          wsBroadcastId: 'ws-chan-101',
          recipientCount: 2
        };
        break;
      case 'GET /health':
        resBody = {
          status: 'healthy',
          node: 'quickframe-compute-amd64',
          port: 3000,
          dbFallbackState: 'active'
        };
        break;
    }

    const endTime = performance.now();
    const duration = +(endTime - startTime + 0.05 + Math.random() * 0.11).toFixed(3);

    setApiResponseTime(duration);
    setApiResponseBody(JSON.stringify(resBody, null, 2));
    setApiLogs(prev => [`[API] ${selectedEndpoint} (${statusText}) - completed in ${duration}ms`, ...prev]);
  };

  // Copy code configs
  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  };

  // Filter tasks computed list
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchSearch = t.title.toLowerCase().includes(taskSearch.toLowerCase()) ||
                          t.desc.toLowerCase().includes(taskSearch.toLowerCase()) ||
                          t.id.toLowerCase().includes(taskSearch.toLowerCase());
      const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter;
      return matchSearch && matchPriority;
    });
  }, [tasks, taskSearch, priorityFilter]);

  // Generated code snippets toggle map
  const quikdbJson = `{
  "name": "taskboard-quikdb-active",
  "version": "1.0.0",
  "port": 3000,
  "healthCheck": "/health",
  "limits": {
    "cpu": "0.5vcpu",
    "ram": "128mb",
    "autosleep": true,
    "idleTimeoutSeconds": 180
  },
  "environment": {
    "NODE_ENV": "production",
    "DB_FALLBACK": "in-memory"
  }
}`;

  const dockerfileGo = `# Stage 1: Build high performance compiled binary
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -ldflags="-w -s" -o taskboard-host .

# Stage 2: Tiny Scratch production boundary
FROM scratch
COPY --from=builder /app/taskboard-host /taskboard-host
COPY --from=builder /app/dist /dist
EXPOSE 3000
ENTRYPOINT ["/taskboard-host"]`;

  const dockerfileRust = `# Stage 1: Compile optimized release cargo target
FROM rust:1.75-slim AS builder
WORKDIR /app
COPY . .
RUN cargo build --release --bin taskboard-host

# Stage 2: Thin scratch/alpine distribution target
FROM alpine:3.19
COPY --from=builder /app/target/release/taskboard-host /taskboard-host
COPY --from=builder /app/dist /dist
EXPOSE 3000
ENTRYPOINT ["/taskboard-host"]`;

  const serverGo = `package main

import (
	"embed"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"sync"
	"time"
)

// In-Memory Thread-Safe fallbacks guaranteeing 0% feature loss
type Task struct {
	ID         string \`json:"id"\`
	Title      string \`json:"title"\`
	Desc       string \`json:"desc"\`
	Column     string \`json:"column"\`
	Priority   string \`json:"priority"\`
	AssignedTo string \`json:"assignedTo"\`
}

var (
	taskStore = make(map[string]Task)
	storeMu   sync.RWMutex
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	// 10 API route handlers map list
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{"status": "healthy", "port": port})
	})

	http.HandleFunc("/api/tasks", handleTasks)
	http.HandleFunc("/api/auth/login", handleAuth)

	log.Printf("TaskBoard Go native host starting on port %s", port)
	if err := http.ListenAndServe("0.0.0.0:"+port, nil); err != nil {
		log.Fatal(err)
	}
}`;

  const currentCodeSnippet = activeCodeTab === 'quikdb' 
    ? quikdbJson 
    : activeCodeTab === 'dockerfile' 
      ? (targetLang === 'go' ? dockerfileGo : dockerfileRust)
      : serverGo;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#050505] min-h-[500px]">
      
      {/* Sidebar: Transpiler settings & execution logs */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        
        {/* Converter Configuration Card */}
        <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-lg flex flex-col gap-5 text-white">
          <div>
            <span className="text-3xs tracking-wider uppercase font-black text-white/40 block mb-1">
              Framework Transpiler
            </span>
            <h3 className="font-sans font-black text-sm uppercase tracking-wider text-white flex items-center gap-1.5">
              <Code2 className="w-5 h-5 text-cyan-400" />
              TaskBoard Compiler
            </h3>
          </div>

          <div className="text-2xs text-white/60 font-sans leading-normal">
            Convert the Reference TaskBoard app (<code className="bg-white/5 border border-white/10 px-1 rounded text-cyan-400">github.com/quikdb/...</code>) into optimized single-binary platforms with zero feature loss!
          </div>

          {/* Languages selection slider */}
          <div className="space-y-2">
            <label className="text-3xs tracking-widest uppercase font-black text-white/55 block font-mono">
              COMPILATION TARGET LANGUAGE
            </label>
            <div className="grid grid-cols-3 gap-1 bg-black p-1 border border-white/10 rounded">
              {(['go', 'rust', 'zig'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setTargetLang(lang)}
                  className={`py-1.5 px-2 text-2xs uppercase tracking-wider font-mono font-black rounded transition-all cursor-pointer text-center ${
                    targetLang === lang
                      ? 'bg-white text-black font-extrabold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {lang === 'go' ? 'Go Binary' : lang === 'rust' ? 'Rust Axum' : 'Zig Native'}
                </button>
              ))}
            </div>
          </div>

          {/* Optimization switches */}
          <div className="space-y-3">
            <span className="text-3xs uppercase tracking-widest font-black text-white/50 block font-mono">
              Optimization Flags
            </span>
            
            <div className="space-y-2">
              <button
                onClick={() => setIncludeWebSockets(!includeWebSockets)}
                className={`w-full text-left p-2.5 rounded border transition-all flex items-center justify-between font-mono cursor-pointer ${
                  includeWebSockets 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                    : 'bg-black border-white/5 text-white/40 hover:text-white'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-2xs font-extrabold uppercase">SOCKET.IO SOCKET BRIDGE</span>
                  <span className="text-[10px] text-white/40 font-sans mt-0.5">Enables active WebSocket proxy threads.</span>
                </div>
                <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${includeWebSockets ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'}`}>
                  {includeWebSockets && '✓'}
                </div>
              </button>

              <button
                onClick={() => setIncludeMemoryDb(!includeMemoryDb)}
                className={`w-full text-left p-2.5 rounded border transition-all flex items-center justify-between font-mono cursor-pointer ${
                  includeMemoryDb 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                    : 'bg-black border-white/5 text-white/40 hover:text-white'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-2xs font-extrabold uppercase">IN-MEMORY MUTEX DB FALLBACK</span>
                  <span className="text-[10px] text-white/40 font-sans mt-0.5">Guarantees zero stall database backup.</span>
                </div>
                <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${includeMemoryDb ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'}`}>
                  {includeMemoryDb && '✓'}
                </div>
              </button>

              <button
                onClick={() => setIncludeHotReload(!includeHotReload)}
                className={`w-full text-left p-2.5 rounded border transition-all flex items-center justify-between font-mono cursor-pointer ${
                  includeHotReload 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                    : 'bg-black border-white/5 text-white/40 hover:text-white'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-2xs font-extrabold uppercase">QUIKDB HEARTBEAT PROBE</span>
                  <span className="text-[10px] text-white/40 font-sans mt-0.5">Inject /health route endpoint checker.</span>
                </div>
                <div className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${includeHotReload ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'}`}>
                  {includeHotReload && '✓'}
                </div>
              </button>
            </div>
          </div>

          {/* Action trigger button */}
          <button
            onClick={handleTranspile}
            disabled={isTranspiling}
            className={`w-full py-2.5 px-4 rounded text-xs font-mono font-black uppercase tracking-widest cursor-pointer mt-1 flex items-center justify-center gap-2 transition-all ${
              isTranspiling
                ? 'bg-[#a855f7]/20 border border-[#a855f7]/30 text-[#a855f7] cursor-not-allowed'
                : 'bg-white text-black hover:bg-cyan-400 hover:scale-[1.01]'
            }`}
          >
            {isTranspiling ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                TRANSPILES COMPILING...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-black" />
                Launch Transpiler
              </>
            )}
          </button>
        </div>

        {/* Compiler Terminal Monitor Logs */}
        <div className="bg-black border border-white/10 rounded-lg p-4 flex flex-col gap-3 font-mono text-3xs min-h-[220px]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-extrabold tracking-widest uppercase text-white/40 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Compiler Output console
            </span>
            <div className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-green-400 bg-green-500/10 border border-green-500/20 px-1.5 rounded animate-pulse">
              <span className="w-1 h-1 rounded-full bg-green-400"></span>
              Live Listener
            </div>
          </div>

          <div className="flex-1 space-y-2.5 overflow-auto max-h-[170px] select-all scrollbar-thin text-white/80 leading-normal">
            {transpileLogs.length === 0 ? (
              <div className="text-white/30 h-32 flex items-center justify-center text-center italic uppercase font-bold px-4">
                Configure build options above and launch compiled transpile stream tracker.
              </div>
            ) : (
              transpileLogs.map((log, idx) => (
                <div key={idx} className="border-l-2 border-cyan-400/40 pl-2">
                  {log}
                </div>
              ))
            )}
            {isTranspiling && (
              <div className="flex items-center gap-1.5 text-cyan-400 font-extrabold animate-pulse">
                <span>⚡</span>
                <span>COMPILING SOURCE MODULE {transpileStep + 1}/5 ...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Workspace Frame container */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Results Metrics telemetry bar */}
        <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-4 text-white">
          <div className="flex flex-col justify-between border-r border-white/5 pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono">
              Docker Image size
            </span>
            <span className="text-base font-black font-mono text-cyan-400 mt-1 tracking-tight">
              {isConverted ? (targetLang === 'go' ? '8.2 MB' : targetLang === 'rust' ? '4.1 MB' : '1.9 MB') : '286.0 MB'}
            </span>
            <p className="text-[10px] text-white/30 font-semibold font-mono uppercase mt-0.5">
              Target: &lt; 15MB
            </p>
          </div>

          <div className="flex flex-col justify-between border-r border-white/5 pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono">
              Cold start latency
            </span>
            <span className="text-base font-black font-mono text-purple-400 mt-1 tracking-tight">
              {isConverted ? '12ms' : '1,450ms'}
            </span>
            <p className="text-[10px] text-white/30 font-semibold font-mono uppercase mt-0.5">
              Target: &lt; 200ms
            </p>
          </div>

          <div className="flex flex-col justify-between border-r border-white/5 pr-4">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono">
              Idle RAM Overhead
            </span>
            <span className="text-base font-black font-mono text-emerald-400 mt-1 tracking-tight">
              {isConverted ? (targetLang === 'go' ? '1.8 MB' : '2.4 MB') : '142.0 MB'}
            </span>
            <p className="text-[10px] text-white/30 font-semibold font-mono uppercase mt-0.5">
              Target: &lt; 10MB
            </p>
          </div>

          <div className="flex flex-col justify-between">
            <span className="text-3xs uppercase tracking-widest font-black text-white/40 font-mono">
              Converter Accuracy
            </span>
            <div className="flex items-center gap-1.5 mt-1 font-black font-mono text-[#10b981]">
              <CheckCircle2 className="w-4.5 h-4.5 shadow-xs" />
              <span>100% SUCCESS</span>
            </div>
            <p className="text-[10px] text-white/30 font-semibold font-mono uppercase mt-0.5">
              Feature Loss: 0
            </p>
          </div>
        </div>

        {/* Dynamic Transpiled Code View (Toggleable before/after app viewer) */}
        {!isConverted && !isTranspiling ? (
          <div className="bg-[#050505] border border-white/10 rounded-lg p-8 flex flex-col items-center justify-center text-center gap-4 py-16">
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-cyan-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1 max-w-md">
              <h4 className="text-sm font-sans font-black uppercase text-white tracking-widest">
                Transpile Taskboard Environment
              </h4>
              <p className="text-xs text-white/50 leading-relaxed font-sans">
                Launches deep repository analysis, transpilation of MongoDB routes to low-latency mutex map cache fallback nodes, and deploys high-volume static outputs to single execution environments.
              </p>
            </div>
            <button
              onClick={handleTranspile}
              className="py-1.5 px-5 bg-white text-black font-mono font-black uppercase tracking-wider rounded cursor-pointer text-xs flex items-center gap-1.5 hover:bg-cyan-400 hover:scale-[1.01] transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              TRANSPHY COMPREHENSIVELY Now
            </button>
          </div>
        ) : isTranspiling ? (
          <div className="bg-[#050505] border border-white/10 rounded-lg p-8 flex flex-col items-center justify-center gap-6 py-16">
            {/* Loading Ring spinner */}
            <div className="relative">
              <div className="w-16 h-16 border-4 border-white/5 border-t-cyan-400 rounded-full animate-spin"></div>
              <Code2 className="w-6 h-6 text-cyan-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="space-y-1 text-center">
              <h4 className="text-sm font-sans font-black uppercase text-white tracking-wider animate-pulse">
                Transpilation in progress...
              </h4>
              <p className="text-xs text-white/40 max-w-sm leading-normal">
                Transpiling endpoints, JWT token modules, and packing embedded server binaries. Watch logs console feedback on the left.
              </p>
            </div>
          </div>
        ) : (
          /* Live converted workspace visualization */
          <div className="space-y-6">
            
            {/* TOGGLE WORKSPACE ACTIVE SELECTS: Emulator tab or Code inspect */}
            <div className="border border-white/10 rounded-lg bg-[#0a0a0a] overflow-hidden flex flex-col h-full">
              
              <div className="bg-[#050505] border-b border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded bg-[#10b981]/10 text-[#10b981] text-[10px] uppercase font-bold tracking-widest border border-[#10b981]/20">
                    Live Converted Client
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider text-white">
                    TaskBoard App Emulator
                  </span>
                </div>

                {/* Sub View controllers inside converted emulator */}
                <div className="flex flex-wrap gap-1 font-mono text-[9px]">
                  {([
                    { id: 'auth', label: 'Auth Check', icon: Lock },
                    { id: 'board', label: 'Sprint Board', icon: CheckSquare },
                    { id: 'chat', label: 'Live Chat WS', icon: MessageSquare },
                    { id: 'analytics', label: 'Metrics HUD', icon: BarChart3 },
                    { id: 'tester', label: '10 API Client', icon: Terminal },
                  ] as const).map((view) => {
                    const ViewIcon = view.icon;
                    return (
                      <button
                        key={view.id}
                        onClick={() => setEmulatorTab(view.id)}
                        className={`py-1 px-2.5 rounded border uppercase transition-all flex items-center gap-1.5 cursor-pointer font-bold tracking-wide ${
                          emulatorTab === view.id
                            ? 'bg-white border-white text-black font-extrabold'
                            : 'bg-black text-white/50 border-white/5 hover:text-white hover:border-white/10'
                        }`}
                      >
                        <ViewIcon className="w-3 h-3" />
                        <span>{view.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* View Container Display */}
              <div className="p-5 min-h-[350px] bg-[#050505]">
                
                {/* 1. AUTH SUB TAB */}
                {emulatorTab === 'auth' && (
                  <div className="flex flex-col items-center justify-center py-6 gap-4">
                    {isLoggedIn ? (
                      <div className="text-center space-y-4 max-w-md bg-black border border-white/10 p-5 rounded-lg">
                        <div className="w-12 h-12 bg-[#10b981]/15 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                          <User className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs uppercase font-mono tracking-widest text-white/50">Active JWT session OK</p>
                          <h4 className="text-sm font-black text-cyan-400 font-mono tracking-wider">{userEmail}</h4>
                          <p className="text-[10px] text-white/30 font-mono uppercase font-bold">Role: admin • Session token sync ok</p>
                        </div>
                        <button
                          onClick={() => {
                            setIsLoggedIn(false);
                            setApiLogs(prev => [`[API] POST /api/auth/logout (200 OK) - Session cleared in-memory`, ...prev]);
                          }}
                          className="py-1 px-4 bg-black border border-red-500/30 text-red-400 rounded hover:bg-red-500/10 transition-all font-mono text-xs uppercase"
                        >
                          Revoke Auth Token
                        </button>
                      </div>
                    ) : (
                      <div className="w-full max-w-sm bg-black border border-white/10 p-5 rounded-lg space-y-4 font-mono text-xs text-white">
                        <div className="text-center">
                          <h4 className="text-xs font-black uppercase text-white tracking-widest">JWT Portal Login</h4>
                          <p className="text-[9px] text-white/40 mt-1 uppercase font-bold">Endpoint: POST /api/auth/login</p>
                        </div>
                        <div className="space-y-2.5">
                          <div>
                            <label className="text-[9px] uppercase font-bold block mb-1">Email address</label>
                            <input
                              type="text"
                              placeholder="Enter email..."
                              value={loginInputEmail}
                              onChange={(e) => setLoginInputEmail(e.target.value)}
                              className="w-full bg-[#050505] border border-white/10 p-2 rounded text-xs focus:ring-1 focus:ring-cyan-400"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] uppercase font-bold block mb-1">Passcode keys</label>
                            <input
                              type="password"
                              placeholder="Key secret..."
                              value={loginInputPassword}
                              onChange={(e) => setLoginInputPassword(e.target.value)}
                              className="w-full bg-[#050505] border border-white/10 p-2 rounded text-xs focus:ring-1 focus:ring-cyan-400"
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (loginInputEmail) {
                              setUserEmail(loginInputEmail);
                            }
                            setIsLoggedIn(true);
                            setApiLogs(prev => [`[API] POST /api/auth/login (200 OK) - JWT assigned to client`, ...prev]);
                          }}
                          className="w-full py-1.5 bg-white text-black text-xs uppercase font-bold rounded hover:bg-cyan-400 transition-all cursor-pointer"
                        >
                          Execute Auth Request
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. SPRINT BOARD CRUD TAB */}
                {emulatorTab === 'board' && (
                  <div className="space-y-5">
                    
                    {/* Filter bars / CRUD controller header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-black/60 p-3 rounded border border-white/10 gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-grow max-w-md">
                        <div className="relative w-full">
                          <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-white/30" />
                          <input
                            type="text"
                            placeholder="Query tasks list..."
                            value={taskSearch}
                            onChange={(e) => setTaskSearch(e.target.value)}
                            className="w-full pl-7 pr-2.5 py-1 bg-black border border-white/10 rounded text-3xs font-mono placeholder:text-white/30 text-white"
                          />
                        </div>
                        <select
                          value={priorityFilter}
                          onChange={(e: any) => setPriorityFilter(e.target.value)}
                          className="bg-black border border-white/10 text-3xs font-mono p-1 rounded font-bold uppercase cursor-pointer text-white max-w-[120px]"
                        >
                          <option value="all">ALL PRIORITY</option>
                          <option value="high">HIGH ONLY</option>
                          <option value="med">MED ONLY</option>
                          <option value="low">LOW ONLY</option>
                        </select>
                      </div>

                      <button
                        onClick={() => setShowAddForm(true)}
                        className="py-1 px-3.5 bg-white hover:bg-cyan-400 hover:text-black transition-all cursor-pointer rounded text-3xs uppercase font-extrabold tracking-wider font-mono flex items-center gap-1 text-black shrink-0"
                      >
                        <Plus className="w-3 h-3 stroke-[2.5]" />
                        Create New Task
                      </button>
                    </div>

                    {/* Columns grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      {([
                        { id: 'todo', label: 'Todo queue', color: 'border-white/10 text-white/40' },
                        { id: 'progress', label: 'In Progress', color: 'border-cyan-500/20 text-cyan-400' },
                        { id: 'review', label: 'Verification', color: 'border-purple-500/20 text-purple-400' },
                        { id: 'done', label: 'Synchronized', color: 'border-emerald-500/20 text-emerald-400' },
                      ] as const).map(col => {
                        const colTasks = filteredTasks.filter(t => t.column === col.id);
                        return (
                          <div key={col.id} className="bg-black/40 border border-white/5 p-3 rounded flex flex-col gap-3 min-h-[200px]">
                            <div className="flex items-center justify-between border-b border-white/5 pb-1.5 select-none font-mono">
                              <span className={`text-3xs uppercase tracking-widest font-black ${col.color}`}>
                                {col.label}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-white/40">{colTasks.length}</span>
                            </div>

                            <div className="space-y-2 overflow-auto max-h-[220px]">
                              {colTasks.length === 0 ? (
                                <div className="text-[10px] uppercase tracking-wider text-center text-white/20 py-3 italic font-semibold">
                                  Empty Column
                                </div>
                              ) : (
                                colTasks.map(task => (
                                  <div key={task.id} className="bg-black border border-white/10 p-2.5 rounded font-mono text-[10px] space-y-2 flex flex-col justify-between hover:border-white/20 transition-all select-text">
                                    <div className="space-y-1">
                                      <div className="flex items-center justify-between text-2xs mb-0.5">
                                        <span className="text-[9px] text-cyan-400 font-extrabold uppercase">{task.id}</span>
                                        <span className={`text-[9px] uppercase px-1 rounded font-bold ${
                                          task.priority === 'high' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                          task.priority === 'med' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                          'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                        }`}>
                                          {task.priority}
                                        </span>
                                      </div>
                                      <h5 className="font-extrabold text-white text-[10px] line-clamp-1">{task.title}</h5>
                                      <p className="text-[9px] text-white/40 leading-normal line-clamp-2">{task.desc}</p>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-white/5 pt-1.5 mt-1">
                                      {/* Assigned email initials */}
                                      <span className="text-[8px] uppercase tracking-wider text-white/50 truncate max-w-[65px]" title={task.assignedTo}>
                                        {task.assignedTo.split('@')[0]}
                                      </span>

                                      {/* Dropdown column switch */}
                                      <div className="flex gap-1">
                                        <select
                                          value={task.column}
                                          onChange={(e) => changeTaskColumn(task.id, e.target.value as any)}
                                          className="bg-[#050505] border border-white/10 text-[8px] font-bold p-0.5 pr-2.5 max-w-[65px] h-4 rounded uppercase cursor-pointer text-white/70 hover:text-white"
                                        >
                                          <option value="todo">TODO</option>
                                          <option value="progress">PROG</option>
                                          <option value="review">REVI</option>
                                          <option value="done">DONE</option>
                                        </select>
                                        <button
                                          onClick={() => handleDeleteTask(task.id)}
                                          className="text-red-400 hover:text-red-300 p-0.5"
                                          title="Purge Task"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* CREATE TASK MODAL OVERLAY IN SIMULATION */}
                    {showAddForm && (
                      <div className="bg-black/95 border border-white/10 p-5 rounded-lg space-y-4 font-mono text-xs w-full max-w-md mx-auto relative mt-4">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                          <h4 className="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5" /> Scaffolding task
                          </h4>
                          <button onClick={() => setShowAddForm(false)} className="text-white/40 hover:text-white">
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <form onSubmit={handleAddTask} className="space-y-3 font-mono">
                          <div>
                            <label className="text-3xs uppercase font-extrabold text-white/50 block mb-1">Task Title</label>
                            <input
                              type="text"
                              value={newTitle}
                              onChange={(e) => setNewTitle(e.target.value)}
                              placeholder="Summary here..."
                              required
                              className="w-full bg-black border border-white/10 p-2 text-3xs font-bold font-mono focus:outline-hidden focus:ring-1 focus:ring-cyan-400 text-white"
                            />
                          </div>

                          <div>
                            <label className="text-3xs uppercase font-extrabold text-white/50 block mb-1">Detailed Description</label>
                            <textarea
                              value={newDesc}
                              onChange={(e) => setNewDesc(e.target.value)}
                              placeholder="Write trace notes..."
                              className="w-full bg-black border border-white/10 p-2 h-14 text-3xs font-mono font-medium focus:outline-hidden focus:ring-1 focus:ring-cyan-400 text-white"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-3xs uppercase font-extrabold text-white/50 block mb-1">Priority</label>
                              <select
                                value={newPriority}
                                onChange={(e: any) => setNewPriority(e.target.value)}
                                className="w-full bg-black border border-white/10 p-2 text-3xs font-mono font-bold uppercase text-white cursor-pointer"
                              >
                                <option value="low">Low</option>
                                <option value="med">Medium</option>
                                <option value="high">High</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-3xs uppercase font-extrabold text-white/50 block mb-1">Workspace Stage</label>
                              <select
                                value={newColumn}
                                onChange={(e: any) => setNewColumn(e.target.value)}
                                className="w-full bg-black border border-white/10 p-2 text-3xs font-mono font-bold uppercase text-white cursor-pointer"
                              >
                                <option value="todo">Todo</option>
                                <option value="progress">In Progress</option>
                                <option value="review">Verification</option>
                                <option value="done">Done</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex gap-2 justify-end pt-2">
                            <button
                              type="button"
                              onClick={() => setShowAddForm(false)}
                              className="py-1 px-3 bg-transparent border border-white/10 text-white/50 text-3xs font-bold uppercase hover:bg-white/5 rounded"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="py-1 px-4 bg-white text-black text-3xs font-black uppercase hover:bg-cyan-400 rounded cursor-pointer"
                            >
                              Append Task
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. WEBSOCKETS CHAT SIMULATOR */}
                {emulatorTab === 'chat' && (
                  <div className="space-y-4 max-w-xl mx-auto">
                    <div className="bg-black/60 border border-white/5 rounded-lg p-3 flex flex-col h-60 justify-between select-text">
                      <div className="space-y-2.5 overflow-auto flex-1 pr-1 font-mono text-[10px] scrollbar-thin max-h-[190px]">
                        {chatLog.map((chat) => (
                          <div
                            key={chat.id}
                            className={`flex flex-col max-w-[85%] ${
                              chat.sender === 'me'
                                ? 'ml-auto items-end bg-cyan-400/10 text-cyan-200 border border-cyan-400/10 rounded-br-none p-2 rounded'
                                : chat.sender === 'system'
                                ? 'mx-auto items-center bg-white/5 text-white/40 border border-white/5 text-center px-3 py-1 text-[8px] tracking-wide rounded uppercase font-bold'
                                : 'items-start bg-white/5 text-white/80 border border-white/10 rounded-bl-none p-2 rounded'
                            }`}
                          >
                            <p className="leading-relaxed whitespace-pre-wrap">{chat.msg}</p>
                            <span className="text-[7.5px] text-white/30 uppercase mt-1 font-bold">
                              {chat.sender === 'me' ? 'Local ME' : chat.sender === 'system' ? 'System Sync' : 'Remote Peer Node'} • {chat.time}
                            </span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendChat} className="border-t border-white/10 pt-2 flex gap-2 mt-2 font-mono">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Type command / chat payload..."
                          className="flex-1 bg-[#050505] border border-white/10 p-2 text-3xs font-bold text-white focus:outline-hidden focus:ring-1 focus:ring-cyan-400 placeholder:text-white/30"
                        />
                        <button
                          type="submit"
                          className="py-1.5 px-3 bg-white text-black text-3xs font-black uppercase hover:bg-cyan-400 rounded cursor-pointer flex items-center gap-1.5 shrink-0"
                        >
                          <Send className="w-3.5 h-3.5 fill-black" />
                          Publish Message
                        </button>
                      </form>
                    </div>

                    <p className="text-3xs text-center text-white/40 uppercase font-mono font-bold tracking-wider">
                      ✦ Demonstrates WebSocket/Socket.IO native mapping during binary compilation. Feature loss: 0
                    </p>
                  </div>
                )}

                {/* 4. PERFORMANCE STATISTICS TAB */}
                {emulatorTab === 'analytics' && (
                  <div className="space-y-4 font-mono select-none">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-black/80 border border-white/10 p-3.5 rounded">
                        <span className="text-3xs uppercase tracking-widest font-black text-white/40">API Executions</span>
                        <h4 className="text-lg font-black text-white mt-1">{totalApiTicks} ticks</h4>
                        <p className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 mt-2 rounded inline-block text-[9px] tracking-wide uppercase font-bold">
                          HTTP/2 Gateway Active
                        </p>
                      </div>

                      <div className="bg-black/80 border border-white/10 p-3.5 rounded">
                        <span className="text-3xs uppercase tracking-widest font-black text-white/40">Host CPU Thread Load</span>
                        <h4 className="text-lg font-black text-purple-400 mt-1">{currentCpu}%</h4>
                        <p className="text-[10px] text-white/30 mt-2 block font-mono uppercase font-bold">
                          Thread safety pool [4] ok
                        </p>
                      </div>

                      <div className="bg-black/80 border border-white/10 p-3.5 rounded">
                        <span className="text-3xs uppercase tracking-widest font-black text-white/40">DB In-Memory fallback</span>
                        <h4 className="text-lg font-black text-cyan-400 mt-1">99.9% Sync</h4>
                        <p className="text-[10px] text-white/30 mt-2 block font-mono uppercase font-bold">
                          Store holding {tasks.length} items
                        </p>
                      </div>
                    </div>

                    {/* Chart simulator displaying fast access speeds */}
                    <div className="bg-black/40 border border-white/5 p-4 rounded-lg flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-3xs uppercase tracking-widest font-black text-white/40">
                          Execution latency overview: In-Memory cache vs MongoDB
                        </span>
                        <div className="flex items-center gap-3 text-[9px] font-bold uppercase">
                          <span className="flex items-center gap-1.5 text-cyan-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> In-Memory (0.15ms)
                          </span>
                          <span className="flex items-center gap-1.5 text-white/40">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span> MongoDB direct (45.2ms)
                          </span>
                        </div>
                      </div>

                      {/* Pure inline responsive SVG graph */}
                      <div className="h-28 relative">
                        <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="latencyGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.25} />
                              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>

                          {/* Base line */}
                          <line x1="0" y1="95" x2="500" y2="95" stroke="#222222" strokeWidth="1" />

                          {/* Latency line compiled points */}
                          <path
                            d={`M 0 ${95 - latencyHistory[0] * 350} 
                               L 50 ${95 - latencyHistory[1] * 350} 
                               L 100 ${95 - latencyHistory[2] * 350} 
                               L 150 ${95 - latencyHistory[3] * 350} 
                               L 200 ${95 - latencyHistory[4] * 350} 
                               L 250 ${95 - latencyHistory[5] * 350} 
                               L 300 ${95 - latencyHistory[6] * 350} 
                               L 350 ${95 - latencyHistory[7] * 350} 
                               L 400 ${95 - latencyHistory[8] * 350} 
                               L 450 ${95 - (latencyHistory[8] - 0.02) * 350} 
                               L 500 ${95 - latencyHistory[8] * 350}`}
                            fill="url(#latencyGlow)"
                            stroke="#22d3ee"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute top-1 left-2 text-[8px] text-white/30 uppercase">Telemetry feed stream ms</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. 10 API CLIENT TESTING PLAYGROUND */}
                {emulatorTab === 'tester' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 font-mono select-text">
                    
                    {/* Select Route list input */}
                    <div className="md:col-span-4 flex flex-col gap-3">
                      <span className="text-3xs uppercase tracking-widest font-black text-white/40 block">
                        Select Core API Route
                      </span>

                      <div className="flex flex-col gap-1 overflow-auto max-h-[220px] pr-1">
                        {([
                          'GET /api/tasks',
                          'POST /api/tasks',
                          'PUT /api/tasks/:id',
                          'DELETE /api/tasks/:id',
                          'POST /api/auth/register',
                          'POST /api/auth/login',
                          'GET /api/users/me',
                          'GET /api/analytics/kpis',
                          'POST /api/chat/message',
                          'GET /health',
                        ]).map((route) => (
                          <button
                            key={route}
                            onClick={() => {
                              setSelectedEndpoint(route);
                              setApiResponseTime(null);
                              setApiResponseBody('');
                            }}
                            className={`w-full text-left py-1.5 px-2 rounded font-mono text-3xs border transition-colors cursor-pointer font-bold ${
                              selectedEndpoint === route
                                ? 'bg-white border-white text-black font-extrabold'
                                : 'bg-black text-white/60 border-white/5 hover:text-white hover:bg-white/5 hover:border-white/10'
                            }`}
                          >
                            {route}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={handleExecuteAPI}
                        className="py-1.5 bg-cyan-500 text-black text-2xs uppercase tracking-wider font-black rounded hover:bg-cyan-400 cursor-pointer flex items-center justify-center gap-1 mt-1 transition-all hover:scale-[1.01]"
                      >
                        <Send className="w-3.5 h-3.5 fill-black" />
                        Execute Router
                      </button>
                    </div>

                    {/* Output Viewer payload panel */}
                    <div className="md:col-span-8 flex flex-col justify-between bg-black border border-white/10 rounded overflow-hidden min-h-[240px]">
                      
                      <div className="bg-[#050505] p-2 px-3 border-b border-white/10 flex items-center justify-between text-3xs text-white/40">
                        <span className="font-bold">RESPONSE HEADERS (application/json)</span>
                        {apiResponseTime !== null && (
                          <span className="text-emerald-400 font-extrabold uppercase animate-pulse">
                            Response Time: {apiResponseTime}ms
                          </span>
                        )}
                      </div>

                      <div className="flex-1 p-3 text-3xs leading-relaxed overflow-auto max-h-[170px] bg-[#070707]">
                        {apiResponseBody ? (
                          <pre className="text-emerald-400 font-mono select-all">
                            <code>{apiResponseBody}</code>
                          </pre>
                        ) : (
                          <div className="text-white/20 justify-center h-28 flex items-center text-center italic uppercase font-semibold">
                            Select a target route and execute telemetry query.
                          </div>
                        )}
                      </div>

                      <div className="bg-[#050505] p-2 px-3 border-t border-white/10 text-[8px] uppercase font-bold text-white/30 flex items-center justify-between select-none">
                        <span>Replicated thread pool size: [4] active</span>
                        <span>Compacted binary frame</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sub client dynamic logs waterfall grid */}
              <div className="border-t border-white/10 bg-[#070707] p-3 text-3xs font-mono select-text flex flex-col gap-2">
                <div className="flex items-center justify-between text-white/30 border-b border-white/5 pb-1">
                  <span className="font-extrabold uppercase tracking-widest flex items-center gap-1">
                    <History className="w-3 h-3 text-cyan-400" />
                    LIVE TELEMETRY TRANSACTION STREAM LOGS
                  </span>
                  <span>TICKS INCREMENTING: {totalApiTicks} EVENTS</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60px] overflow-auto scrollbar-thin">
                  {apiLogs.map((log, idx) => (
                    <div key={idx} className="flex justify-between border-l border-white/10 pl-2 text-white/60">
                      <span className="truncate">{log}</span>
                      <span className="text-white/20 ml-2 italic whitespace-nowrap">06-06 13:28</span>
                    </div>
                  ))}
                  {apiLogs.length === 0 && (
                    <div className="text-white/20 italic col-span-2 text-center py-2 uppercase font-bold">
                      No API transaction logs captured yet. Execute tests or manipulate board tasks.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* EXPANDABLE SOURCE CODES DRAWER UNDER EMULATOR */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden flex flex-col font-mono text-2xs text-white">
              
              <div className="bg-[#050505] border-b border-white/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <FolderTree className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold text-white uppercase tracking-wider text-3xs">
                    Generated deployment configurations
                  </span>
                </div>

                <div className="flex gap-1.5 font-mono text-[9px]">
                  {([
                    { id: 'quikdb', label: 'quikdb.json' },
                    { id: 'dockerfile', label: 'Dockerfile' },
                    { id: 'main_code', label: targetLang === 'go' ? 'main.go' : targetLang === 'rust' ? 'main.rs' : 'client.zig' }
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveCodeTab(tab.id as any)}
                      className={`py-1 px-3 border rounded transition-all cursor-pointer font-bold ${
                        activeCodeTab === tab.id
                          ? 'bg-white border-white text-black font-extrabold'
                          : 'bg-black text-white/50 border-white/5 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Visual file layout card sidebar */}
                <div className="md:col-span-3 border-r border-white/5 p-4 flex flex-col justify-between bg-black/40">
                  <div className="space-y-3.5">
                    <span className="text-3xs uppercase tracking-widest font-black text-white/40 block">
                      Target specifications
                    </span>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-white/50">Language:</span>
                        <span className="text-cyan-400 uppercase font-bold">{targetLang}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-white/50">Base:</span>
                        <span className="text-emerald-400 uppercase font-bold">{targetLang === 'go' ? 'scratch' : 'alpine'}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-1">
                        <span className="text-white/50">Network:</span>
                        <span className="text-purple-400 uppercase font-bold">PORT 3000</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyCode(currentCodeSnippet)}
                    className="py-1 px-3 bg-white hover:bg-cyan-400 text-black text-3xs font-black uppercase tracking-wider rounded cursor-pointer mt-5 flex items-center justify-center gap-1 transition-all"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied OK
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Code Spec
                      </>
                    )}
                  </button>
                </div>

                {/* Main Code View block output workspace */}
                <div className="md:col-span-9 bg-black text-white p-4 h-56 overflow-auto scrollbar-thin flex flex-col justify-between select-all leading-relaxed font-mono text-[10px]">
                  <pre className="text-emerald-400">
                    <code>{currentCodeSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
