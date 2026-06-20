"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, HelpCircle, FileText, ShieldAlert, UserCheck } from 'lucide-react';

export default function WhatsAppFloater() {
  const [isOpen, setIsOpen] = useState(false);

  // WhatsApp configuration
  const phone = "974221535"; // Mock business number

  const options = [
    {
      label: "Solicitar Cotización",
      desc: "Presupuestos para integraciones de IA o nubes.",
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      text: "Hola, me gustaría solicitar una cotización formal para un proyecto de infraestructura/IA con ALFERNZ."
    },
    {
      label: "Soporte Crítico SRE",
      desc: "Urgencias operacionales de servidores.",
      icon: <ShieldAlert className="w-4 h-4 text-red-400" />,
      text: "URGENTE SRE: Requerimos asistencia de infraestructura para resolver un incidente en nuestro clúster."
    },
    {
      label: "Hablar con un Asesor",
      desc: "Consultas generales sobre servicios.",
      icon: <UserCheck className="w-4 h-4 text-cyan-400" />,
      text: "Hola, me gustaría coordinar una reunión breve de presentación con sus asesores de tecnología."
    }
  ];

  const handleRedirect = (encodedText: string) => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(encodedText)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed left-4 sm:left-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 z-50 font-sans text-left">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-[calc(100vw-2rem)] max-w-[310px] glass-panel border border-emerald-500/30 rounded-3xl p-5 shadow-[0_20px_50px_rgba(16,185,129,0.15)] mb-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
              <div>
                <h4 className="font-orbitron font-bold text-xs text-white uppercase tracking-wider">WhatsApp Business</h4>
                <p className="text-[9px] text-slate-400">Canal de comunicación directa con ingenieros</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Pathways list */}
            <div className="flex flex-col gap-2.5">
              {options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => handleRedirect(opt.text)}
                  className="flex gap-3 items-start p-2.5 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-emerald-500/5 hover:border-emerald-500/20 text-left transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center shrink-0 border border-white/5">
                    {opt.icon}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-200">{opt.label}</h5>
                    <p className="text-[9px] text-slate-400 leading-normal mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Trigger Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-[#051c10]/80 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.25)] relative group cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Glowing halo */}
          <div className="absolute inset-0 rounded-full border border-emerald-400/20 scale-110 animate-ping opacity-30" style={{ animationDuration: '3s' }} />

          <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
        </motion.button>
      )}
    </div>
  );
}
