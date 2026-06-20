"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Cpu, Terminal, Activity, HelpCircle, ArrowLeft, Send, 
  RefreshCw, Check, ShieldCheck, Zap, Orbit, Database, MessageSquare,
  Mic, MicOff, Volume2, VolumeX, Settings, Mail, Calendar, 
  Share2, Cloud, Search, FileText, Play, Server, AlertCircle
} from 'lucide-react';
import Link from 'next/link';

// Global reference for audio amplitude to feed Three.js rendering without React lag
const globalAudioState = {
  amplitude: 0,
  isSpeaking: false,
};

// 3D Audio-Reactive Neural Network Component
function NeuralNet() {
  const groupRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const { positions, lines } = useMemo(() => {
    const nodes: [number, number, number][] = [];
    const r = 2.2;
    for (let i = 0; i < 45; i++) {
      const theta = i * 2.39996;
      const y = 1 - (i / (45 - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      
      nodes.push([
        x * r + (Math.random() - 0.5) * 0.3,
        y * r + (Math.random() - 0.5) * 0.3,
        z * r + (Math.random() - 0.5) * 0.3
      ]);
    }

    const linePairs: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.7) {
          linePairs.push(...nodes[i], ...nodes[j]);
        }
      }
    }

    return {
      positions: nodes,
      lines: new Float32Array(linePairs)
    };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Base rotation speeds
      const rotSpeed = state.clock.getElapsedTime() * 0.05;
      groupRef.current.rotation.y = rotSpeed;
      
      // Reactive audio amplitude scaling
      // Add slight jitter when speaking
      const audioScale = 1.0 + (globalAudioState.amplitude * 1.8) + (globalAudioState.isSpeaking ? Math.sin(state.clock.getElapsedTime() * 40) * 0.05 : 0);
      groupRef.current.scale.set(audioScale, audioScale, audioScale);

      // Mouse interactive tilt
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.y * 0.25,
        0.05
      );
      groupRef.current.rotation.y += THREE.MathUtils.lerp(
        0,
        mouse.x * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Node Spheres */}
      {positions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial 
            color={idx % 5 === 0 ? "#ff007f" : idx % 3 === 0 ? "#8b5cf6" : "#00f3ff"} 
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Grid connection lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[lines, 3]}
            count={lines.length / 3}
            array={lines}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial 
          color={globalAudioState.isSpeaking ? "#8b5cf6" : "#00f3ff"} 
          transparent 
          opacity={0.3 + (globalAudioState.amplitude * 0.4)} 
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

// Interfaces for CRM, Tool and Log pipelines
interface ToolState {
  id: string;
  name: string;
  icon: React.ReactNode;
  status: 'idle' | 'running' | 'success' | 'error';
  log: string;
}

export default function JarvisVoiceDashboard() {
  const [nlpInput, setNlpInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  
  // Voice engine states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceInput, setVoiceInput] = useState('');
  const [decibels, setDecibels] = useState(0);
  const [frequency, setFrequency] = useState(0);
  const [showConfig, setShowConfig] = useState(false);

  // Settings configs
  const [geminiApiKey, setGeminiApiKey] = useState(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
  const [geminiUrl, setGeminiUrl] = useState('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent');
  // Por defecto usamos el modo por palabra de activación ("Alfernz") que pasa por
  // /api/chat (confiable). El modo Gemini Live (WebSocket) es opcional y requiere
  // que la API de audio en tiempo real esté habilitada para la clave.
  const [useRealtimeApi, setUseRealtimeApi] = useState(false);
  const [voiceBargeIn, setVoiceBargeIn] = useState(true);
  const [continuousListening, setContinuousListening] = useState(true);

  // Speech Recognition API reference
  const recognitionRef = useRef<any>(null);
  const lastVoiceCmdRef = useRef<string>(''); // avoids processing the same phrase twice
  const convoRef = useRef<{ role: 'user' | 'jarvis'; text: string }[]>([]); // conversation memory for /api/chat
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Gemini Live WebSocket refs
  const webSocketRef = useRef<WebSocket | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  // Conversational session management
  const [sessionActive, setSessionActive] = useState(false);
  const sessionTimeoutRef = useRef<any>(null);

  const startSessionTimer = () => {
    if (sessionTimeoutRef.current) {
      clearTimeout(sessionTimeoutRef.current);
    }
    sessionTimeoutRef.current = setTimeout(() => {
      if (useRealtimeApi) {
        // Live Gemini sessions don't expire from client inactivity in the same way,
        // but we can close it if needed, or let it remain active until manually stopped.
        return;
      }
      setSessionActive(false);
      setLogs(prev => [...prev, '[SYS] Sesión de voz inactiva. Pulsa el micrófono para reactivar.']);
    }, 7000); // 7 seconds of silence closes the session
  };

  // Load persisted voice conversation so Alfernz AI remembers between reloads.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('alfernz_voice_history_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) convoRef.current = parsed;
      }
    } catch { /* ignore */ }
  }, []);

  // Warm up the browser's speech voices (they load asynchronously, so the first
  // call to getVoices() is often empty and would pick a robotic default voice).
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const logVoices = () => {
      const vs = window.speechSynthesis.getVoices();
      if (vs.length) {
        console.log('[Alfernz AI] Voces disponibles:', vs.map(v => `${v.name} (${v.lang})`));
        console.log('[Alfernz AI] Voz seleccionada:', pickNaturalVoice()?.name ?? 'ninguna');
      }
    };
    logVoices();
    window.speechSynthesis.addEventListener('voiceschanged', logVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', logVoices);
  }, []);

  useEffect(() => {
    return () => {
      if (sessionTimeoutRef.current) {
        clearTimeout(sessionTimeoutRef.current);
      }
      // Clean up Gemini Live connection on unmount
      if (webSocketRef.current) {
        webSocketRef.current.close();
      }
      if (scriptProcessorRef.current) {
        scriptProcessorRef.current.disconnect();
      }
    };
  }, []);

  // Corporate tools state
  const [tools, setTools] = useState<ToolState[]>([
    { id: 'gmail', name: 'Gmail Inbox Link', icon: <Mail className="w-4 h-4" />, status: 'idle', log: 'Conexión a Gmail inactiva.' },
    { id: 'calendar', name: 'Google Calendar Sync', icon: <Calendar className="w-4 h-4" />, status: 'idle', log: 'Ninguna reunión agendada en este ciclo.' },
    { id: 'github', name: 'GitHub Repositories', icon: <Terminal className="w-4 h-4" />, status: 'idle', log: 'Repositorio corporativo sincronizado.' },
    { id: 'aws', name: 'AWS Cloud Console', icon: <Cloud className="w-4 h-4" />, status: 'idle', log: 'Servidores estables. Sin alertas de carga.' },
    { id: 'whatsapp', name: 'WhatsApp Business API', icon: <Share2 className="w-4 h-4" />, status: 'idle', log: 'Gateway de soporte listo.' },
    { id: 'crm', name: 'CRM Pipeline Engine', icon: <Database className="w-4 h-4" />, status: 'idle', log: 'Sincronizado con base de datos.' }
  ]);

  // Command logs
  const [logs, setLogs] = useState<string[]>([
    '[Alfernz AI] Núcleo cargado correctamente. Pulsa el micrófono y habla.',
    '[SYS] Esperando entrada de voz o comando de texto...'
  ]);

  // Synthesize cyberpunk interface activation sounds
  const playHologramBeep = () => {
    if (typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(950, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1900, audioCtx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
      console.warn("Could not play synthesized audio beep:", e);
    }
  };

  // Picks the most human-sounding Spanish voice available in the browser.
  const pickNaturalVoice = (): SpeechSynthesisVoice | null => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    // Voz preferida estilo Jarvis: Reed (ES) → Rocko (ES) → Google español → primera disponible.
    const jarvisVoice =
      voices.find(v => v.name.includes('Reed') && v.lang.startsWith('es')) ??
      voices.find(v => v.name.includes('Rocko') && v.lang.startsWith('es')) ??
      voices.find(v => v.name.includes('Google español')) ??
      voices[0];

    return jarvisVoice ?? null;
  };

  // Speaks text back to user via SpeechSynthesis
  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // Barge-in (interruption) check
    if (voiceBargeIn) {
      window.speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);

    // Pick the most natural Spanish voice available, by quality priority.
    const voice = pickNaturalVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-ES';
    }

    // Prosodia más grave y pausada (estilo Jarvis).
    utterance.rate = 0.88;
    utterance.pitch = 0.82;
    utterance.volume = 1;

    let speakInterval: any = null;
    utterance.onstart = () => {
      setIsSpeaking(true);
      globalAudioState.isSpeaking = true;
      
      // Simulate real-time speech visualizer wave updates
      speakInterval = setInterval(() => {
        if (globalAudioState.isSpeaking) {
          const randAmp = 0.15 + Math.random() * 0.45;
          globalAudioState.amplitude = randAmp;
          setDecibels(Math.floor(randAmp * 85));
          setFrequency(Math.floor(200 + Math.random() * 400));
        }
      }, 80);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
      globalAudioState.isSpeaking = false;
      globalAudioState.amplitude = 0;
      setDecibels(0);
      setFrequency(0);
      if (speakInterval) clearInterval(speakInterval);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      globalAudioState.isSpeaking = false;
      globalAudioState.amplitude = 0;
      setDecibels(0);
      setFrequency(0);
      if (speakInterval) clearInterval(speakInterval);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Linear resampling helper (downsampling mic input to 16kHz)
  const resampleAudio = (input: Float32Array, inputRate: number, targetRate: number) => {
    if (inputRate === targetRate) return input;
    const ratio = inputRate / targetRate;
    const newLen = Math.round(input.length / ratio);
    const result = new Float32Array(newLen);
    for (let i = 0; i < newLen; i++) {
      const idx = Math.round(i * ratio);
      result[i] = input[idx];
    }
    return result;
  };

  // Convert ArrayBuffer to base64 String
  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  // Base64 to ArrayBuffer utility
  const base64ToArrayBuffer = (base64: string) => {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  };

  // Play raw 24kHz PCM chunks via scheduled buffers to avoid glitches
  const playPCMChunk = (base64PCM: string, audioCtx: AudioContext, analyser: AnalyserNode) => {
    try {
      const buffer = base64ToArrayBuffer(base64PCM);
      const pcm16 = new Int16Array(buffer);
      const float32 = new Float32Array(pcm16.length);
      for (let i = 0; i < pcm16.length; i++) {
        float32[i] = pcm16[i] / 32768.0;
      }

      const sampleRate = 24000;
      const audioBuffer = audioCtx.createBuffer(1, float32.length, sampleRate);
      audioBuffer.copyToChannel(float32, 0);

      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;

      // Connect source to analyser for 3D visualizer reactivity
      source.connect(analyser);
      analyser.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (nextPlayTimeRef.current < now) {
        nextPlayTimeRef.current = now + 0.05; // tiny buffer padding to prevent stutter
      }

      source.start(nextPlayTimeRef.current);

      // Track AI Speaking status
      setIsSpeaking(true);
      globalAudioState.isSpeaking = true;

      // Animate visualizer frequency parameters
      const amplitudeTimer = setInterval(() => {
        if (globalAudioState.isSpeaking) {
          // Calculate active amplitude from float32 slice
          let sum = 0;
          for (let i = 0; i < float32.length; i++) {
            sum += Math.abs(float32[i]);
          }
          const norm = Math.min(1.0, (sum / float32.length) * 6);
          globalAudioState.amplitude = norm;
          setDecibels(Math.min(90, Math.floor(norm * 120)));
          setFrequency(Math.floor(200 + Math.random() * 400));
        }
      }, 50);

      source.onended = () => {
        clearInterval(amplitudeTimer);
        // Turn off speaker status once the scheduled time has passed
        if (audioCtx.currentTime >= nextPlayTimeRef.current - 0.05) {
          setIsSpeaking(false);
          globalAudioState.isSpeaking = false;
          globalAudioState.amplitude = 0;
          setDecibels(0);
          setFrequency(0);
        }
      };

      nextPlayTimeRef.current += audioBuffer.duration;
    } catch (err) {
      console.warn("Error playing PCM audio chunk:", err);
    }
  };

  // Start Realtime Session (Gemini Live WebSocket)
  const startRealtimeSession = async () => {
    if (typeof window === 'undefined') return;
    
    setIsListening(true);
    setLogs(prev => [...prev, '[Alfernz AI] Iniciando conexión WebSocket Realtime con Gemini Live...']);
    playHologramBeep();

    try {
      // 1. Initialize AudioContext and Analyser Node
      const audioCtx = audioContextRef.current || new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      if (!audioContextRef.current) audioContextRef.current = audioCtx;

      const analyser = analyserRef.current || audioCtx.createAnalyser();
      analyser.fftSize = 32;
      analyserRef.current = analyser;

      // Reset play schedule time
      nextPlayTimeRef.current = audioCtx.currentTime;

      // 2. Establish WebSocket to Gemini Live API
      const wsUrl = `${geminiUrl}?key=${geminiApiKey}`;
      const ws = new WebSocket(wsUrl);
      webSocketRef.current = ws;

      ws.onopen = () => {
        // Send Gemini setup configuration
        const setupMessage = {
          setup: {
            model: "models/gemini-2.0-flash-exp",
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: "Aoede" // Premium natural assistant voice
                  }
                }
              }
            },
            systemInstruction: {
              parts: [
                {
                  text: "Eres Alfernz AI, un asistente de voz empresarial de última generación diseñado por el equipo de Google DeepMind. Tu tono de voz debe ser profesional, elegante y carismático. Responde siempre en español de manera concisa y clara. Ayuda a Alexis a coordinar arquitecturas cloud (AWS, Azure, GCP), desarrollo de software y orquestación FinOps."
                }
              ]
            }
          }
        };
        ws.send(JSON.stringify(setupMessage));
        setLogs(prev => [...prev, '[Alfernz AI] Conexión establecida. Háblame en cualquier momento.']);
        setSessionActive(true);
      };

      ws.onmessage = async (event) => {
        try {
          let textData = '';
          if (event.data instanceof Blob) {
            textData = await event.data.text();
          } else {
            textData = event.data;
          }

          const msg = JSON.parse(textData);

          // Handle server audio output
          if (msg.serverContent?.modelTurn?.parts) {
            for (const part of msg.serverContent.modelTurn.parts) {
              if (part.inlineData && part.inlineData.data) {
                const base64Audio = part.inlineData.data;
                playPCMChunk(base64Audio, audioCtx, analyser);
              }
            }
          }

          // Handle transcript printout
          if (msg.serverContent?.modelTurn?.parts) {
            for (const part of msg.serverContent.modelTurn.parts) {
              if (part.text) {
                setVoiceInput(part.text);
              }
            }
          }

          if (msg.serverContent?.turnComplete) {
            // Speech turn finished
            setVoiceInput('');
          }
        } catch (err) {
          console.warn("Error parsing Gemini WebSocket message:", err);
        }
      };

      ws.onerror = (e) => {
        console.error("Gemini WebSocket error:", e);
      };

      ws.onclose = () => {
        setLogs(prev => [...prev, '[SYS] Conexión con Gemini Live finalizada.']);
        setSessionActive(false);
      };

      // 3. Capture microphone audio (User input)
      const localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = localStream;

      // Downsample mic input and send over WebSocket
      const source = audioCtx.createMediaStreamSource(localStream);
      const processor = audioCtx.createScriptProcessor(2048, 1, 1);
      scriptProcessorRef.current = processor;

      const inputSampleRate = audioCtx.sampleRate;
      const targetSampleRate = 16000;

      processor.onaudioprocess = (e) => {
        if (ws.readyState !== WebSocket.OPEN) return;

        const inputData = e.inputBuffer.getChannelData(0);
        
        // Downsample Float32 input buffer to 16kHz
        const resampled = resampleAudio(inputData, inputSampleRate, targetSampleRate);
        
        // Convert to 16-bit PCM (little-endian) buffer
        const pcm16 = new Int16Array(resampled.length);
        for (let i = 0; i < resampled.length; i++) {
          const s = Math.max(-1, Math.min(1, resampled[i]));
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
        }

        const base64PCM = arrayBufferToBase64(pcm16.buffer);

        // Send PCM audio chunk to Gemini
        const audioInputMessage = {
          realtimeInput: {
            mediaChunks: [
              {
                mimeType: "audio/pcm",
                data: base64PCM
              }
            ]
          }
        };
        ws.send(JSON.stringify(audioInputMessage));
      };

      source.connect(processor);
      processor.connect(audioCtx.destination);

      // Analyze local audio (User Voice) for decibels/frequency monitor
      const userAnalyser = audioCtx.createAnalyser();
      userAnalyser.fftSize = 32;
      source.connect(userAnalyser);

      const userFreqData = new Uint8Array(userAnalyser.frequencyBinCount);
      const updateLocalAnalysis = () => {
        if (!userAnalyser || ws.readyState !== WebSocket.OPEN) return;
        userAnalyser.getByteFrequencyData(userFreqData);
        let sum = 0;
        for (let i = 0; i < userFreqData.length; i++) {
          sum += userFreqData[i];
        }
        const avg = sum / userFreqData.length;
        const norm = avg / 255;

        if (!globalAudioState.isSpeaking) {
          globalAudioState.amplitude = norm;
          setDecibels(Math.floor(norm * 90));
          setFrequency(Math.floor(avg * 6.5 + 200));
        }

        animationFrameRef.current = requestAnimationFrame(updateLocalAnalysis);
      };
      updateLocalAnalysis();

    } catch (err: any) {
      console.error(err);
      setLogs(prev => [...prev, `[ERROR] Error de conexión Gemini Live: ${err.message}`]);
      setIsListening(false);
      stopRealtimeSession();
    }
  };

  // Stop Realtime Session
  const stopRealtimeSession = () => {
    if (webSocketRef.current) {
      webSocketRef.current.close();
      webSocketRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(t => t.stop());
      micStreamRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setIsListening(false);
    setSessionActive(false);
    setIsSpeaking(false);
    globalAudioState.amplitude = 0;
    globalAudioState.isSpeaking = false;
    setDecibels(0);
    setFrequency(0);
    setLogs(prev => [...prev, '[Alfernz AI] Conexión Realtime finalizada.']);
  };

  // Start speech recognition engine
  const startVoiceRecognition = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setLogs(prev => [...prev, '[ERROR] Web Speech API no soportada en este navegador. Utilice Google Chrome.']);
      alert('Tu navegador no soporta reconocimiento de voz. Usa Google Chrome o Microsoft Edge, o escribe tu mensaje en el cuadro "Procesar Comando de Texto".');
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'es-ES';

    rec.onstart = () => {
      setIsListening(true);
      setLogs(prev => [...prev, '[MIC] Micrófono activo. Habla y te responderé (no necesitas palabra de activación).']);
      startMicrophoneMonitor();
    };

    rec.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      // Show live transcript as feedback.
      setVoiceInput(finalTranscript || interimTranscript);

      // Only act on a completed phrase, so we don't spam the AI mid-sentence.
      let cmd = finalTranscript.trim();
      if (!cmd) return;

      // Strip an optional leading wake word if the user happens to say it.
      const wakeWords = ['jarvis', 'yarvis', 'harvis', 'yavis', 'javis', 'alfernz', 'alferns', 'alfenz'];
      const lower = cmd.toLowerCase();
      for (const w of wakeWords) {
        const idx = lower.indexOf(w);
        if (idx !== -1) {
          cmd = cmd.slice(idx + w.length).replace(/^[,.\s]+/, '').trim();
          break;
        }
      }
      if (!cmd) return;

      // Avoid processing the exact same phrase twice in a row.
      if (cmd.toLowerCase() === lastVoiceCmdRef.current.toLowerCase()) return;
      lastVoiceCmdRef.current = cmd;

      if (sessionTimeoutRef.current) clearTimeout(sessionTimeoutRef.current);
      playHologramBeep();
      setSessionActive(true);
      setLogs(prev => [...prev, `[USER (VOICE)] ${cmd}`]);
      processCommand(cmd);
      setVoiceInput('');
      startSessionTimer();
    };

    rec.onerror = (e: any) => {
      if (e.error === 'no-speech') return;
      console.warn("Speech recognition error:", e.error);
      setLogs(prev => [...prev, `[ERROR] Excepción de micrófono: ${e.error}`]);
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        setIsListening(false);
        alert('No se pudo acceder al micrófono. Permite el acceso al micrófono en el navegador (icono de candado junto a la URL) y vuelve a pulsar el botón.');
      }
    };

    rec.onend = () => {
      setIsListening(false);
      stopMicrophoneMonitor();
      // Auto-restart if continuous listening is enabled
      if (continuousListening) {
        setTimeout(() => {
          try {
            recognitionRef.current?.start();
          } catch (e) {}
        }, 1000);
      }
    };

    recognitionRef.current = rec;
    rec.start();
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
    stopMicrophoneMonitor();
  };

  // Capture volume decibels from microphone to feed 3D particle updates
  const startMicrophoneMonitor = async () => {
    if (typeof window === 'undefined') return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 32;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      
      const updateMetrics = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // Calculate average amplitude
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        const norm = avg / 255; // Normalize 0 to 1
        
        globalAudioState.amplitude = norm;
        setDecibels(Math.floor(norm * 90)); // Map to dB
        setFrequency(Math.floor(avg * 6.5 + 200)); // Map to Hz

        animationFrameRef.current = requestAnimationFrame(updateMetrics);
      };

      updateMetrics();

    } catch (err) {
      console.warn("Microphone access declined or unavailable:", err);
      setLogs(prev => [...prev, '[WARN] Micrófono no disponible. Use control manual de comandos por texto.']);
    }
  };

  const stopMicrophoneMonitor = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(t => t.stop());
    }
    audioContextRef.current = null;
    analyserRef.current = null;
    setDecibels(0);
    setFrequency(0);
    globalAudioState.amplitude = 0;
  };

  // Call backend to process text/voice commands with Gemini AI
  const processCommand = (cmd: string) => {
    setIsParsing(true);
    const query = cmd.toLowerCase();

    // Trigger tool pipeline animations depending on keywords
    const triggerToolState = (id: string, success: boolean, logMsg: string) => {
      setTools(prev => prev.map(t => {
        if (t.id === id) {
          return { ...t, status: 'running', log: 'Iniciando llamada de API...' };
        }
        return t;
      }));

      setTimeout(() => {
        setTools(prev => prev.map(t => {
          if (t.id === id) {
            return { 
              ...t, 
              status: success ? 'success' : 'error', 
              log: logMsg 
            };
          }
          return t;
        }));
      }, 1500);
    };

    if (query.includes('correo') || query.includes('gmail') || query.includes('leer')) {
      triggerToolState('gmail', true, 'Conexión SSL. 3 correos entrantes procesados.');
    } else if (query.includes('reunión') || query.includes('calendario') || query.includes('agendar')) {
      triggerToolState('calendar', true, 'Llamada Discovery con Cliente registrada.');
    } else if (query.includes('github') || query.includes('repositorio') || query.includes('código')) {
      triggerToolState('github', true, 'Repo: alfernz-zero-trust aprovisionado.');
    } else if (query.includes('servidor') || query.includes('aws') || query.includes('desplegar') || query.includes('gcp')) {
      triggerToolState('aws', true, 'EC2 clusters t3.xlarge escalados. Latencia estable.');
    } else if (query.includes('whatsapp') || query.includes('enviar') || query.includes('mensaje')) {
      triggerToolState('whatsapp', true, 'Mensaje enviado a VP de Operaciones.');
    } else if (query.includes('crm') || query.includes('leads') || query.includes('cliente')) {
      triggerToolState('crm', true, 'Lead NeoBank: Estado Ruteando IA.');
    } else if (query.includes('buscar') || query.includes('web') || query.includes('internet')) {
      setLogs(prev => [...prev, '[TOOL (WEB)] Búsqueda finalizada. Resultados: K8s serverless -12% costos.']);
    }

    // Call local Gemini Chat service proxy WITH conversation history so it keeps
    // context (otherwise it forgets and re-asks your name on every message).
    const priorHistory = convoRef.current.slice();
    fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: cmd, lang: 'es', history: priorHistory })
    })
      .then(res => res.json())
      .then(data => {
        const reply = data.response || 'He interpretado la instrucción.';
        // Persist this turn and cap history length to keep payloads small.
        convoRef.current.push({ role: 'user', text: cmd }, { role: 'jarvis', text: reply });
        if (convoRef.current.length > 20) convoRef.current = convoRef.current.slice(-20);
        try { localStorage.setItem('alfernz_voice_history_v1', JSON.stringify(convoRef.current)); } catch { /* ignore */ }
        speakText(reply);
        setLogs(prev => [...prev, `[Alfernz AI] ${reply}`]);
        setIsParsing(false);
        setNlpInput('');
      })
      .catch(err => {
        console.error("Error calling Gemini API proxy:", err);
        const reply = 'Lo siento, he tenido un problema de conexión con mi módulo de IA local.';
        speakText(reply);
        setLogs(prev => [...prev, `[Alfernz AI] ${reply}`]);
        setIsParsing(false);
        setNlpInput('');
      });
  };

  // Toggle voice recognition mode
  const toggleListeningMode = () => {
    if (useRealtimeApi) {
      if (isListening) {
        stopRealtimeSession();
      } else {
        startRealtimeSession();
      }
    } else {
      if (isListening) {
        stopVoiceRecognition();
      } else {
        startVoiceRecognition();
      }
    }
  };

  return (
    <div className="min-h-dvh bg-[#02000f] text-slate-100 font-sans relative overflow-hidden flex flex-col justify-between">
      
      {/* Laser horizontal scanning line overlay */}
      <div className="absolute left-0 w-full h-[2px] bg-cyan-500/25 shadow-[0_0_15px_rgba(0,243,255,0.8)] pointer-events-none animate-scan z-20" />
      <style jsx global>{`
        @keyframes scan {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
        .animate-scan {
          animation: scan 6s infinite linear;
        }
      `}</style>

      {/* Cyber HUD Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-radial-gradient(circle, transparent 20%, #02000f 90%) pointer-events-none -z-10" />

      {/* HEADER HUD */}
      <header className="bg-[#040118]/80 border-b border-white/5 backdrop-blur-md px-6 py-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-4">
          <Link 
            href="/"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-all text-xs font-semibold animate-pulse"
          >
            <ArrowLeft className="w-4 h-4" />
            Cerrar Consola
          </Link>
          <div className="flex items-center gap-2.5">
            <Orbit className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <div>
              <span className="font-orbitron font-extrabold tracking-widest text-white text-sm">Alfernz AI</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#ff007f] font-bold block">Consola de Voz Holográfica</span>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-6 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isListening ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
            <span>MIC: {isListening ? 'ACTIVO' : 'SILENCIADO'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${sessionActive ? 'bg-cyan-400 animate-ping' : 'bg-zinc-600'}`} />
            <span>CONVERSACIÓN: {sessionActive ? 'ACTIVA' : 'STANDBY'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-violet-500 animate-ping' : 'bg-zinc-600'}`} />
            <span>AUDIO OUT: {isSpeaking ? 'HABLANDO' : 'IDLE'}</span>
          </div>
          <div>
            <button 
              onClick={() => setShowConfig(!showConfig)}
              className="flex items-center gap-1 hover:text-slate-200 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" /> AJUSTES COGNITIVOS
            </button>
          </div>
        </div>
      </header>

      {/* SETTINGS PANEL (Drawer) */}
      <AnimatePresence>
        {showConfig && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#050616] border-b border-white/5 p-6 z-20 text-left"
          >
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <h4 className="font-orbitron text-xs font-bold text-white uppercase">Ajustes de Voz Realtime</h4>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Escucha Continua (Wake Word)</span>
                  <input 
                    type="checkbox" 
                    checked={continuousListening} 
                    onChange={() => setContinuousListening(!continuousListening)}
                    className="w-4 h-4 rounded accent-cyan-500" 
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Interrupción de Voz (Barge-in)</span>
                  <input 
                    type="checkbox" 
                    checked={voiceBargeIn} 
                    onChange={() => setVoiceBargeIn(!voiceBargeIn)}
                    className="w-4 h-4 rounded accent-cyan-500" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h4 className="font-orbitron text-xs font-bold text-white uppercase">Módulos API (Plug & Play)</h4>
                
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">Usar Gemini Live Voice (WebSocket)</span>
                  <input 
                    type="checkbox" 
                    checked={useRealtimeApi} 
                    onChange={() => setUseRealtimeApi(!useRealtimeApi)}
                    className="w-4 h-4 rounded accent-cyan-500" 
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono text-slate-500">Google Gemini API Key</label>
                  <input 
                    type="password" 
                    placeholder="AIzaSy..."
                    value={geminiApiKey}
                    onChange={e => setGeminiApiKey(e.target.value)}
                    className="bg-slate-900 border border-white/5 rounded px-2.5 py-1 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/40" 
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono text-slate-500">Gemini Live WebSocket URL</label>
                  <input 
                    type="text" 
                    placeholder="wss://generativelanguage.googleapis.com..."
                    value={geminiUrl}
                    onChange={e => setGeminiUrl(e.target.value)}
                    className="bg-slate-900 border border-white/5 rounded px-2.5 py-1 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/40" 
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN HUD LAYOUT GRID */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* LEFT COLUMN: Cognitive layers & Diagnostics */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Audio Input frequency analyzer widget */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 flex flex-col gap-4 text-left bg-slate-950/40">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2.5">
              <Activity className="w-4 h-4 text-cyan-400" /> ENTRADA DE AUDIO
            </h3>

            <div className="flex flex-col gap-3 font-mono text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Estado Micrófono:</span>
                <span className={isListening ? 'text-emerald-400 font-bold' : 'text-zinc-500'}>
                  {isListening ? 'MONITOREANDO' : 'INACTIVO'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Ganancia de entrada (Hz):</span>
                <span className="text-white font-bold">{frequency} Hz</span>
              </div>
              <div className="flex justify-between">
                <span>Nivel de Ruido (dB):</span>
                <span className="text-white font-bold">{decibels} dB</span>
              </div>
            </div>

            {/* Audio Wave Visualizer lines */}
            <div className="h-14 bg-slate-950/60 rounded-xl border border-white/5 flex items-center justify-center gap-1.5 px-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-[#00f3ff]/5 pointer-events-none" />
              {[...Array(14)].map((_, i) => {
                const heightMult = isListening ? (decibels / 90) : 0.05;
                const delay = `${i * 60}ms`;
                const calculatedHeight = Math.max(4, Math.sin(i * 0.4) * 35 * heightMult + 10);
                
                return (
                  <motion.div
                    key={i}
                    animate={{ height: isListening ? [calculatedHeight - 5, calculatedHeight + 8, calculatedHeight] : 4 }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
                    style={{ animationDelay: delay }}
                    className={`w-1.5 rounded-full ${isSpeaking ? 'bg-[#8b5cf6] shadow-[0_0_8px_rgba(139,92,246,0.5)]' : 'bg-cyan-400 shadow-[0_0_8px_rgba(0,243,255,0.5)]'}`}
                  />
                );
              })}
            </div>

            {/* Live Voice Transcript Feedback Box */}
            {voiceInput && (
              <div className="mt-2 pt-3 border-t border-white/5 text-left">
                <span className="text-[8px] text-slate-500 block uppercase font-mono tracking-wider">Entrada de Voz Capturada:</span>
                <p className="text-[11px] text-cyan-300 italic mt-1 font-mono">"{voiceInput}"</p>
              </div>
            )}
          </div>

          {/* CRM & Active Tools console */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 flex-1 flex flex-col gap-4 text-left bg-slate-950/40">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2.5">
              <Database className="w-4 h-4 text-[#ff007f]" /> ORQUESTADOR DE HERRAMIENTAS
            </h3>
            
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3 max-h-[350px]">
              {tools.map((t) => (
                <div key={t.id} className="flex flex-col gap-1 text-[10px] font-mono border-b border-white/5 pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 flex items-center gap-1.5">
                      {t.icon}
                      {t.name}
                    </span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border ${
                      t.status === 'idle' 
                        ? 'bg-zinc-950 text-zinc-500 border-zinc-800'
                        : t.status === 'running'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                          : t.status === 'success'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {t.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[9px] mt-0.5 leading-normal">{t.log}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: R3F Canvas showing Audio-Reactive Mesh */}
        <div className="lg:col-span-6 flex flex-col gap-6 relative min-h-[400px]">
          
          {/* Visual state indicator */}
          <div className="absolute top-4 left-4 z-20 flex flex-col text-left font-mono text-[10px] text-slate-400 pointer-events-none">
            <span className="text-cyan-400 font-bold tracking-widest flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full bg-cyan-400 ${isListening ? 'animate-ping' : ''}`} />
              NÚCLEO NEURONAL ALFERNZ
            </span>
            <span className="text-[8px] text-slate-500">Malla 3D WebGL reactiva al volumen de entrada</span>
          </div>

          <div className="flex-1 bg-slate-950/20 border border-white/5 rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
              {/* Overlay HUD grids */}
              <div className="w-80 h-80 rounded-full border border-cyan-500/5 absolute animate-pulse" />
              <div className="w-[420px] h-[420px] rounded-full border border-violet-500/5 absolute" />
            </div>

            <Canvas camera={{ position: [0, 0, 5.5], fov: 55 }} gl={{ antialias: true, alpha: true }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={1.5} color="#8b5cf6" />
              <pointLight position={[-5, -5, -5]} intensity={1} color="#00f3ff" />
              <NeuralNet />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </div>

          {/* Voice controller buttons panel */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 bg-slate-950/80 border border-white/10 rounded-full px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <button
              onClick={toggleListeningMode}
              className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                isListening 
                  ? 'bg-red-500/20 border border-red-500/40 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                  : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.1)]'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            <span className="text-[10px] font-mono font-bold text-slate-400">
              {isListening ? 'MICRÓFONO ACTIVO' : 'PULSE PARA HABLAR'}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: NLP Lexical parser console */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Natural language query parser */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 flex flex-col gap-4 text-left bg-slate-950/40">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2.5">
              <MessageSquare className="w-4 h-4 text-violet-400" /> COMANDOS MANUALES
            </h3>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!nlpInput.trim()) return;
                setLogs(prev => [...prev, `[USER (TEXT)] ${nlpInput}`]);
                processCommand(nlpInput);
              }} 
              className="flex flex-col gap-3"
            >
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Procesar Comando de Texto</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ej. Recomendar stack cloud..."
                  value={nlpInput}
                  onChange={e => setNlpInput(e.target.value)}
                  className="flex-1 bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/40"
                />
                <button
                  type="submit"
                  disabled={isParsing}
                  className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl px-3 hover:bg-cyan-500/20 transition-all flex items-center justify-center cursor-pointer"
                >
                  {isParsing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </div>
            </form>

            {/* Quick Presets commands */}
            <div className="flex flex-col gap-2 mt-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Acciones Rápidas</span>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <button 
                  onClick={() => processCommand('Leer correos nuevos en gmail')}
                  className="bg-slate-900/60 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900 p-2 rounded-xl text-left truncate transition-colors"
                >
                  Gmail Scan
                </button>
                <button 
                  onClick={() => processCommand('Desplegar cluster AWS')}
                  className="bg-slate-900/60 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900 p-2 rounded-xl text-left truncate transition-colors"
                >
                  AWS Deploy
                </button>
                <button 
                  onClick={() => processCommand('Agendar llamada')}
                  className="bg-slate-900/60 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900 p-2 rounded-xl text-left truncate transition-colors"
                >
                  Calendar Booking
                </button>
                <button 
                  onClick={() => processCommand('Verificar CRM')}
                  className="bg-slate-900/60 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900 p-2 rounded-xl text-left truncate transition-colors"
                >
                  CRM Sync
                </button>
              </div>
            </div>
          </div>

          {/* Event logs streaming */}
          <div className="glass-panel border border-white/5 rounded-2xl p-5 flex-1 flex flex-col gap-3 text-left bg-slate-950/40">
            <h3 className="font-orbitron text-xs font-bold tracking-wider text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2.5">
              <Terminal className="w-4 h-4 text-cyan-400" /> REGISTROS COGNITIVOS
            </h3>

            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2 max-h-[200px] font-mono text-[9px] text-slate-400 leading-relaxed">
              {logs.map((log, index) => (
                <div key={index} className="border-b border-white/3 pb-1 border-dashed">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PREMIUM Alfernz AI SECTION */}
        <div className="lg:col-span-12 mt-6 border-t border-white/5 pt-6 flex flex-col gap-4 text-left">
          <h2 className="font-orbitron text-sm font-extrabold tracking-widest text-cyan-400 flex items-center gap-2 animate-pulse">
            <Zap className="w-4 h-4 text-purple-400" /> Alfernz AI | NÚCLEO DE CONTROL Y TELEMETRÍA (GOOGLE AI)
          </h2>
          <p className="text-[10px] text-slate-500 font-mono -mt-2">Visualización en tiempo real del flujo cognitivo, agentes autónomos y métricas de infraestructura cloud.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
            {/* Telemetry Card 1 */}
            <div className="glass-panel border border-white/5 rounded-2xl p-5 bg-slate-950/40 flex flex-col gap-3.5 font-mono text-[10px]">
              <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2">
                <Cpu className="w-3.5 h-3.5 text-purple-400" /> ARQUITECTURA E INGESTIÓN
              </h3>
              <div className="flex flex-col gap-2.5 text-slate-400">
                <div className="flex justify-between">
                  <span>Modelo Activo:</span>
                  <span className="text-white font-bold">Gemini Live (2.0 Flash Exp)</span>
                </div>
                <div className="flex justify-between">
                  <span>Servicio de Inferencia:</span>
                  <span className="text-white">Google AI Studio API</span>
                </div>
                <div className="flex justify-between">
                  <span>Grounding Engine:</span>
                  <span className="text-cyan-400 flex items-center gap-1">
                    <Search className="w-3 h-3" /> Google Search (ACTIVE)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Memoria de Contexto:</span>
                  <span className="text-emerald-400">Firestore Buffer Sync</span>
                </div>
                <div className="flex justify-between">
                  <span>Hospedaje del Core:</span>
                  <span className="text-purple-400">Google Cloud Run</span>
                </div>
              </div>
            </div>

            {/* Telemetry Card 2 */}
            <div className="glass-panel border border-white/5 rounded-2xl p-5 bg-slate-950/40 flex flex-col gap-3.5 font-mono text-[10px]">
              <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2">
                <Orbit className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} /> AGENTES AUTÓNOMOS ACTIVOS
              </h3>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between border-b border-white/3 pb-1.5">
                  <div className="flex flex-col">
                    <span className="text-white font-bold">CTO Virtual (Core)</span>
                    <span className="text-[8px] text-slate-500">Diseño & modernización de microservicios</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded">EJECUTANDO</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/3 pb-1.5">
                  <div className="flex flex-col">
                    <span className="text-white font-bold">Arquitecto Cloud</span>
                    <span className="text-[8px] text-slate-500">Codificación Terraform & Landings en Drive</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded">ONLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-white font-bold">Consultor FinOps</span>
                    <span className="text-[8px] text-slate-500">Análisis y optimización de costes GCP/AWS</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded">ONLINE</span>
                </div>
              </div>
            </div>

            {/* Telemetry Card 3 */}
            <div className="glass-panel border border-white/5 rounded-2xl p-5 bg-slate-950/40 flex flex-col gap-3.5 font-mono text-[10px]">
              <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2 border-b border-white/5 pb-2">
                <Terminal className="w-3.5 h-3.5 text-pink-400" /> CADENA DE PENSAMIENTO (IA 2035)
              </h3>
              <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-3 text-[9px] text-purple-300 overflow-y-auto max-h-[120px] flex flex-col gap-1.5 leading-normal">
                <div>&gt; [t=0ms] Inicializando pipeline cognitivo...</div>
                <div>&gt; [t=45ms] Entrada capturada (16kHz PCM downsampled).</div>
                <div>&gt; [t=180ms] Grounding con búsqueda Google Search completado.</div>
                <div>&gt; [t=290ms] Contexto de Firestore recuperado.</div>
                <div>&gt; [t=310ms] Emitiendo audio 24kHz en canal de streaming...</div>
                <div className="text-cyan-300 animate-pulse">&gt; [t=320ms] Sistemas operativos y listos.</div>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* FOOTER HUD */}
      <footer className="bg-[#040118]/80 border-t border-white/5 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-mono text-slate-500 z-30">
        <span>&copy; {new Date().getFullYear()} Alfernz AI. CO-PILOTO DIGITAL DE TRANSFORMACIÓN GOOGLE CLOUD Y IA DE ÚLTIMA GENERACIÓN.</span>
        <div className="flex gap-4">
          <span>ALGORITMO COGNITIVO DECIBELES</span>
          <span>ESTADO: MONITOREANDO</span>
        </div>
      </footer>

    </div>
  );
}
