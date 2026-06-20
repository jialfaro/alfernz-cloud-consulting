"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Shield, Zap, TrendingUp, Layers, Terminal, Sparkles, 
  ArrowRight, Cloud, Server, Database, Code, Play, RefreshCw, 
  ExternalLink, Check, Award, BarChart3, Users, MessageSquare, 
  Globe, ChevronRight, Activity, Laptop, Send, HelpCircle, CornerDownRight, ArrowUpRight
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import ThreeCanvas from '@/components/ThreeCanvas';
import TelemetryHub from '@/components/TelemetryHub';

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootText, setBootText] = useState('Inicializando sistemas cuánticos...');
  
  // Hero terminal simulation
  useEffect(() => {
    const texts = [
      'Inicializando sistemas cuánticos...',
      'Cargando modelos cognitivos IA (V4.2)...',
      'Verificando malla de servidores descentralizada...',
      'Conexión TLS establecida con AWS/GCP/Azure.',
      'Sistemas SRE: OPERACIONALES (Uptime: 99.9999%)',
      'Listo para orquestación.'
    ];
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < texts.length - 1) {
        currentIdx++;
        setBootText(texts[currentIdx]);
        setBootProgress(prev => Math.min(100, prev + 20));
      } else {
        clearInterval(interval);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Section 9: Interactive Case Studies state
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const casesData = [
    {
      title: "NeoBank Latam",
      metric: "+420%",
      metricLabel: "Escalabilidad Transaccional",
      desc: "Rediseño completo de monolito bancario a microservicios serverless distribuidos geográficamente en multi-región, logrando tolerar fallos totales de red.",
      stack: ["Go", "Kubernetes", "Google Spanner", "Kafka"],
      saving: "Ahorro Cloud: $1.2M/año",
      uptime: "99.9999% SLA"
    },
    {
      title: "Logix Logistics",
      metric: "-35%",
      metricLabel: "Tiempo de Entrega Global",
      desc: "Orquestación de algoritmos genéticos y modelos predictivos LLM de auto-enrutamiento para una flota activa de 5,000 camiones con telemetría en vivo.",
      stack: ["Python", "Rust", "TensorFlow", "PostgreSQL"],
      saving: "Consumo Fuel: -22%",
      uptime: "14ms Latencia de API"
    },
    {
      title: "BioPharma Gen",
      metric: "x10",
      metricLabel: "Velocidad de Análisis Ómico",
      desc: "Pipeline de secuenciación genética automatizado con agentes de IA autónomos sobre arquitectura de datos descentralizada de alta concurrencia.",
      stack: ["Next.js", "C++", "AWS Batch", "Athena"],
      saving: "Tiempo de Procesado: de días a mins",
      uptime: "Cero Fuga de Datos"
    }
  ];

  // Section 11: Interactive Tech Ecosystem state
  const [selectedTech, setSelectedTech] = useState('kubernetes');
  const techData: Record<string, { desc: string; latency: string; deploys: string; rating: string }> = {
    kubernetes: {
      desc: "Orquestación de contenedores elástica y auto-curativa para cargas de trabajo críticas e IA.",
      latency: "Latencia de red: 1.2ms",
      deploys: "Despliegues/día: 450+",
      rating: "Resiliencia: A++"
    },
    terraform: {
      desc: "Infraestructura declarativa auditable y reproducible en entornos híbridos y multi-cloud.",
      latency: "Aprovisionamiento: <2 min",
      deploys: "Módulos activos: 84",
      rating: "Seguridad: Cumplido"
    },
    rust: {
      desc: "Compilación nativa ultra-segura para agentes autónomos y procesamiento de datos masivos.",
      latency: "Tiempo ejecución: 0.12ms",
      deploys: "Consumo RAM: -75%",
      rating: "Eficiencia: 10/10"
    },
    gemini: {
      desc: "Modelos cognitivos avanzados integrados en pipelines corporativos para razonamiento autónomo.",
      latency: "Tiempo respuesta: 400ms",
      deploys: "Tokens/min: 24M",
      rating: "Comprensión: Cognitiva"
    }
  };

  // Section 12: Expert/Agent Team state
  const [activeExpert, setActiveExpert] = useState(0);
  const experts = [
    {
      name: "A.I.D.A.",
      role: "Agente Inteligente de Arquitectura Autónoma",
      type: "IA Híbrida Sintética",
      skills: { "Optimización Cloud": 98, "Modelado LLM": 95, "Resolución de Caos": 92 },
      quote: "Optimizo topologías de red y asigno presupuestos FinOps de forma autónoma en milisegundos."
    },
    {
      name: "Dr. Carlos Valenzuela",
      role: "Director de Arquitectura de Sistemas & Cloud",
      type: "Humano Senior",
      skills: { "Arquitectura Multi-Cloud": 99, "Estrategia SRE": 95, "Liderazgo Técnico": 90 },
      quote: "Combinamos la agilidad cognitiva de las IAs con el criterio estratégico humano para transformar industrias."
    },
    {
      name: "S.A.R.A.",
      role: "Agente de Seguridad y Resiliencia Autónoma",
      type: "IA Híbrida Sintética",
      skills: { "Zero-Trust Protocol": 97, "Detección de Amenazas": 99, "Chaos Testing": 94 },
      quote: "Inyecto fallos de forma continua para garantizar que los clústeres soporten ataques e interrupciones masivas."
    }
  ];

  // Section 15: Interactive Architecture Proposal Generator state
  const [proposalName, setProposalName] = useState('');
  const [proposalService, setProposalService] = useState('ia');
  const [proposalScale, setProposalScale] = useState('enterprise');
  const [proposalGenerated, setProposalGenerated] = useState(false);
  const [generatingProposal, setGeneratingProposal] = useState(false);

  const generateProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalName) return;
    
    setGeneratingProposal(true);
    setTimeout(() => {
      setGeneratingProposal(false);
      setProposalGenerated(true);
    }, 2000);
  };

  return (
    <div className="relative min-h-dvh text-slate-100 font-sans overflow-hidden bg-[#030014]">
      {/* Background shaders & WebGL */}
      <ThreeCanvas />

      {/* Cyberpunk Scanlines grid */}
      <div className="scanlines opacity-40 pointer-events-none" />
      <div className="grid-overlay" />
      <div className="glow-mesh" />
      <div className="glow-mesh-cyan" />

      {/* Navigation Header */}
      <Navigation onToggleAdmin={() => setShowAdmin(!showAdmin)} showAdmin={showAdmin} />

      {/* SRE Telemetry Admin Console Modal overlay */}
      <AnimatePresence>
        {showAdmin && (
          <div className="fixed inset-0 z-40 bg-[#030014]/90 backdrop-blur-lg overflow-y-auto pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 bg-amber-500 rounded-full animate-ping" />
                  <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">SRE Terminal / Admin mode active</span>
                </div>
                <button 
                  onClick={() => setShowAdmin(false)}
                  className="px-4 py-1.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-all"
                >
                  Salir de Terminal
                </button>
              </div>
              <TelemetryHub />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col gap-32">

        {/* 1. HERO FUTURISTA IMPACTANTE */}
        <section className="min-h-[90vh] flex flex-col justify-center relative py-12 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold max-w-max"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>La Evolución Cognitiva de la Consultoría</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-orbitron font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] text-white"
              >
                Orquestando Sistemas de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-[#8b5cf6] to-[#ff007f] text-glow">Élite Tecnológica</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-base sm:text-lg text-slate-400 leading-relaxed font-display max-w-xl"
              >
                Reemplazamos la burocracia corporativa con redes autónomas de agentes de IA y arquitecturas distribuidas de alta resiliencia. Bienvenidos a la ingeniería del año 2035.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4"
              >
                <a href="#contact" className="px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white shadow-[0_0_25px_rgba(0,243,255,0.3)] hover:shadow-[0_0_35px_rgba(0,243,255,0.5)] transition-all hover:scale-105 flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4 text-white" />
                  Aprovisionar Propuesta
                </a>
                <button 
                  onClick={() => setShowAdmin(true)}
                  className="px-8 py-4 rounded-xl text-sm font-bold bg-[#0a0f1e]/80 border border-cyan-500/20 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/5 transition-all flex items-center justify-center gap-2"
                >
                  <Terminal className="w-4 h-4" />
                  Consola de Telemetría SRE
                </button>
              </motion.div>

              {/* Status parameters indicator banner */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 mt-6"
              >
                <div>
                  <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase">UPTIME GLOBAL</span>
                  <span className="text-sm font-orbitron font-bold text-emerald-400">99.9999%</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase">RESPUESTA SRE</span>
                  <span className="text-sm font-orbitron font-bold text-cyan-400">14 ms avg</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase">AGENTES IA</span>
                  <span className="text-sm font-orbitron font-bold text-violet-400">24 Activos</span>
                </div>
              </motion.div>

            </div>

            {/* Hero Interactive Terminal Widget */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-[#00f3ff]/5 rounded-2xl blur-[30px] -z-10" />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                {/* Terminal Header */}
                <div className="bg-[#0b0c16] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/70" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <span className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider">SECURE_AGENT_SHELL.sh</span>
                  <div className="w-3.5 h-3.5 rounded bg-emerald-500/10 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>

                {/* Terminal Screen content */}
                <div className="p-5 font-mono text-xs text-left h-72 flex flex-col gap-2 overflow-y-auto bg-[#02000c]">
                  <div className="flex gap-1.5 text-slate-500">
                    <span>$</span>
                    <span>./boot_sequence_cluster.sh --verbose</span>
                  </div>
                  <div className="text-cyan-400 font-bold">BOOT SEQUENCE INITIATED...</div>
                  <div className="text-slate-400 font-medium">-------------------------------------------</div>
                  <div className="text-slate-300 transition-all duration-300">{bootText}</div>
                  
                  {/* Fake loader bar */}
                  <div className="flex items-center gap-3 mt-4">
                    <div className="flex-1 h-2 bg-slate-900 rounded border border-white/5 overflow-hidden">
                      <div className="h-full bg-cyan-400" style={{ width: `${bootProgress}%` }} />
                    </div>
                    <span className="text-cyan-400 font-bold">{bootProgress}%</span>
                  </div>

                  {bootProgress === 100 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col gap-2 mt-4 text-emerald-400"
                    >
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" />
                        <span>Sistemas inicializados en Sandbox 0x2A3B</span>
                      </div>
                      <div className="text-slate-500 text-[10px] italic">Presiona 'Terminal SRE' en la navegación para orquestar.</div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* 2. PRESENTACIÓN DE LA EMPRESA */}
        <section id="about" className="py-12 relative border-t border-white/5">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-4 text-left">
              <span className="text-xs font-orbitron tracking-widest text-[#ff007f] font-bold uppercase">NOSOTROS // CAPAS DE VALOR</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">El Paradigma Tradicional ha Muerto.</h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-[#ff007f] to-[#8b5cf6] rounded-full" />
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6 text-slate-400 leading-relaxed font-display text-left">
              <p className="text-lg text-white font-medium">
                Las consultoras de software tradicionales venden horas-hombre ineficientes. Nosotros entregamos soluciones diseñadas por arquitectos de élite y automatizadas por agentes inteligentes.
              </p>
              <p>
                En <strong className="text-slate-200">ALFERNZ</strong> operamos bajo una arquitectura descentralizada de código abierto. Esto nos permite estructurar sistemas globales de datos, migraciones cloud sin fricciones y redes de inteligencia artificial avanzadas con un 60% más de velocidad de entrega y el doble de fiabilidad.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="glass-card rounded-xl p-5 border border-white/5">
                  <h4 className="font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-cyan-400" /> Ingeniería de Resiliencia
                  </h4>
                  <p className="text-xs text-slate-400">Implementación de arquitecturas tolerantes a desastres que soportan la caída completa de zonas de proveedores en milisegundos.</p>
                </div>
                <div className="glass-card rounded-xl p-5 border border-white/5">
                  <h4 className="font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-violet-400" /> Inteligencia Integrada
                  </h4>
                  <p className="text-xs text-slate-400">Inyección de lógica de razonamiento multi-modelo en bases de datos y flujos empresariales, reduciendo la dependencia manual.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CAPACIDADES TECNOLÓGICAS (Bento Grid) */}
        <section id="capabilities" className="py-12 border-t border-white/5">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-orbitron tracking-widest text-[#00f3ff] font-bold uppercase">CAPACIDADES // PLATAFORMA</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-white">Sistema de Capacidades Core</h2>
            <p className="text-slate-400 font-display max-w-xl">
              Nuestra ingeniería cubre todo el espectro tecnológico moderno bajo estándares de seguridad militar y rendimiento escalable.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1 - IA */}
            <div className="md:col-span-2 glass-panel hover:border-cyan-500/40 rounded-3xl p-8 border border-white/5 relative overflow-hidden group transition-all duration-300 text-left">
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px]" />
              <div className="flex flex-col h-full justify-between gap-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-xl text-white mb-2">Inteligencia Artificial y Modelos Cognitivos</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                    Desarrollo e integración de agentes autónomos, pipelines de ingestión LLM con base de conocimiento RAG (Retrieval-Augmented Generation) y orquestación multi-agente en servidores edge.
                  </p>
                </div>
                <div className="flex gap-2 font-mono text-[10px] text-cyan-400 font-bold">
                  <span>#DeepSeek-V3</span>
                  <span>#Gemini-1.5</span>
                  <span>#RAG-Pipelines</span>
                </div>
              </div>
            </div>

            {/* Box 2 - Cloud */}
            <div className="glass-panel hover:border-violet-500/40 rounded-3xl p-8 border border-white/5 relative overflow-hidden group transition-all duration-300 text-left">
              <div className="absolute top-0 right-0 w-36 h-36 bg-violet-500/10 rounded-full blur-[50px]" />
              <div className="flex flex-col h-full justify-between gap-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center">
                  <Cloud className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-2">Cloud Computing & Kubernetes</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Aprovisionamiento multi-región de Kubernetes con Service Mesh (Istio), escalado autónomo y arquitecturas serverless de alta resiliencia.
                  </p>
                </div>
                <div className="flex gap-2 font-mono text-[10px] text-violet-400 font-bold">
                  <span>#EKS</span>
                  <span>#GKE</span>
                  <span>#ServiceMesh</span>
                </div>
              </div>
            </div>

            {/* Box 3 - SRE */}
            <div className="glass-panel hover:border-emerald-500/40 rounded-3xl p-8 border border-white/5 relative overflow-hidden group transition-all duration-300 text-left">
              <div className="absolute bottom-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-[50px]" />
              <div className="flex flex-col h-full justify-between gap-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-2">Modernización SRE y Chaos</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Simulaciones automáticas de caos, observabilidad granular e ingeniería de confiabilidad (uptime 99.999% garantizado).
                  </p>
                </div>
                <div className="flex gap-2 font-mono text-[10px] text-emerald-400 font-bold">
                  <span>#ChaosEngine</span>
                  <span>#Opentelemetry</span>
                  <span>#Prometheus</span>
                </div>
              </div>
            </div>

            {/* Box 4 - Dev */}
            <div className="md:col-span-2 glass-panel hover:border-[#ff007f]/40 rounded-3xl p-8 border border-white/5 relative overflow-hidden group transition-all duration-300 text-left">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#ff007f]/10 rounded-full blur-[60px]" />
              <div className="flex flex-col h-full justify-between gap-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#ff007f]/10 border border-[#ff007f]/30 flex items-center justify-center">
                  <Code className="w-6 h-6 text-[#ff007f]" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-xl text-white mb-2">Desarrollo Core & Microfrontends</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                    Creación de aplicaciones web de alto rendimiento, microfrontends desacoplados mediante Module Federation y APIs en lenguajes compilados ultrarápidos.
                  </p>
                </div>
                <div className="flex gap-2 font-mono text-[10px] text-[#ff007f] font-bold">
                  <span>#Nextjs</span>
                  <span>#Rust</span>
                  <span>#ModuleFederation</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. CONSULTORÍA ESTRATÉGICA */}
        <section id="services" className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-violet-400 font-bold uppercase">01 // ESTRATEGIA</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Consultoría Estratégica Digital</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                No hacemos presentaciones de PowerPoint aburridas. Diseñamos planes estratégicos y arquitecturas verificables directamente en código de infraestructura (IaC). Evaluamos su madurez en nube, su huella financiera y sus oportunidades de automatización cuántica.
              </p>
              
              <ul className="flex flex-col gap-3 font-display text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" />
                  <span>Auditoría de Costos Cloud (FinOps)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" />
                  <span>Roadmap de Integración IA en Procesos Core</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400" />
                  <span>Criterios de Cumplimiento Normativo de Seguridad</span>
                </li>
              </ul>
            </div>

            {/* Strategic chart simulation */}
            <div className="lg:col-span-7 bg-[#050613]/85 rounded-3xl p-6 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/5 rounded-full blur-[40px]" />
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-xs font-orbitron font-bold text-slate-300">RETORNO DE INVERSIÓN CONSULTORÍA</span>
                  <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10">PROYECCIÓN 24 MESES</span>
                </div>

                <div className="flex flex-col gap-6 py-4">
                  {/* Traditional line */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Metodología Tradicional (McKinsey / EY)</span>
                      <span>+12% Retorno</span>
                    </div>
                    <div className="h-3 w-full bg-slate-900 rounded-lg overflow-hidden border border-white/5">
                      <div className="h-full bg-slate-700 w-[45%]" />
                    </div>
                  </div>

                  {/* ALFERNZ line */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                      <span>ALFERNZ - Automatización e Infraestructura Directa</span>
                      <span className="font-bold">+87% Retorno</span>
                    </div>
                    <div className="h-3 w-full bg-slate-900 rounded-lg overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-purple-600 w-[92%] shadow-[0_0_15px_rgba(0,243,255,0.4)]" />
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 italic font-mono text-center mt-2">
                  *Datos basados en optimización real de costos de cómputo y eliminación de intermediarios.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* 5. INTELIGENCIA ARTIFICIAL */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual simulation representation of neural nodes */}
            <div className="lg:col-span-6 order-last lg:order-first bg-[#050613]/85 rounded-3xl p-6 border border-white/5 flex flex-col gap-4 relative overflow-hidden">
              <span className="text-[10px] font-orbitron font-bold text-slate-400 tracking-wider">MAPA COGNITIVO DEL AGENTE</span>
              
              <div className="h-60 border border-white/5 rounded-xl bg-slate-950/80 p-4 relative overflow-hidden flex flex-col justify-between">
                {/* Simulated Nodes connection visualization */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <svg className="w-full h-full stroke-cyan-500" viewBox="0 0 200 100">
                    <circle cx="20" cy="50" r="4" fill="#00f3ff" />
                    <circle cx="80" cy="20" r="4" fill="#8b5cf6" />
                    <circle cx="80" cy="80" r="4" fill="#ff007f" />
                    <circle cx="140" cy="50" r="4" fill="#00f3ff" />
                    <line x1="20" y1="50" x2="80" y2="20" strokeWidth="0.5" />
                    <line x1="20" y1="50" x2="80" y2="80" strokeWidth="0.5" />
                    <line x1="80" y1="20" x2="140" y2="50" strokeWidth="0.5" />
                    <line x1="80" y1="80" x2="140" y2="50" strokeWidth="0.5" strokeDasharray="3,3" />
                  </svg>
                </div>
                
                <div className="flex items-center justify-between z-10 text-xs font-mono">
                  <span className="text-cyan-400">INPUT: Query del Cliente</span>
                  <span className="text-violet-400">OUTPUT: Plan Cloud</span>
                </div>
                
                <div className="z-10 text-[10px] text-slate-400 font-mono text-left space-y-1">
                  <p className="text-emerald-400 font-bold">&gt; Analizando arquitectura solicitada...</p>
                  <p>&gt; Modelo seleccionado: Gemini 1.5 Flash</p>
                  <p>&gt; Mapeo de recursos: Terraforming AWS Cluster...</p>
                  <p>&gt; Costo estimado: $140/mes (Optimización FinOps: -40%)</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-cyan-400 font-bold uppercase">02 // INTELIGENCIA ARTIFICIAL</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Razonamiento Autónomo Aplicado</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Llevamos la IA más allá del simple chat. Integramos modelos de lenguaje con acceso a bases de datos, sistemas SRE y repositorios de código para que resuelvan incidencias operacionales, generen scripts de aprovisionamiento y analicen métricas complejas en tiempo real.
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                <span className="text-xs font-mono border border-cyan-500/30 text-cyan-400 bg-cyan-500/5 px-3 py-1 rounded-full">Procesamiento RAG</span>
                <span className="text-xs font-mono border border-violet-500/30 text-violet-400 bg-violet-500/5 px-3 py-1 rounded-full">IA Multi-Agente</span>
                <span className="text-xs font-mono border border-[#ff007f]/30 text-[#ff007f] bg-[#ff007f]/5 px-3 py-1 rounded-full">Fine-Tuning Local</span>
              </div>
            </div>

          </div>
        </section>

        {/* 6. ARQUITECTURA EMPRESARIAL */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-[#ff007f] font-bold uppercase">03 // ARQUITECTURA</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Planificación y Blueprints de Alta Escala</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Estructuramos topologías de software preparadas para billones de consultas anuales. Reducimos el acoplamiento aplicando patrones orientados a eventos, bases de datos no relacionales de distribución planetaria y gateways de seguridad robustos.
              </p>
              
              <div className="flex flex-col gap-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#ff007f]/10 flex items-center justify-center border border-[#ff007f]/30 shrink-0">
                    <Layers className="w-4 h-4 text-[#ff007f]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-orbitron text-white">Particionamiento Sharding</h4>
                    <p className="text-[11px] text-slate-400 leading-normal">Escalamiento horizontal de bases de datos mediante particionamiento automatizado de claves de acceso.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 shrink-0">
                    <Shield className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-orbitron text-white">Malla Zero-Trust Corporativa</h4>
                    <p className="text-[11px] text-slate-400 leading-normal">Autenticación mutua TLS obligatoria para cada llamada interna entre servicios.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture SVG diagram blueprint */}
            <div className="lg:col-span-7 bg-[#050613]/85 rounded-3xl p-6 border border-white/5 relative overflow-hidden flex flex-col items-center">
              <span className="text-[10px] font-orbitron font-bold text-slate-400 tracking-wider self-start mb-4">DIAGRAMA DE RED DESACOPLADA</span>
              
              <div className="w-full flex items-center justify-center p-6 bg-slate-950/60 border border-white/5 rounded-2xl">
                <svg className="w-full max-w-md" viewBox="0 0 320 160">
                  {/* Load balancer */}
                  <rect x="10" y="60" width="50" height="40" rx="6" fill="#0c0e22" stroke="#00f3ff" strokeWidth="1.5" />
                  <text x="35" y="85" textAnchor="middle" fontSize="9" fill="#00f3ff" fontFamily="monospace" fontWeight="bold">LB REGION</text>
                  
                  {/* API nodes */}
                  <rect x="110" y="20" width="70" height="30" rx="4" fill="#0c0e22" stroke="#8b5cf6" strokeWidth="1" />
                  <text x="145" y="38" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontFamily="monospace">NODE AWS-1</text>

                  <rect x="110" y="110" width="70" height="30" rx="4" fill="#0c0e22" stroke="#8b5cf6" strokeWidth="1" />
                  <text x="145" y="128" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontFamily="monospace">NODE GCP-2</text>

                  {/* Spanner DB */}
                  <rect x="230" y="60" width="80" height="40" rx="6" fill="#0c0e22" stroke="#ff007f" strokeWidth="1.5" />
                  <text x="270" y="85" textAnchor="middle" fontSize="9" fill="#ff007f" fontFamily="monospace" fontWeight="bold">SPANNER DB</text>

                  {/* Connective lines */}
                  <line x1="60" y1="80" x2="110" y2="35" stroke="#00f3ff" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="60" y1="80" x2="110" y2="125" stroke="#00f3ff" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="180" y1="35" x2="230" y2="80" stroke="#8b5cf6" strokeWidth="1" />
                  <line x1="180" y1="125" x2="230" y2="80" stroke="#8b5cf6" strokeWidth="1" />
                </svg>
              </div>
            </div>

          </div>
        </section>

        {/* 7. CLOUD Y MODERNIZACIÓN */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Cloud simulator graphics */}
            <div className="lg:col-span-6 order-last lg:order-first grid grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-40">
                <Cloud className="w-8 h-8 text-cyan-400" />
                <div>
                  <h4 className="font-orbitron font-bold text-white text-xs">AWS Cluster Provision</h4>
                  <span className="text-[10px] font-mono text-emerald-400 block mt-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Operacional
                  </span>
                </div>
              </div>
              
              <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-40">
                <Server className="w-8 h-8 text-violet-400" />
                <div>
                  <h4 className="font-orbitron font-bold text-white text-xs">GCP Kubernetes Instance</h4>
                  <span className="text-[10px] font-mono text-emerald-400 block mt-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Sincronizado
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-[#00f3ff] font-bold uppercase">04 // CLOUD E HÍBRIDO</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Modernización Cloud Sin Downtime</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Migramos bases de datos y sistemas complejos de servidores físicos u otras nubes heredadas sin interrumpir su servicio ni un solo segundo. Desarrollamos pipelines de replicación de datos en tiempo real que realizan el corte de producción de forma limpia y transparente para el usuario final.
              </p>
              
              <div className="flex gap-4">
                <div>
                  <span className="text-2xl font-bold font-orbitron text-white">Zero</span>
                  <span className="text-xs text-slate-400 block font-display mt-0.5">Pérdida de paquetes en transición.</span>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <span className="text-2xl font-bold font-orbitron text-white">60%</span>
                  <span className="text-xs text-slate-400 block font-display mt-0.5">Reducción de costos por hosting ocioso.</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 8. DESARROLLO DE SOFTWARE */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-violet-400 font-bold uppercase">05 // DESARROLLO CORE</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Ingeniería de Software Compilado</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Escribimos software optimizado para aprovechar al máximo los recursos de CPU. Diseñamos APIs ultrarápidas en Rust y Go, y construimos interfaces web con frameworks de última generación altamente optimizados para Core Web Vitals y conversiones brutales.
              </p>
              
              <ul className="flex flex-col gap-3 text-slate-300 font-mono text-xs">
                <li className="flex items-center gap-2">
                  <CornerDownRight className="w-3.5 h-3.5 text-violet-400" />
                  <span>Cero fugas de memoria (seguridad de Rust)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CornerDownRight className="w-3.5 h-3.5 text-violet-400" />
                  <span>Next.js 15 App Router para Web Inmersiva</span>
                </li>
                <li className="flex items-center gap-2">
                  <CornerDownRight className="w-3.5 h-3.5 text-violet-400" />
                  <span>Integraciones de colas optimizadas con Kafka y Redis</span>
                </li>
              </ul>
            </div>

            {/* Code Block Mockup */}
            <div className="lg:col-span-7 bg-[#050613]/85 rounded-3xl p-6 border border-white/5 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <span className="text-xs font-mono text-slate-400">api_gateway.rs</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">RUST COMPILED</span>
              </div>
              <pre className="text-left font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto p-4 bg-slate-950/80 rounded-xl border border-white/5">
<code>{`#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let service_mesh = MeshRouter::init().await?;
    let ai_agent = CognitiveNode::connect("model_v4").await?;

    println!("Orquestador SRE inicializado en puerto: 8080");
    service_mesh.listen(ai_agent).await?;
    Ok(())
}`}</code>
              </pre>
            </div>

          </div>
        </section>

        {/* 9. CASOS DE ÉXITO INTERACTIVOS */}
        <section id="cases" className="py-12 border-t border-white/5">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-orbitron tracking-widest text-[#00f3ff] font-bold uppercase">CASOS // RESULTADOS</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-white">Casos de Éxito de Próxima Generación</h2>
            <p className="text-slate-400 font-display max-w-xl">
              Nuestras arquitecturas y consultoría técnica han transformado la operación de corporaciones líderes globales.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Selector Left */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {casesData.map((c, idx) => (
                <button
                  key={c.title}
                  onClick={() => setActiveCaseIdx(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 ${
                    activeCaseIdx === idx
                      ? 'bg-gradient-to-r from-cyan-950/40 to-slate-950 border-cyan-500/40 shadow-[0_0_20px_rgba(0,243,255,0.08)]'
                      : 'bg-slate-900/30 border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/50'
                  }`}
                >
                  <span className="text-[10px] font-mono text-cyan-400 font-bold block mb-1">PROYECTO 0{idx + 1}</span>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-1">{c.title}</h3>
                  <p className="text-xs text-slate-400 truncate">{c.metricLabel}</p>
                </button>
              ))}
            </div>

            {/* Content Display Right */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCaseIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full glass-panel border border-cyan-500/20 rounded-3xl p-8 flex flex-col justify-between gap-8 text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
                    <div>
                      <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block">Metodología Aplicada</span>
                      <h4 className="text-2xl font-orbitron font-black text-white mt-1">{casesData[activeCaseIdx].title}</h4>
                    </div>
                    <div className="flex flex-col items-start sm:items-end">
                      <span className="text-3xl sm:text-5xl font-orbitron font-black text-cyan-400 text-glow">{casesData[activeCaseIdx].metric}</span>
                      <span className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-wider">{casesData[activeCaseIdx].metricLabel}</span>
                    </div>
                  </div>

                  <p className="text-slate-300 leading-relaxed font-display text-base sm:text-lg">
                    "{casesData[activeCaseIdx].desc}"
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {casesData[activeCaseIdx].stack.map(s => (
                        <span key={s} className="text-[10px] font-mono font-bold bg-slate-900 border border-white/5 text-slate-300 px-3 py-1 rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col items-start sm:items-end text-xs font-mono">
                      <span className="text-violet-400 font-bold">{casesData[activeCaseIdx].saving}</span>
                      <span className="text-emerald-400 font-bold mt-0.5">{casesData[activeCaseIdx].uptime}</span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* 10. METODOLOGÍA VISUAL (Pipeline) */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-cyan-400 font-bold uppercase">METODOLOGÍA // CICLO</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Pipeline de Orquestación</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Nuestra metodología automatizada reduce drásticamente el tiempo de provisión de infraestructura y despliegue de software, manteniendo la resiliencia bajo control continuo.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="relative pl-8 border-l border-white/10 flex flex-col gap-8">
                
                {/* Step 1 */}
                <div className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center border-4 border-[#030014] text-[10px] font-bold text-[#030014]">
                    1
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-base">Descubrimiento Cuantitativo</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">
                    Analizamos el estado actual de su infraestructura mediante scripts automatizados que levantan la huella presupuestaria y detectan latencias en clústeres legacy.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center border-4 border-[#030014] text-[10px] font-bold text-white">
                    2
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-base">Modelado y Planificación 3D</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">
                    Generamos una maqueta de infraestructura distribuida en Terraform, validando topologías y asignando agentes cognitivos locales.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#ff007f] flex items-center justify-center border-4 border-[#030014] text-[10px] font-bold text-white">
                    3
                  </div>
                  <h4 className="font-orbitron font-bold text-white text-base">Chaos Testing & Provisión Limpia</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">
                    Inyectamos fallos aleatorios simulados para verificar la tolerancia antes de redirigir el tráfico productivo mediante DNS dinámico.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* 11. ECOSISTEMA TECNOLÓGICO */}
        <section className="py-12 border-t border-white/5 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-violet-400 font-bold uppercase">TECNOLOGÍA // STACK</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Ecosistema Tecnológico Moderno</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Trabajamos exclusivamente con el stack técnico más robusto, veloz y seguro del mercado actual. Haz clic en cada uno para verificar nuestras métricas y casos asociados.
              </p>

              {/* Grid selectors */}
              <div className="grid grid-cols-2 gap-3 mt-2">
                {[
                  { id: 'kubernetes', label: 'Kubernetes' },
                  { id: 'terraform', label: 'Terraform' },
                  { id: 'rust', label: 'Rust compiler' },
                  { id: 'gemini', label: 'IA Gemini API' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedTech(item.id)}
                    className={`px-4 py-3 rounded-xl border font-mono text-xs font-bold text-left transition-all ${
                      selectedTech === item.id
                        ? 'bg-violet-500/10 border-violet-500/40 text-violet-300 shadow-[0_0_10px_rgba(139,92,246,0.15)]'
                        : 'bg-slate-900/30 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Display panel */}
            <div className="lg:col-span-7 bg-[#050613]/85 rounded-3xl p-6 border border-white/5 relative overflow-hidden h-64 flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-400/5 rounded-full blur-[40px]" />
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-xs font-mono text-slate-400 uppercase">Módulo Seleccionado</span>
                <span className="text-[10px] font-mono text-violet-400 font-bold">STABLE V4.0</span>
              </div>

              <div>
                <h4 className="font-orbitron font-extrabold text-xl text-white uppercase mb-2">
                  {selectedTech}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                  {techData[selectedTech].desc}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-[10px] font-mono text-slate-400">
                <div>
                  <span className="text-slate-600 block uppercase">LATENCIA</span>
                  <span className="font-bold text-white">{techData[selectedTech].latency}</span>
                </div>
                <div>
                  <span className="text-slate-600 block uppercase">DESPLIEGUE</span>
                  <span className="font-bold text-white">{techData[selectedTech].deploys}</span>
                </div>
                <div>
                  <span className="text-slate-600 block uppercase">RATING</span>
                  <span className="font-bold text-cyan-400">{techData[selectedTech].rating}</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 12. EQUIPO DE EXPERTOS */}
        <section className="py-12 border-t border-white/5">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-orbitron tracking-widest text-[#00f3ff] font-bold uppercase">EQUIPO // NÚCLEO</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-white">Arquitectos y Agentes Híbridos</h2>
            <p className="text-slate-400 font-display max-w-xl">
              Unimos la experiencia estratégica humana con la velocidad de ejecución y auto-optimización de agentes sintéticos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Experts selectors */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {experts.map((exp, idx) => (
                <button
                  key={exp.name}
                  onClick={() => setActiveExpert(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 ${
                    activeExpert === idx
                      ? 'bg-gradient-to-r from-violet-950/40 to-slate-950 border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.08)]'
                      : 'bg-slate-900/30 border-white/5 hover:border-violet-500/20 hover:bg-slate-900/50'
                  }`}
                >
                  <span className="text-[10px] font-mono text-violet-400 font-bold block mb-1">{exp.type}</span>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-1">{exp.name}</h3>
                  <p className="text-xs text-slate-400 truncate">{exp.role}</p>
                </button>
              ))}
            </div>

            {/* Display details */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExpert}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="glass-panel border border-violet-500/20 rounded-3xl p-8 flex flex-col justify-between h-full gap-8 text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />
                  
                  <div>
                    <span className="text-[10px] font-mono text-violet-400 uppercase tracking-widest">{experts[activeExpert].type}</span>
                    <h3 className="text-2xl sm:text-3xl font-orbitron font-black text-white mt-1">{experts[activeExpert].name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{experts[activeExpert].role}</p>
                  </div>

                  <div className="bg-slate-900/40 border border-white/5 rounded-xl p-5">
                    <p className="text-sm sm:text-base text-slate-200 italic font-display">
                      "{experts[activeExpert].quote}"
                    </p>
                  </div>

                  {/* Skills layout */}
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">Competencias Core</span>
                    <div className="flex flex-col gap-3">
                      {Object.entries(experts[activeExpert].skills).map(([skill, val]) => (
                        <div key={skill} className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-400">{skill}</span>
                            <span className="text-violet-400 font-bold">{val}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                            <div className="h-full bg-violet-500 rounded-full" style={{ width: `${val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* 13. TESTIMONIOS PREMIUM */}
        <section className="py-12 border-t border-white/5">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-orbitron tracking-widest text-[#ff007f] font-bold uppercase">VALORACIONES // TESTIMONIOS</span>
            <h2 className="font-orbitron font-extrabold text-3xl md:text-5xl text-white">Opiniones de Líderes Globales</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            
            <div className="glass-panel border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between gap-6 hover:border-cyan-500/20 transition-all">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-display">
                "ALFERNZ transformó por completo nuestra infraestructura bancaria redundante. El pipeline serverless diseñado soporta picos masivos de pago durante Black Friday sin inmutarse."
              </p>
              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-orbitron text-xs font-bold text-white">Alejandro G.</h4>
                  <span className="text-[10px] text-slate-500 font-display">VP Core Platform en NeoBank Latam</span>
                </div>
                <span className="text-xs font-mono text-cyan-400 font-bold">VERIFICADO</span>
              </div>
            </div>

            <div className="glass-panel border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between gap-6 hover:border-violet-500/20 transition-all">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-display">
                "La consultoría estratégica de IA fue impecable. Implementamos agentes autónomos de servicio al cliente que resuelven el 78% de consultas de nivel 1 sin derivación humana."
              </p>
              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-orbitron text-xs font-bold text-white">Marta S.</h4>
                  <span className="text-[10px] text-slate-500 font-display">CTO de Logix Logistics Corp</span>
                </div>
                <span className="text-xs font-mono text-violet-400 font-bold">VERIFICADO</span>
              </div>
            </div>

          </div>
        </section>

        {/* 14. ESTADÍSTICAS ANIMADAS */}
        <section className="py-12 border-t border-white/5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl md:text-5xl font-orbitron font-black text-cyan-400 text-glow">+$40M</span>
              <span className="text-xs text-slate-400 font-display uppercase tracking-widest">Ahorro Cloud Acumulado</span>
            </div>

            <div className="flex flex-col items-center gap-2 border-y sm:border-y-0 sm:border-x border-white/10 py-6 sm:py-0">
              <span className="text-4xl md:text-5xl font-orbitron font-black text-violet-400 text-glow-violet">1.2B+</span>
              <span className="text-xs text-slate-400 font-display uppercase tracking-widest">Peticiones de Datos Mensuales</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl md:text-5xl font-orbitron font-black text-[#ff007f] text-glow">99.99%</span>
              <span className="text-xs text-slate-400 font-display uppercase tracking-widest">SLA en Migraciones Críticas</span>
            </div>

          </div>
        </section>

        {/* 15. CONTACTO INMERSIVO & GENERATOR */}
        <section id="contact" className="py-12 border-t border-white/5 text-left relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-orbitron tracking-widest text-[#00f3ff] font-bold uppercase">PROVISIÓN // ENTRADA</span>
              <h2 className="font-orbitron font-extrabold text-3xl md:text-4xl text-white">Generar Propuesta de Arquitectura</h2>
              <p className="text-slate-400 leading-relaxed font-display">
                Completa tus datos y selecciona tu stack tecnológico objetivo. Nuestro motor cognitivo IA diseñará una arquitectura y topología de servidores aproximada en tiempo real.
              </p>

              <form onSubmit={generateProposal} className="flex flex-col gap-4" suppressHydrationWarning>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Tu Nombre o Empresa</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. TechFlow Inc."
                    value={proposalName}
                    onChange={e => setProposalName(e.target.value)}
                    className="bg-slate-900 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Servicio Requerido</label>
                    <select
                      value={proposalService}
                      onChange={e => setProposalService(e.target.value)}
                      className="bg-slate-900 border border-white/5 rounded-xl px-3 py-3 text-xs text-slate-300 focus:outline-none focus:border-cyan-500/40"
                    >
                      <option value="ia">Inteligencia Artificial</option>
                      <option value="cloud">Kubernetes / Cloud</option>
                      <option value="software">Desarrollo Core API</option>
                      <option value="security">Seguridad Zero-Trust</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Escala del Sistema</label>
                    <select
                      value={proposalScale}
                      onChange={e => setProposalScale(e.target.value)}
                      className="bg-slate-900 border border-white/5 rounded-xl px-3 py-3 text-xs text-slate-300 focus:outline-none focus:border-cyan-500/40"
                    >
                      <option value="startup">Startup (&lt;1M reqs/m)</option>
                      <option value="growth">Growth (1M - 50M reqs/m)</option>
                      <option value="enterprise">Enterprise (50M+ reqs/m)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={generatingProposal}
                  className="w-full flex items-center justify-center gap-1.5 py-4 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-violet-600 text-white hover:opacity-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                >
                  {generatingProposal ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Procesando por Agente IA...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Ver Propuesta de Arquitectura 3D
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Proposal display panel output */}
            <div className="lg:col-span-7 bg-[#050613]/85 rounded-3xl p-6 border border-white/5 relative overflow-hidden min-h-[350px] flex flex-col justify-between">
              {proposalGenerated ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col justify-between h-full gap-6"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">ARQUITECTURA PROPUESTA PARA</span>
                      <h4 className="text-sm font-bold text-white font-orbitron">{proposalName}</h4>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">AUTO GENERADA</span>
                  </div>

                  <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h5 className="text-xs font-orbitron font-bold text-white">Topología del Sistema</h5>
                        <p className="text-[10px] text-slate-400">Distribución escalable multi-región</p>
                      </div>
                    </div>

                    <div className="border border-white/5 rounded-lg p-3 bg-slate-900/40 text-[11px] font-mono text-slate-300 space-y-1">
                      <p>&gt; Gateway: Cloudflare Edge Routing (WAF + DDoS Protect)</p>
                      <p>&gt; Cómputo: {proposalScale === 'enterprise' ? 'Kubernetes Clúster (EKS/GKE)' : 'Servidores Containerizados Serverless'}</p>
                      <p>&gt; Ingestión IA: {proposalService === 'ia' ? 'Pipelines RAG Vectorial con Qdrant + Gemini Core' : 'APIs Core en Rust Compiler'}</p>
                      <p>&gt; Base de Datos: {proposalScale === 'enterprise' ? 'Spanner DB / DynamoDB Multi-Región' : 'PostgreSQL Serverless'}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono text-slate-500">Nuestra IA se contactará con usted para agendar una llamada.</span>
                    <a 
                      href="mailto:contact@alfernz.com" 
                      className="text-xs font-bold font-mono text-cyan-400 flex items-center gap-1 hover:underline"
                    >
                      Agendar Discovery Call <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <Laptop className="w-12 h-12 text-slate-700 mb-4" />
                  <h4 className="font-orbitron font-bold text-slate-400 text-sm">Panel de Renderizado 3D</h4>
                  <p className="text-xs text-slate-500 max-w-xs mt-1">Completa la información del formulario de la izquierda para proyectar tu topología de red.</p>
                </div>
              )}
            </div>

          </div>
        </section>

      </main>

      {/* 16. FOOTER FUTURISTA */}
      <footer className="relative z-10 border-t border-white/5 bg-[#01000b] py-16 px-6 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00f3ff] to-[#8b5cf6] flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="font-orbitron font-extrabold tracking-wider text-white text-base">ALFERNZ</span>
            </div>
            <p className="text-xs text-slate-400 font-display">
              Ingeniería de software de élite y orquestación autónoma de inteligencia artificial.
            </p>
          </div>

          <div>
            <h4 className="font-orbitron text-xs font-bold text-white mb-4 uppercase tracking-wider">Servicios Core</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Agentes de Inteligencia Artificial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kubernetes & Malla Multi-Cloud</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Optimización FinOps Cloud</a></li>
              <li><a href="#" className="hover:text-white transition-colors">APIs Compiladas en Rust / Go</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-xs font-bold text-white mb-4 uppercase tracking-wider">Enlaces Rápidos</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400">
              <li><a href="#about" className="hover:text-white transition-colors">Quiénes Somos</a></li>
              <li><a href="#capabilities" className="hover:text-white transition-colors">Capacidades</a></li>
              <li><a href="#cases" className="hover:text-white transition-colors">Casos de Éxito</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Discovery Call</a></li>
            </ul>
          </div>

          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <h4 className="font-orbitron text-xs font-bold text-white mb-4 uppercase tracking-wider">Estado SRE Global</h4>
              <div className="flex flex-col gap-2 font-mono text-[10px]">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Ping Global:</span>
                  <span className="text-emerald-400 font-bold">12ms (Operational)</span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Zona Primaria CDN:</span>
                  <span className="text-cyan-400 font-bold">Cloudflare Edge US-East</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-500">
          <span>&copy; {new Date().getFullYear()} ALFERNZ. Todos los derechos reservados.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">TÉRMINOS DE SERVICIO</a>
            <a href="#" className="hover:text-slate-300">POLÍTICA DE PRIVACIDAD</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
