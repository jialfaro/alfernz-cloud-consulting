"use client";

import React, { useState, useEffect } from 'react';
import { Cpu, Menu, X, Shield, Globe, Sparkles } from 'lucide-react';

interface NavigationProps {
  onToggleAdmin: () => void;
  showAdmin: boolean;
}

export default function Navigation({ onToggleAdmin, showAdmin }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#030014]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
    }`}>
      <div
        className="max-w-7xl mx-auto px-6 flex items-center justify-between"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00f3ff] to-[#8b5cf6] flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.3)] transition-transform group-hover:scale-105">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-extrabold tracking-wider text-white text-lg">ALFERNZ</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#00f3ff] font-semibold">Autonomous SRE</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Nosotros</a>
          <a href="#capabilities" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Capacidades</a>
          <a href="#services" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Servicios</a>
          <a href="#cases" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Casos</a>
          <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Contacto</a>
          <a href="/jarvis" className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Alfernz AI
          </a>
        </nav>

        {/* Controls */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Switch */}
          <button className="flex items-center gap-1 text-xs font-semibold tracking-wider text-slate-400 hover:text-white transition-colors">
            <Globe className="w-3.5 h-3.5" />
            ES / EN
          </button>
          
          {/* Telemetry Access */}
          <button 
            onClick={onToggleAdmin}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
              showAdmin 
                ? 'bg-amber-500/10 border-amber-500/50 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                : 'bg-[#10b981]/5 border-[#10b981]/30 text-[#10b981] hover:bg-[#10b981]/15 hover:border-[#10b981]/60'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            {showAdmin ? 'Cerrar Terminal' : 'Terminal SRE'}
          </button>

          <a href="#contact" className="px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00f3ff] to-[#8b5cf6] text-white shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:shadow-[0_0_25px_rgba(0,243,255,0.4)] transition-all hover:scale-105">
            Discovery Call
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#030014]/98 backdrop-blur-lg border-b border-white/10 py-6 px-6 flex flex-col gap-4 z-[60] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300">Nosotros</a>
          <a href="#capabilities" onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300">Capacidades</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300">Servicios</a>
          <a href="#cases" onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300">Casos</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg text-slate-300">Contacto</a>
          <a href="/jarvis" onClick={() => setMobileMenuOpen(false)} className="text-lg text-cyan-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            Alfernz AI
          </a>
          <div className="h-px bg-white/5 my-2"></div>
          
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onToggleAdmin();
            }}
            className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#10b981]/30 text-[#10b981]"
          >
            <Shield className="w-4 h-4" />
            Terminal SRE
          </button>
        </div>
      )}
    </header>
  );
}
