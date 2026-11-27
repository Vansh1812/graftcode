import React, { useState } from "react";
import { 
  GitMerge, 
  Cpu, 
  Play, 
  Code, 
  Layers, 
  CheckCircle2, 
  Loader2, 
  Terminal, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  Sparkles, 
  Activity, 
  FileCode,
  ShieldCheck,
  Zap,
  Server,
  Package,
  Radio,
  Workflow,
  Globe
} from "lucide-react";

interface CodeNode {
  id: string;
  name: string;
  type: "api" | "component" | "database" | "middleware";
  code: string;
  connectedTo: string[];
}

interface GraftPackage {
  name: string;
  version: string;
  description: string;
  installed: boolean;
  author: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<"workspace" | "registry" | "hypertube" | "mcp" | "logs">("workspace");
  
  const [nodes, setNodes] = useState<CodeNode[]>([
    {
      id: "node-1",
      name: "AuthService.ts",
      type: "api",
      code: `// Graftcode Direct Service Contract\nexport const AuthService = {\n  async validateToken(token: string) {\n    return { userId: 'usr_9921', role: 'admin' };\n  }\n};`,
      connectedTo: ["node-2"]
    },
    {
      id: "node-2",
      name: "UserStore.ts",
      type: "database",
      code: `// Hypertube Data Layer\nexport const UserStore = {\n  async findById(id: string) {\n    return { id, name: 'Vansh Saxena', email: 'vansh@graftcode.dev' };\n  }\n};`,
      connectedTo: ["node-3"]
    },
    {
      id: "node-3",
      name: "AiGateway.ts",
      type: "middleware",
      code: `// Autonomous AI Engine & MCP Bridge\nexport const AiGateway = {\n  async executePrompt(prompt: string) {\n    return { response: 'Processed via Graftcode Hypertube' };\n  }\n};`,
      connectedTo: []
    }
  ]);

  const [graftPackages, setGraftPackages] = useState<GraftPackage[]>([
    { name: "@graftcode/auth", version: "2.4.0", description: "Zero-boilerplate token validation & RBAC graft", installed: true, author: "Graftcode Core" },
    { name: "@graftcode/db-pool", version: "1.8.2", description: "Hypertube PostgreSQL & SQLite pooled connector", installed: true, author: "Graftcode Data" },
    { name: "@graftcode/ai-gateway", version: "3.1.0", description: "Direct AI & MCP tool dispatcher", installed: true, author: "AI Labs" },
    { name: "@graftcode/event-bus", version: "1.2.0", description: "Distributed pub/sub event mesh over Hypertube", installed: false, author: "Mesh Team" }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-1");
  const [prompt, setPrompt] = useState<string>("Refactor the service contracts to utilize Graftcode direct method invocation over Hypertube.");
  const [targetModel, setTargetModel] = useState<string>("gemini-4-neon");
  const [loading, setLoading] = useState<boolean>(false);
  const [agentResult, setAgentResult] = useState<{
    output: string;
    steps: any[];
    interactionId?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [topology, setTopology] = useState<"monolith" | "distributed" | "edge">("monolith");
  const [logs, setLogs] = useState<Array<{ timestamp: string; message: string; type: 'info' | 'success' | 'error' }>>([
    { timestamp: new Date().toLocaleTimeString(), message: "Graftcode Engine initialized with Hypertube v3 protocol.", type: "info" }
  ]);

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const addLog = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setLogs(prev => [{ timestamp: new Date().toLocaleTimeString(), message, type }, ...prev]);
  };

  const handleRunAgent = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    addLog(`Initiating Autonomous Code Splicer with engine: ${targetModel}`, "info");

    try {
      const codeContext = nodes.map(n => `// Node: ${n.name} (${n.type})\n${n.code}`).join("\n\n");
      
      const res = await fetch("/api/graft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          codeContext,
          targetModel
        })
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Agent execution failed.");
      }

      setAgentResult({
        output: data.output,
        steps: data.steps,
        interactionId: data.interactionId
      });
      addLog(`Autonomous Code Splicer completed successfully (ID: ${data.interactionId})`, "success");
    } catch (err: any) {
      setError(err.message);
      addLog(`Execution error: ${err.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleAddNode = () => {
    const newId = `node-${Date.now()}`;
    const newNode: CodeNode = {
      id: newId,
      name: `Service_${nodes.length + 1}.ts`,
      type: "component",
      code: `// Graftcode Service Contract\nexport const CustomService = {\n  async invoke(payload: any) {\n    return payload;\n  }\n};`,
      connectedTo: []
    };
    setNodes([...nodes, newNode]);
    setSelectedNodeId(newId);
    addLog(`Created new Graftcode service node: ${newNode.name}`, "info");
  };

  const handleDeleteNode = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (nodes.length <= 1) return;
    const updated = nodes.filter(n => n.id !== id);
    setNodes(updated);
    if (selectedNodeId === id) {
      setSelectedNodeId(updated[0].id);
    }
    addLog(`Removed node ${id}`, "info");
  };

  const handleTogglePackage = (packageName: string) => {
    setGraftPackages(graftPackages.map(pkg => {
      if (pkg.name === packageName) {
        const nextState = !pkg.installed;
        addLog(nextState ? `Installed graft package: ${pkg.name}` : `Uninstalled graft package: ${pkg.name}`, "info");
        return { ...pkg, installed: nextState };
      }
      return pkg;
    }));
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Bar Contract */}
      <header className="flex items-center justify-between gap-8 px-6 py-4 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GitMerge className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
              GraftCode
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs text-indigo-400 font-mono bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/50">
              graftcode.com Integration
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <button 
            onClick={() => setActiveTab("workspace")}
            className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'workspace' ? 'text-white font-semibold' : 'hover:text-slate-200'}`}
          >
            Workspace
          </button>
          <button 
            onClick={() => setActiveTab("registry")}
            className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'registry' ? 'text-white font-semibold' : 'hover:text-slate-200'}`}
          >
            Graft Registry
          </button>
          <button 
            onClick={() => setActiveTab("hypertube")}
            className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'hypertube' ? 'text-white font-semibold' : 'hover:text-slate-200'}`}
          >
            Hypertube
          </button>
          <button 
            onClick={() => setActiveTab("mcp")}
            className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'mcp' ? 'text-white font-semibold' : 'hover:text-slate-200'}`}
          >
            MCP Agents
          </button>
          <button 
            onClick={() => setActiveTab("logs")}
            className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'logs' ? 'text-white font-semibold' : 'hover:text-slate-200'}`}
          >
            Logs
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleAddNode}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-600/30 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Service Contract</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 max-w-[1600px] w-full mx-auto gap-6">
        
        {activeTab === "workspace" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
            
            {/* Left Column: Service Contracts (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    <span>Graftcode Service Contracts</span>
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">{nodes.length} Active</span>
                </div>

                <div className="flex flex-col gap-3">
                  {nodes.map(node => (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                        selectedNodeId === node.id
                          ? "bg-indigo-950/40 border-indigo-500/50 shadow-md shadow-indigo-950"
                          : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          node.type === 'api' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          node.type === 'database' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          node.type === 'middleware' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        }`}>
                          {node.type === 'api' ? <Server className="w-4 h-4" /> :
                           node.type === 'database' ? <Activity className="w-4 h-4" /> :
                           <Code className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-200 group-hover:text-white">
                            {node.name}
                          </div>
                          <div className="text-xs text-slate-400 capitalize">
                            {node.type} module
                          </div>
                        </div>
                      </div>

                      {nodes.length > 1 && (
                        <button
                          onClick={(e) => handleDeleteNode(node.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 transition-all rounded-lg hover:bg-red-950/30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Inspector */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 backdrop-blur shadow-xl flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-semibold text-slate-200">{selectedNode.name}</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(selectedNode.code)}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="relative flex-1 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-indigo-200 overflow-x-auto">
                  <textarea
                    value={selectedNode.code}
                    onChange={(e) => {
                      const updatedCode = e.target.value;
                      setNodes(nodes.map(n => n.id === selectedNode.id ? { ...n, code: updatedCode } : n));
                    }}
                    className="w-full h-full bg-transparent resize-none focus:outline-none text-slate-200 font-mono leading-relaxed"
                    rows={10}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Autonomous Splicer & Studio (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                    <h2 className="text-base font-semibold text-white">Graftcode Autonomous Splicer & Engine</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Engine:</span>
                    <select
                      value={targetModel}
                      onChange={(e) => setTargetModel(e.target.value)}
                      className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-mono"
                    >
                      <option value="gemini-4-neon">Engine v4.2 (Neon)</option>
                      <option value="gemini-4-carbon">Engine v4.8 (Carbon)</option>
                      <option value="gemini-4-hydrogen">Engine v4.0 (Hydrogen)</option>
                      <option value="gemini-3.8-flash">Engine v3.8 (Standard)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
                      Graftcode Direct Invocation Prompt
                    </label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="Describe how to graft or refactor the backend contracts..."
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Hypertube Transport & Secure Sandbox Active</span>
                    </div>

                    <button
                      onClick={handleRunAgent}
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-600/30 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Running Autonomous Graft...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" />
                          <span>Run Autonomous Graft</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl text-xs text-red-300">
                    {error}
                  </div>
                )}
              </div>

              {agentResult && (
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur shadow-xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <h3 className="text-sm font-semibold text-white">Graftcode Execution Output</h3>
                    </div>
                    {agentResult.interactionId && (
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                        ID: {agentResult.interactionId}
                      </span>
                    )}
                  </div>

                  {agentResult.steps && agentResult.steps.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hypertube & Splicer Steps</span>
                      <div className="flex flex-wrap gap-2">
                        {agentResult.steps.map((st, i) => (
                          <div key={i} className="text-xs bg-slate-950 text-indigo-300 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-mono">
                            <Activity className="w-3.5 h-3.5 text-indigo-400" />
                            <span className="capitalize">{st.type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-[400px] overflow-y-auto leading-relaxed whitespace-pre-wrap">
                    {agentResult.output}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {activeTab === "registry" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {graftPackages.map((pkg, idx) => (
              <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/50 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-mono text-indigo-400 font-bold">{pkg.name}</span>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">v{pkg.version}</span>
                  </div>
                  <p className="text-sm text-slate-300 mb-4">{pkg.description}</p>
                  <span className="text-xs text-slate-500">Author: {pkg.author}</span>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${pkg.installed ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60' : 'bg-slate-800 text-slate-400'}`}>
                    {pkg.installed ? 'Grafted & Active' : 'Available'}
                  </span>
                  <button
                    onClick={() => handleTogglePackage(pkg.name)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      pkg.installed 
                        ? 'bg-red-950/40 text-red-300 border border-red-800/50 hover:bg-red-900/50' 
                        : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm shadow-indigo-600/30'
                    }`}
                  >
                    {pkg.installed ? 'Uninstall Graft' : 'Install Graft'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "hypertube" && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 backdrop-blur shadow-xl flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <Radio className="w-6 h-6 text-indigo-400" />
                <div>
                  <h2 className="text-lg font-bold text-white">Hypertube™ Binary Transport Topology</h2>
                  <p className="text-xs text-slate-400">Zero-boilerplate binary communication layer connecting frontend directly to backend modules.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                {(["monolith", "distributed", "edge"] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => {
                      setTopology(t);
                      addLog(`Switched Hypertube topology to: ${t}`, "info");
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${topology === t ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col gap-3">
                <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">Transport Protocol</span>
                <span className="text-base font-bold text-emerald-400 font-mono">Hypertube v3.8 Binary</span>
                <p className="text-xs text-slate-400">Zero REST/gRPC serialization overhead. Direct memory & network function dispatch.</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col gap-3">
                <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">Active Topology</span>
                <span className="text-base font-bold text-indigo-400 font-mono capitalize">{topology} Mode</span>
                <p className="text-xs text-slate-400">Switches between in-memory execution and distributed microservices seamlessly via configuration.</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col gap-3">
                <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">Invocation Latency</span>
                <span className="text-base font-bold text-violet-400 font-mono">0.14 ms avg</span>
                <p className="text-xs text-slate-400">Direct TypeScript/Node method bridging with full IDE IntelliSense safety.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mcp" && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 backdrop-blur shadow-xl flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <Workflow className="w-6 h-6 text-indigo-400" />
              <div>
                <h2 className="text-lg font-bold text-white">Model Context Protocol (MCP) Auto-Exposure</h2>
                <p className="text-xs text-slate-400">Graftcode automatically exposes backend service contracts as MCP tools for autonomous reasoning modules.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col gap-2">
                <span className="text-xs font-mono text-indigo-400 font-semibold">tool://graftcode/auth.validateToken</span>
                <p className="text-xs text-slate-400">Exposes authentication contract directly to autonomous modules without custom API wrappers.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col gap-2">
                <span className="text-xs font-mono text-indigo-400 font-semibold">tool://graftcode/db.query</span>
                <p className="text-xs text-slate-400">Hypertube pooled database connector exposed securely to code execution loops.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "logs" && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-semibold text-white">Graftcode Engine Logs</h3>
              </div>
              <button
                onClick={() => setLogs([])}
                className="text-xs text-slate-400 hover:text-white px-3 py-1 rounded bg-slate-800"
              >
                Clear Logs
              </button>
            </div>

            <div className="flex flex-col gap-2 font-mono text-xs max-h-[500px] overflow-y-auto">
              {logs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-slate-500 shrink-0">{log.timestamp}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold shrink-0 ${
                    log.type === 'success' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                    log.type === 'error' ? 'bg-red-950 text-red-400 border border-red-800' :
                    'bg-indigo-950 text-indigo-400 border border-indigo-800'
                  }`}>
                    {log.type}
                  </span>
                  <span className="text-slate-300 break-all">{log.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 px-6 py-4 text-center text-xs text-slate-500">
        GraftCode Studio integrated with graftcode.com technology.
      </footer>
    </div>
  );
}
