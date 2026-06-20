"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Cpu, Terminal, Users, Bell, Wifi, Settings, Zap, 
  CheckCircle, MessageSquare, Database, TrendingUp, ShieldAlert,
  Server, RefreshCw, Send, Plus, Trash2, ArrowUpRight
} from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  company: string;
  topic: string;
  status: 'pending' | 'routing' | 'solved';
  timestamp: string;
  message: string;
}

interface LogEntry {
  id: string;
  time: string;
  type: 'info' | 'sys' | 'warning' | 'ai';
  message: string;
}

export default function TelemetryHub() {
  // Simulator states
  const [cpu, setCpu] = useState(48);
  const [ram, setRam] = useState(62);
  const [network, setNetwork] = useState(124); // Requests/sec
  const [threatLevel, setThreatLevel] = useState<'low' | 'medium' | 'high'>('low');
  const [nodes, setNodes] = useState<string[]>(['AWS-EU-01', 'GCP-US-02', 'AZURE-AS-01']);
  
  // Real-time log states
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: '1', time: '23:34:01', type: 'sys', message: 'Sistema de orquestación inicializado correctamente.' },
    { id: '2', time: '23:34:05', type: 'info', message: 'Conectado a la red de malla descentralizada.' },
    { id: '3', time: '23:34:10', type: 'ai', message: 'Agente IA (Model V4) listo para procesar consultas.' }
  ]);

  // CRM Contacts state
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 'c1',
      name: 'Sofía Valenzuela',
      company: 'NeoBank Latam',
      topic: 'Migración Core Bancario a Serverless',
      status: 'pending',
      timestamp: 'Hace 5 min',
      message: 'Necesitamos rediseñar nuestra infraestructura legacy de transacciones hacia Google Cloud Bigtable y funciones sin servidor.'
    },
    {
      id: 'c2',
      name: 'Mauricio K.',
      company: 'Logix Logistics',
      topic: 'Optimización de Rutas con IA',
      status: 'routing',
      timestamp: 'Hace 12 min',
      message: 'Buscamos integrar modelos predictivos LLM y algoritmos genéticos para optimizar el ruteo de 5,000 camiones en tiempo real.'
    },
    {
      id: 'c3',
      name: 'Elena Rostova',
      company: 'BioPharma Tech',
      topic: 'Arquitectura de Datos Ómicos',
      status: 'solved',
      timestamp: 'Hace 1 hora',
      message: 'Consultoría para estructurar pipelines de secuenciación genética sobre arquitecturas híbridas multinube.'
    }
  ]);

  // New lead form inputs
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadCompany, setNewLeadCompany] = useState('');
  const [newLeadTopic, setNewLeadTopic] = useState('Consultoría IA');
  const [newLeadMsg, setNewLeadMsg] = useState('');

  // Selected contact detail
  const [activeContactId, setActiveContactId] = useState<string | null>('c1');

  // Chart data (simulated page visits hourly)
  const [visitsData, setVisitsData] = useState([30, 45, 38, 55, 62, 58, 70, 85, 80, 95, 110, 105]);

  // Periodic simulator loop
  useEffect(() => {
    const timer = setInterval(() => {
      // Random walk for CPU and RAM
      setCpu(prev => {
        const change = Math.floor(Math.random() * 9) - 4; // -4 to +4
        const next = Math.max(10, Math.min(95, prev + change));
        return next;
      });

      setRam(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(20, Math.min(90, prev + change));
      });

      setNetwork(prev => {
        const change = Math.floor(Math.random() * 15) - 7;
        return Math.max(80, Math.min(300, prev + change));
      });

      // Fluctuate visits chart
      setVisitsData(prev => {
        const next = [...prev.slice(1)];
        const lastVal = prev[prev.length - 1];
        const change = Math.floor(Math.random() * 21) - 10;
        next.push(Math.max(20, Math.min(200, lastVal + change)));
        return next;
      });

      // Add a simulated log occasionally
      const sysLogMessages = [
        'Análisis de vulnerabilidad completado: 0 amenazas críticas.',
        'Escalado automático activado en GCP-US-02. Carga: 84%.',
        'Consumo API Gemini 1.5 Pro dentro del límite optimizado.',
        'Compilación de bundle completada con éxito. Latencia CDN: 12ms.',
        'Agente IA resolvió consulta técnica sobre Terraform en 890ms.',
        'FinOps detectó 14% de sobredimensionamiento en clúster Kubernetes.'
      ];

      if (Math.random() > 0.6) {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        const randomMsg = sysLogMessages[Math.floor(Math.random() * sysLogMessages.length)];
        const types: ('info' | 'sys' | 'warning' | 'ai')[] = ['info', 'sys', 'ai'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        
        setLogs(prev => [
          ...prev.slice(-20), // limit log entries
          { id: Math.random().toString(), time: timeStr, type: chosenType, message: randomMsg }
        ]);
      }

    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Alert simulation triggers
  const triggerTrafficSpike = () => {
    setCpu(92);
    setNetwork(450);
    setThreatLevel('medium');
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { 
        id: Math.random().toString(), 
        time: timeStr, 
        type: 'warning', 
        message: 'ALERTA: Tráfico masivo detectado. Acelerando balanceador Edge Cloudflare...' 
      }
    ]);
  };

  const addNode = () => {
    if (nodes.length >= 6) return;
    const locationList = ['AWS-SA-01', 'GCP-EU-03', 'AZURE-USWEST-04', 'DESCENTRALIZED-09'];
    const randomLoc = locationList[Math.floor(Math.random() * locationList.length)];
    if (!nodes.includes(randomLoc)) {
      setNodes(prev => [...prev, randomLoc]);
      setRam(prev => Math.min(90, prev + 8));
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      setLogs(prev => [
        ...prev,
        { id: Math.random().toString(), time: timeStr, type: 'sys', message: `Nodo de cómputo ${randomLoc} acoplado con éxito.` }
      ]);
    }
  };

  const removeNode = (nodeToRemove: string) => {
    setNodes(prev => prev.filter(n => n !== nodeToRemove));
    setRam(prev => Math.max(20, prev - 6));
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { id: Math.random().toString(), time: timeStr, type: 'sys', message: `Nodo ${nodeToRemove} desconectado y drenado.` }
    ]);
  };

  // Add a new lead from the local SRE console
  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadCompany) return;

    const newContact: Contact = {
      id: 'c_' + Date.now(),
      name: newLeadName,
      company: newLeadCompany,
      topic: newLeadTopic,
      status: 'pending',
      timestamp: 'Recién creado',
      message: newLeadMsg || 'Solicitud de contacto ingresada manualmente a través de la terminal SRE.'
    };

    setContacts(prev => [newContact, ...prev]);
    setActiveContactId(newContact.id);
    
    // Log deployment
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { id: Math.random().toString(), time: timeStr, type: 'info', message: `Nuevo Lead CRM inyectado: ${newLeadName} (${newLeadCompany})` }
    ]);

    // Reset fields
    setNewLeadName('');
    setNewLeadCompany('');
    setNewLeadMsg('');
  };

  // Delete lead
  const deleteLead = (id: string, name: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    if (activeContactId === id) {
      setActiveContactId(null);
    }
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { id: Math.random().toString(), time: timeStr, type: 'warning', message: `Lead removido de la cola SRE: ${name}` }
    ]);
  };

  // Change contact status
  const updateStatus = (id: string, nextStatus: 'pending' | 'routing' | 'solved') => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, status: nextStatus } : c));
  };

  const selectedContact = contacts.find(c => c.id === activeContactId);

  // SVG Chart path calculators
  const maxVisits = 200;
  const chartWidth = 500;
  const chartHeight = 80;
  
  const getSvgPath = () => {
    if (visitsData.length === 0) return '';
    return visitsData.map((val, idx) => {
      const x = (idx / (visitsData.length - 1)) * chartWidth;
      const y = chartHeight - (val / maxVisits) * chartHeight;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const getSvgAreaPath = () => {
    const linePath = getSvgPath();
    if (!linePath) return '';
    return `${linePath} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full glass-panel rounded-3xl p-6 lg:p-8 border border-cyan-500/20 relative overflow-hidden"
    >
      {/* Background glow flares */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#00f3ff]/10 to-[#8b5cf6]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#ff007f]/5 to-[#00f3ff]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Control Panel Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center animate-pulse">
            <Activity className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-orbitron font-bold tracking-wider text-xl text-white">NÚCLEO DE TELEMETRÍA SRE</h2>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-display">Monitoreo en tiempo real de agentes autónomos, leads e infraestructura</p>
          </div>
        </div>

        {/* Dashboard quick action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={triggerTrafficSpike}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all hover:scale-105"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Simular Pico de Tráfico
          </button>
          <button 
            onClick={addNode}
            disabled={nodes.length >= 6}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              nodes.length >= 6 
                ? 'bg-zinc-800 border-zinc-700 text-zinc-500 cursor-not-allowed'
                : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:scale-105'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            Acoplar Nodo IA
          </button>
        </div>
      </div>

      {/* Main Grid: 3 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COL 1: Infra & System Metrics */}
        <div className="flex flex-col gap-6 bg-slate-950/40 border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-violet-400" /> INFRAESTRUCTURA HÍBRIDA
            </h3>
            <span className="text-[10px] bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded font-mono">
              Nodos: {nodes.length}/6
            </span>
          </div>

          {/* Gauges & Progress bars */}
          <div className="flex flex-col gap-4">
            {/* CPU */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Carga CPU Global</span>
                <span className={`font-bold ${cpu > 80 ? 'text-red-400' : cpu > 60 ? 'text-amber-400' : 'text-cyan-400'}`}>{cpu}%</span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${cpu}%` }}
                  transition={{ duration: 0.5 }}
                  className={`h-full rounded-full ${
                    cpu > 80 
                      ? 'bg-gradient-to-r from-red-500 to-rose-600 shadow-[0_0_10px_rgba(239,68,68,0.5)]' 
                      : cpu > 60 
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                        : 'bg-gradient-to-r from-cyan-400 to-cyan-500'
                  }`}
                />
              </div>
            </div>

            {/* RAM */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Memoria Asignada</span>
                <span className="text-violet-400 font-bold">{ram}%</span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${ram}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600 shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                />
              </div>
            </div>

            {/* Network load */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Peticiones de Red</span>
                <span className="text-emerald-400 font-bold">{network} req/s</span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (network / 300) * 100)}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Connected Computing Nodes */}
          <div className="mt-2 border-t border-white/5 pt-4">
            <span className="text-[10px] tracking-wider font-semibold text-slate-500 uppercase block mb-3 font-orbitron">Clúster Activo</span>
            <div className="flex flex-col gap-2">
              <AnimatePresence>
                {nodes.map(node => (
                  <motion.div
                    key={node}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center justify-between bg-slate-900/60 border border-white/5 rounded-lg p-2.5 hover:border-cyan-500/20 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Server className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-xs font-mono font-bold text-slate-300">{node}</span>
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <button 
                      onClick={() => removeNode(node)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/10 text-red-400 transition-all"
                      title="Apagar nodo"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Real-time Graphic for Visitas (SVG) */}
          <div className="mt-auto pt-4 border-t border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-orbitron font-semibold text-slate-400 tracking-wider">VISITAS EN VIVO (24H)</span>
              <span className="text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +14.2%
              </span>
            </div>
            <div className="h-20 w-full bg-slate-900/50 border border-white/5 rounded-lg overflow-hidden relative">
              <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                {/* Area Gradient */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00f3ff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d={getSvgAreaPath()} fill="url(#chartGrad)" />
                <path d={getSvgPath()} fill="none" stroke="#00f3ff" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* COL 2: CRM & Contact Leads Panel */}
        <div className="flex flex-col gap-6 bg-slate-950/40 border border-white/5 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" /> CONTACTOS Y LEADS CRM
            </h3>
            <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded font-mono">
              Registros: {contacts.length}
            </span>
          </div>

          {/* Scrollable List of Contacts */}
          <div className="flex flex-col gap-3 max-h-[360px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {contacts.map(c => (
                <motion.div
                  key={c.id}
                  layoutId={c.id}
                  onClick={() => setActiveContactId(c.id)}
                  className={`cursor-pointer rounded-xl p-3 border text-left transition-all duration-300 ${
                    activeContactId === c.id
                      ? 'bg-gradient-to-r from-cyan-950/40 to-slate-950 border-cyan-500/40 shadow-[0_0_15px_rgba(0,243,255,0.05)]'
                      : 'bg-slate-900/40 border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono text-slate-400 font-medium">{c.timestamp}</span>
                    <span className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-bold font-mono ${
                      c.status === 'pending'
                        ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                        : c.status === 'routing'
                          ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 animate-pulse'
                          : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    }`}>
                      {c.status === 'pending' ? 'Pendiente' : c.status === 'routing' ? 'Ruteando IA' : 'Resuelto'}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white tracking-wide">{c.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{c.company} — <span className="text-cyan-400">{c.topic}</span></p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Quick Simulation Lead Injector Form */}
          <form onSubmit={handleCreateLead} className="mt-auto border-t border-white/5 pt-4 flex flex-col gap-3">
            <span className="text-[10px] tracking-wider font-semibold text-slate-500 uppercase block font-orbitron">Inyectar Lead de Prueba</span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Nombre"
                value={newLeadName}
                onChange={e => setNewLeadName(e.target.value)}
                className="bg-slate-900 border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40"
              />
              <input
                type="text"
                placeholder="Empresa"
                value={newLeadCompany}
                onChange={e => setNewLeadCompany(e.target.value)}
                className="bg-slate-900 border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newLeadTopic}
                onChange={e => setNewLeadTopic(e.target.value)}
                className="bg-slate-900 border border-white/5 rounded-lg px-2 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-cyan-500/40 w-1/2"
              >
                <option value="Consultoría IA">Consultoría IA</option>
                <option value="Arquitectura Cloud">Arquitectura Cloud</option>
                <option value="Desarrollo Core">Desarrollo Core</option>
                <option value="Modernización SRE">Modernización SRE</option>
              </select>
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-violet-600 text-white rounded-lg text-xs font-bold py-1.5 px-3 hover:opacity-95 transition-all flex items-center justify-center gap-1 flex-1 shadow-[0_0_10px_rgba(0,243,255,0.2)]"
              >
                <Send className="w-3 h-3" /> Inyectar
              </button>
            </div>
          </form>
        </div>

        {/* COL 3: Console Logs & Active Lead Detail */}
        <div className="flex flex-col gap-6 bg-slate-950/40 border border-white/5 rounded-2xl p-5">
          {selectedContact ? (
            /* Lead details panel if selected */
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <h3 className="font-orbitron text-xs font-bold tracking-wider text-cyan-400 flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" /> EXPEDIENTE DEL LEAD
                </h3>
                <button 
                  onClick={() => deleteLead(selectedContact.id, selectedContact.name)}
                  className="p-1.5 rounded hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                  title="Eliminar lead"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-3 flex-1">
                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Cliente / Empresa</span>
                  <h4 className="text-sm font-bold text-white">{selectedContact.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{selectedContact.company}</p>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Arquitectura Solicitada</span>
                  <p className="text-xs text-cyan-300 font-semibold mt-0.5">{selectedContact.topic}</p>
                </div>

                <div className="bg-slate-900/60 border border-white/5 rounded-xl p-3.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Mensaje Recibido</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans italic">"{selectedContact.message}"</p>
                </div>

                {/* Status action buttons */}
                <div className="mt-4 flex flex-col gap-2">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Orquestación de Estado</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => updateStatus(selectedContact.id, 'pending')}
                      className={`text-[10px] font-semibold py-1.5 rounded-lg border transition-all ${
                        selectedContact.status === 'pending'
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-transparent border-white/5 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      Pendiente
                    </button>
                    <button
                      onClick={() => updateStatus(selectedContact.id, 'routing')}
                      className={`text-[10px] font-semibold py-1.5 rounded-lg border transition-all ${
                        selectedContact.status === 'routing'
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 animate-pulse'
                          : 'bg-transparent border-white/5 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      Ruteando IA
                    </button>
                    <button
                      onClick={() => updateStatus(selectedContact.id, 'solved')}
                      className={`text-[10px] font-semibold py-1.5 rounded-lg border transition-all ${
                        selectedContact.status === 'solved'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : 'bg-transparent border-white/5 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      Resuelto
                    </button>
                  </div>
                </div>
              </div>

              {/* Bot reply trigger simulation */}
              <div className="mt-auto pt-4 border-t border-white/5">
                <button
                  onClick={() => {
                    updateStatus(selectedContact.id, 'solved');
                    const now = new Date();
                    const timeStr = now.toTimeString().split(' ')[0];
                    setLogs(prev => [
                      ...prev,
                      { 
                        id: Math.random().toString(), 
                        time: timeStr, 
                        type: 'ai', 
                        message: `AGENTE IA: Respuesta y pre-diseño de arquitectura automatizado enviado a ${selectedContact.name} (${selectedContact.company}).` 
                      }
                    ]);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] hover:bg-[#10b981]/20 transition-all hover:scale-102"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Auto-Resolver con Agente IA
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-10 text-center">
              <Users className="w-8 h-8 text-slate-600 mb-2" />
              <p className="text-xs text-slate-400">Selecciona un lead del panel CRM para ver su expediente y realizar la orquestación SRE.</p>
            </div>
          )}
        </div>

      </div>

      {/* Terminal Terminal Logs Section */}
      <div className="mt-6 bg-[#02000f] border border-white/5 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
          <h3 className="font-orbitron text-[10px] font-bold tracking-wider text-slate-400 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> CONSOLA DE EVENTOS SRE & AGENTES
          </h3>
          <div className="flex items-center gap-4">
            <span className="text-[9px] font-mono text-slate-500 flex items-center gap-1">
              <Wifi className="w-3 h-3 text-emerald-400" /> CONEXIÓN SEGURA TLS 1.3
            </span>
            <button 
              onClick={() => setLogs([])}
              className="text-[9px] text-slate-500 hover:text-slate-300 font-mono transition-colors"
            >
              LIMPIAR
            </button>
          </div>
        </div>

        {/* Live log entries stream */}
        <div className="h-44 overflow-y-auto font-mono text-[11px] leading-relaxed flex flex-col gap-1 pr-1">
          <AnimatePresence>
            {logs.map((log) => (
              <motion.div 
                key={log.id} 
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start gap-2 text-left"
              >
                <span className="text-slate-600">[{log.time}]</span>
                <span className={`font-bold uppercase text-[9px] px-1 rounded ${
                  log.type === 'sys' 
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                    : log.type === 'warning'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : log.type === 'ai'
                        ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                        : 'bg-slate-700/20 text-slate-400'
                }`}>
                  {log.type}
                </span>
                <span className={`flex-1 ${log.type === 'warning' ? 'text-red-300' : log.type === 'ai' ? 'text-violet-300' : 'text-slate-300'}`}>
                  {log.message}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
