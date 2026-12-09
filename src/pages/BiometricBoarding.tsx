import { useContext, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/languageContext';
import {
  ScanFace,
  Shield,
  Lock,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Fingerprint,
  Eye,
  Clock,
  Sparkles,
  ArrowRight,
  Terminal,
  Users,
  Activity,
  FlaskConical,
  Plane,
  Database,
  Cpu,
  Ban,
  TrendingUp
} from 'lucide-react';

const BiometricBoarding = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';

  // ============ ESTADO DE LA SIMULACIÓN ============
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'MATCHING' | 'VERIFIED' | 'REJECTED'>('IDLE');
  const [similarity, setSimilarity] = useState(0);
  const [processingTime, setProcessingTime] = useState(0);
  const [currentPassenger, setCurrentPassenger] = useState(1);
  const [totalVerified, setTotalVerified] = useState(0);
  const [totalRejected, setTotalRejected] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    `[${new Date().toLocaleTimeString()}] INFO: Biometric engine initialized. InsightFace ArcFace loaded.`,
    `[${new Date().toLocaleTimeString()}] INFO: Flight AA-1234 gallery loaded (48 passengers).`,
    `[${new Date().toLocaleTimeString()}] INFO: Gate A4 ready. Waiting for passengers...`,
  ]);

  const simulationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulación del flujo biométrico
  useEffect(() => {
    simulationRef.current = setInterval(() => {
      setStatus(prev => {
        switch (prev) {
          case 'IDLE':
            setSimilarity(0);
            setProcessingTime(0);
            setLogs(l => [`[${new Date().toLocaleTimeString()}] 👤 Passenger #${currentPassenger} detected at gate.`, ...l].slice(0, 8));
            return 'SCANNING';

          case 'SCANNING':
            setProcessingTime(45);
            setLogs(l => [`[${new Date().toLocaleTimeString()}] 🔍 RetinaFace: Face detected (confidence: 0.98)`, ...l].slice(0, 8));
            return 'MATCHING';

          case 'MATCHING':
            // 95% probabilidad de VERIFIED, 5% REJECTED
            const isVerified = Math.random() > 0.05;
            const sim = isVerified ? 0.72 + Math.random() * 0.25 : 0.15 + Math.random() * 0.2;
            setSimilarity(sim);
            setProcessingTime(120 + Math.random() * 80);

            if (isVerified) {
              setLogs(l => [`[${new Date().toLocaleTimeString()}] ✅ VERIFIED: similarity=${sim.toFixed(3)} > threshold=0.40`, ...l].slice(0, 8));
              setTotalVerified(v => v + 1);
              setCurrentPassenger(p => p + 1);
              return 'VERIFIED';
            } else {
              setLogs(l => [`[${new Date().toLocaleTimeString()}] ❌ REJECTED: similarity=${sim.toFixed(3)} < threshold=0.40`, ...l].slice(0, 8));
              setTotalRejected(r => r + 1);
              setCurrentPassenger(p => p + 1);
              return 'REJECTED';
            }

          case 'VERIFIED':
          case 'REJECTED':
            setLogs(l => [`[${new Date().toLocaleTimeString()}] ⏳ Gate ready for next passenger.`, ...l].slice(0, 8));
            return 'IDLE';

          default:
            return 'IDLE';
        }
      });
    }, 1800);

    return () => {
      if (simulationRef.current) clearInterval(simulationRef.current);
    };
  }, [currentPassenger]);

  // Colores por estado (adaptados a paleta AeroMind)
  const statusColors = {
    IDLE: { bg: 'bg-[#7B8FA3]/10', border: 'border-[#7B8FA3]/20', text: 'text-[#7B8FA3]', glow: '' },
    SCANNING: { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', glow: 'shadow-[#4A90E2]/30' },
    MATCHING: { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', glow: 'shadow-[#9B59B6]/30' },
    VERIFIED: { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', glow: 'shadow-[#27AE60]/30' },
    REJECTED: { bg: 'bg-[#E74C3C]/10', border: 'border-[#E74C3C]/20', text: 'text-[#E74C3C]', glow: 'shadow-[#E74C3C]/30' }
  };

  const currentColors = statusColors[status];

  // Pipeline steps
  const pipelineSteps = [
    {
      icon: ScanFace,
      title: isEs ? 'Detección Facial' : 'Face Detection',
      tech: 'RetinaFace',
      desc: isEs ? 'Detecta el rostro en la imagen con alta precisión, incluso con iluminación variable.' : 'Detects the face in the image with high precision, even with variable lighting.',
      metric: '<50ms',
      color: 'blue'
    },
    {
      icon: Fingerprint,
      title: isEs ? 'Extracción de Embedding' : 'Embedding Extraction',
      tech: 'ArcFace 512D',
      desc: isEs ? 'Convierte el rostro en un vector matemático de 512 dimensiones único para cada persona.' : 'Converts the face into a unique 512-dimensional mathematical vector for each person.',
      metric: '512D',
      color: 'purple'
    },
    {
      icon: Database,
      title: isEs ? 'Matching 1:1' : '1:1 Matching',
      tech: 'Cosine Similarity',
      desc: isEs ? 'Compara el embedding con la galería aislada del vuelo actual (no base central).' : 'Compares the embedding with the flight-isolated gallery (not central database).',
      metric: '<100ms',
      color: 'lightblue'
    },
    {
      icon: CheckCircle2,
      title: isEs ? 'Decisión Final' : 'Final Decision',
      tech: 'Threshold 0.40',
      desc: isEs ? 'Si la similitud > 0.40 → VERIFICADO. Si no → RECHAZADO. Sin zona gris.' : 'If similarity > 0.40 → VERIFIED. Otherwise → REJECTED. No gray area.',
      metric: '<1s total',
      color: 'green'
    }
  ];

  const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string; hex: string }> = {
    blue: { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0', hex: '#4A90E2' },
    purple: { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', gradient: 'from-[#9B59B6]/20 to-[#9B59B6]/0', hex: '#9B59B6' },
    lightblue: { bg: 'bg-[#7BB3F0]/10', border: 'border-[#7BB3F0]/20', text: 'text-[#7BB3F0]', gradient: 'from-[#7BB3F0]/20 to-[#7BB3F0]/0', hex: '#7BB3F0' },
    green: { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', gradient: 'from-[#27AE60]/20 to-[#27AE60]/0', hex: '#27AE60' }
  };

  return (
    <div className="min-h-screen bg-[#E8EDF2] text-[#1A2A3A]">

      {/* ============ HERO CON IMAGEN DE FONDO ============ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#E8EDF2]">
        {/* Imagen de fondo (biometría/aeropuerto) */}
        <img
  src="images/airport-security-biometrics.jpg"
  alt="Airport Boarding Gate"
  className="absolute inset-0 w-full h-full object-cover object-center"
  style={{ filter: 'saturate(0.6) brightness(1.15)' }}
/>

        {/* White Wash: gradiente blanco que "lava" la imagen */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#E8EDF2] via-[#E8EDF2]/85 to-[#E8EDF2]/30"></div>
        
        {/* Capa superior de tono */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F7FA]/60 via-transparent to-[#27AE60]/10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#27AE60]/30 text-[#27AE60] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Fingerprint className="w-3 h-3" />
            {isEs ? 'MÓDULO BIOMÉTRICO' : 'BIOMETRIC MODULE'}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05] text-[#1A2A3A]">
            {isEs ? (
              <>
                Embarque sin fricción,
                <br />
                <span className="bg-gradient-to-r from-[#27AE60] via-[#4A90E2] to-[#7BB3F0] bg-clip-text text-transparent">
                  privacidad por diseño
                </span>
              </>
            ) : (
              <>
                Frictionless boarding,
                <br />
                <span className="bg-gradient-to-r from-[#27AE60] via-[#4A90E2] to-[#7BB3F0] bg-clip-text text-transparent">
                  privacy by design
                </span>
              </>
            )}
                  </h1>

                  <p className="text-lg md:text-xl font-medium text-[#3e4d5b] max-w-3xl mx-auto leading-relaxed mb-10">
                      {isEs
                          ? 'Verificación facial 1:1 en menos de 1 segundo. Galerías aisladas por vuelo, procesamiento en RAM, destrucción automática post-vuelo. Cumple GDPR, ISO/IEC 19794-5 y estándares IATA.'
                          : '1:1 facial verification in under 1 second. Flight-isolated galleries, in-RAM processing, automatic post-flight destruction. Complies with GDPR, ISO/IEC 19794-5, and IATA standards.'}
                  </p>


                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
                          href="#live-demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#27AE60] hover:bg-[#27AE60]/90 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:shadow-[#27AE60]/30"
            >
              {isEs ? 'Ver Demo en Vivo' : 'View Live Demo'}
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/80 hover:bg-white text-[#1A2A3A] border border-[#B8C5D6] rounded-xl font-semibold transition-all shadow-sm hover:shadow-md backdrop-blur-sm"
            >
              {isEs ? 'Volver al Inicio' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SIMULACIÓN EN VIVO ============ */}
      <section id="live-demo" className="py-24 bg-[#E8EDF2] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Badge de simulación */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 border border-[#F39C12]/30 rounded-full backdrop-blur-sm shadow-sm">
              <FlaskConical className="w-4 h-4 text-[#F39C12]" />
              <span className="text-xs font-mono font-bold text-[#F39C12] uppercase tracking-wider">
                {isEs ? '⚠ Demo Interactiva · Flujo biométrico simulado en tiempo real' : '⚠ Interactive Demo · Simulated biometric flow in real-time'}
              </span>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Observa el Sistema en Acción' : 'Watch the System in Action'}
            </h2>
            <p className="text-lg text-[#7B8FA3]">
              {isEs
                ? 'Cada pasajero pasa por los 4 pasos del pipeline en menos de 1 segundo.'
                : 'Each passenger goes through the 4 pipeline steps in under 1 second.'}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Columna izquierda: Métricas */}
            <div className="space-y-4">
              {/* Estado actual */}
              <div className={`bg-white border ${currentColors.border} rounded-2xl p-5 transition-all duration-500 shadow-sm`}>
                <div className="flex items-center gap-2 text-[#7B8FA3] mb-2">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase">{isEs ? 'Estado' : 'Status'}</span>
                </div>
                <div className={`text-2xl font-bold ${currentColors.text} uppercase tracking-wider`}>
                  {status === 'IDLE' && (isEs ? 'Esperando' : 'Waiting')}
                  {status === 'SCANNING' && (isEs ? 'Escaneando' : 'Scanning')}
                  {status === 'MATCHING' && (isEs ? 'Comparando' : 'Matching')}
                  {status === 'VERIFIED' && (isEs ? 'Verificado' : 'Verified')}
                  {status === 'REJECTED' && (isEs ? 'Rechazado' : 'Rejected')}
                </div>
              </div>

              {/* Similitud */}
              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#7B8FA3]">
                    <Fingerprint className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">Similarity</span>
                  </div>
                  <span className={`text-xs font-bold ${similarity > 0.4 ? 'text-[#27AE60]' : similarity > 0 ? 'text-[#E74C3C]' : 'text-[#7B8FA3]'}`}>
                    {similarity > 0 ? similarity.toFixed(3) : '—'}
                  </span>
                </div>
                <div className="w-full bg-[#E8EDF2] rounded-full h-2 overflow-hidden relative">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${similarity > 0.4 ? 'bg-[#27AE60]' : similarity > 0 ? 'bg-[#E74C3C]' : 'bg-[#B8C5D6]'}`}
                    style={{ width: `${similarity * 100}%` }}
                  ></div>
                  {/* Línea de threshold */}
                  <div className="absolute top-0 h-2 w-0.5 bg-[#F39C12]" style={{ left: '40%' }}></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] font-mono text-[#7B8FA3]">
                  <span>0.00</span>
                  <span className="text-[#F39C12]">0.40 (threshold)</span>
                  <span>1.00</span>
                </div>
              </div>

              {/* Tiempo de procesamiento */}
              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 text-[#7B8FA3] mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase">{isEs ? 'Tiempo' : 'Time'}</span>
                </div>
                <div className="text-3xl font-bold text-[#4A90E2]">
                  {processingTime > 0 ? processingTime.toFixed(0) : '—'}
                  <span className="text-lg text-[#7B8FA3]">ms</span>
                </div>
              </div>

              {/* Contadores */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#27AE60]">{totalVerified}</div>
                  <div className="text-[10px] text-[#7B8FA3] uppercase tracking-wider">
                    {isEs ? 'Verificados' : 'Verified'}
                  </div>
                </div>
                <div className="bg-[#E74C3C]/10 border border-[#E74C3C]/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#E74C3C]">{totalRejected}</div>
                  <div className="text-[10px] text-[#7B8FA3] uppercase tracking-wider">
                    {isEs ? 'Rechazados' : 'Rejected'}
                  </div>
                </div>
              </div>

              {/* Info del vuelo */}
              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Plane className="w-4 h-4 text-[#4A90E2]" />
                  <span className="text-xs font-mono text-[#7B8FA3] uppercase">{isEs ? 'Vuelo Activo' : 'Active Flight'}</span>
                </div>
                <div className="text-lg font-bold text-[#1A2A3A] mb-1">AA-1234</div>
                <div className="text-xs text-[#7B8FA3]">DFW → MIA · Gate A4</div>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#7B8FA3]">
                  <Users className="w-3 h-3" />
                  <span>48 / 180 {isEs ? 'embarcados' : 'boarded'}</span>
                </div>
              </div>
            </div>

            {/* Columna central: Feed visual */}
            <div className="lg:col-span-2 space-y-6">

              {/* Simulación de cámara */}
              <div className="relative bg-[#1A2A3A] border border-[#B8C5D6] rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(39,174,96,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(39,174,96,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                {/* Overlay de estado */}
                {status === 'VERIFIED' && (
                  <div className="absolute inset-0 bg-[#27AE60]/10 animate-pulse pointer-events-none z-20"></div>
                )}
                {status === 'REJECTED' && (
                  <div className="absolute inset-0 bg-[#E74C3C]/10 animate-pulse pointer-events-none z-20"></div>
                )}

                {/* Pasajero simulado */}
                <div className={`relative transition-all duration-500 ${status === 'IDLE' ? 'opacity-30 scale-95' : 'opacity-100 scale-100'}`}>
                  <div className={`w-48 h-64 md:w-56 md:h-72 bg-[#2C3E50]/50 rounded-2xl border-2 ${currentColors.border} flex items-center justify-center text-7xl md:text-8xl relative`}>
                    👤
                    {/* Esquinas del bounding box */}
                    <div className={`absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 ${currentColors.text.replace('text-', 'border-')}`}></div>
                    <div className={`absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 ${currentColors.text.replace('text-', 'border-')}`}></div>
                    <div className={`absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 ${currentColors.text.replace('text-', 'border-')}`}></div>
                    <div className={`absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 ${currentColors.text.replace('text-', 'border-')}`}></div>

                    {/* Landmarks faciales simulados */}
                    {status === 'SCANNING' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-4">
                          {[...Array(9)].map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 bg-[#4A90E2] rounded-full shadow-[0_0_8px_rgba(74,144,226,0.8)] animate-pulse"></div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Resultado superpuesto */}
                    {status === 'VERIFIED' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#27AE60]/20 backdrop-blur-sm rounded-2xl">
                        <CheckCircle2 className="w-20 h-20 text-[#27AE60]" />
                      </div>
                    )}
                    {status === 'REJECTED' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#E74C3C]/20 backdrop-blur-sm rounded-2xl">
                        <XCircle className="w-20 h-20 text-[#E74C3C]" />
                      </div>
                    )}
                  </div>

                  {/* Label del pasajero */}
                  <div className={`absolute -top-8 left-0 px-3 py-1 rounded text-xs font-bold ${currentColors.bg} ${currentColors.border} border ${currentColors.text}`}>
                    Passenger #{currentPassenger}
                  </div>
                </div>

                {/* LIVE badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur rounded-full border border-white/10 z-10">
                  <div className="w-2 h-2 bg-[#E74C3C] rounded-full animate-pulse"></div>
                  <span className="text-xs font-mono text-white">LIVE · 30 FPS</span>
                </div>

                {/* Status badge */}
                <div className={`absolute top-4 right-4 px-4 py-2 rounded-lg border ${currentColors.bg} ${currentColors.border} backdrop-blur z-10`}>
                  <span className={`text-xs font-mono font-bold ${currentColors.text} uppercase tracking-wider`}>
                    {status}
                  </span>
                </div>

                {/* Info inferior */}
                <div className="absolute bottom-4 left-4 px-3 py-2 bg-black/60 backdrop-blur rounded-lg border border-white/10 z-10">
                  <div className="text-xs font-mono text-slate-400 mb-1">GATE</div>
                  <div className="text-lg font-bold text-white">A4</div>
                </div>

                <div className="absolute bottom-4 right-4 px-3 py-2 bg-black/60 backdrop-blur rounded-lg border border-white/10 z-10">
                  <div className="text-xs font-mono text-slate-400 mb-1">FLIGHT</div>
                  <div className="text-lg font-bold text-white">AA-1234</div>
                </div>
              </div>

              {/* Consola de logs */}
              <div className="bg-[#1A2A3A] border border-[#B8C5D6] rounded-2xl p-4 font-mono text-xs h-56 overflow-y-auto">
                <div className="flex items-center gap-2 text-[#7B8FA3] mb-3 pb-2 border-b border-[#B8C5D6]/30">
                  <Terminal className="w-4 h-4" />
                  <span>{isEs ? 'Registro de Eventos Biométricos' : 'Biometric Event Log'}</span>
                </div>
                <div className="space-y-1.5">
                  {logs.map((log, idx) => {
                    const isVerified = log.includes('✅');
                    const isRejected = log.includes('❌');
                    const isInfo = log.includes('INFO');
                    const isDetect = log.includes('🔍');
                    const isPassenger = log.includes('👤');

                    return (
                      <div key={idx} className="text-[#B8C5D6]">
                        <span className="text-[#4A90E2]">{log.split(']')[0]}]</span>
                        <span className={
                          isVerified ? 'text-[#27AE60] font-bold' :
                          isRejected ? 'text-[#E74C3C] font-bold' :
                          isDetect ? 'text-[#4A90E2]' :
                          isPassenger ? 'text-[#F39C12]' :
                          isInfo ? 'text-[#7B8FA3]' :
                          'text-[#B8C5D6]'
                        }>
                          {log.split(']')[1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PIPELINE TÉCNICO ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <Cpu className="w-3 h-3" />
              {isEs ? 'PIPELINE TÉCNICO' : 'TECHNICAL PIPELINE'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? '4 Pasos, Menos de 1 Segundo' : '4 Steps, Under 1 Second'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Cada pasajero pasa por un pipeline completo de detección, embedding, matching y decisión.'
                : 'Each passenger goes through a complete pipeline of detection, embedding, matching, and decision.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              const colors = colorMap[step.color];

              return (
                <div key={idx} className="relative group">
                  <div className={`bg-[#F5F7FA] border ${colors.border} rounded-2xl p-6 h-full hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 shadow-sm`}>
                    <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div className={`text-[10px] font-mono ${colors.text} uppercase tracking-wider mb-1`}>
                      {step.tech}
                    </div>
                    <h3 className="text-lg font-bold text-[#1A2A3A] mb-2">{step.title}</h3>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed mb-4">{step.desc}</p>
                    <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${colors.bg} border ${colors.border}`}>
                      <Zap className={`w-3 h-3 ${colors.text}`} />
                      <span className={`text-xs font-bold ${colors.text}`}>{step.metric}</span>
                    </div>
                  </div>

                  {/* Flecha entre pasos */}
                  {idx < pipelineSteps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-[#B8C5D6]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ MÉTRICAS DE SEGURIDAD ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Métricas de Seguridad Industrial' : 'Industrial-Grade Security Metrics'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Validado en pruebas con 50 pasajeros reales. Superamos los benchmarks de la industria.'
                : 'Validated in tests with 50 real passengers. We exceed industry benchmarks.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* FAR */}
            <div className="group relative bg-gradient-to-br from-[#27AE60]/10 to-white border border-[#27AE60]/20 rounded-3xl p-8 overflow-hidden hover:border-[#27AE60]/40 transition-all duration-500 shadow-sm">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#27AE60]/10 rounded-full blur-3xl group-hover:bg-[#27AE60]/20 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-6 h-6 text-[#27AE60]" />
                  <span className="text-xs font-mono text-[#27AE60] uppercase tracking-wider">FAR</span>
                </div>
                <div className="text-6xl font-bold text-[#27AE60] mb-2">0%</div>
                <div className="text-sm text-[#7B8FA3] mb-3">False Acceptance Rate</div>
                <p className="text-xs text-[#7B8FA3] leading-relaxed">
                  {isEs
                    ? 'Cero falsas aceptaciones en 50 pruebas. Nadie entra sin ser quien dice ser.'
                    : 'Zero false acceptances in 50 tests. Nobody enters without being who they claim to be.'}
                </p>
                <div className="mt-4 pt-4 border-t border-[#B8C5D6]/30">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7B8FA3]">{isEs ? 'Industria' : 'Industry'}</span>
                    <span className="text-[#7B8FA3]">&lt;0.1%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-[#27AE60] font-bold">AeroMind</span>
                    <span className="text-[#27AE60] font-bold">0%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* FRR */}
            <div className="group relative bg-gradient-to-br from-[#4A90E2]/10 to-white border border-[#4A90E2]/20 rounded-3xl p-8 overflow-hidden hover:border-[#4A90E2]/40 transition-all duration-500 shadow-sm">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#4A90E2]/10 rounded-full blur-3xl group-hover:bg-[#4A90E2]/20 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-6 h-6 text-[#4A90E2]" />
                  <span className="text-xs font-mono text-[#4A90E2] uppercase tracking-wider">FRR</span>
                </div>
                <div className="text-6xl font-bold text-[#4A90E2] mb-2">&lt;5%</div>
                <div className="text-sm text-[#7B8FA3] mb-3">False Rejection Rate</div>
                <p className="text-xs text-[#7B8FA3] leading-relaxed">
                  {isEs
                    ? 'Menos de 5 falsos rechazos por cada 100 pasajeros. Flujo continuo sin cuellos de botella.'
                    : 'Less than 5 false rejections per 100 passengers. Continuous flow without bottlenecks.'}
                </p>
                <div className="mt-4 pt-4 border-t border-[#B8C5D6]/30">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7B8FA3]">{isEs ? 'Industria' : 'Industry'}</span>
                    <span className="text-[#7B8FA3]">&lt;10%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-[#4A90E2] font-bold">AeroMind</span>
                    <span className="text-[#4A90E2] font-bold">&lt;5%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Velocidad */}
            <div className="group relative bg-gradient-to-br from-[#9B59B6]/10 to-white border border-[#9B59B6]/20 rounded-3xl p-8 overflow-hidden hover:border-[#9B59B6]/40 transition-all duration-500 shadow-sm">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#9B59B6]/10 rounded-full blur-3xl group-hover:bg-[#9B59B6]/20 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-6 h-6 text-[#9B59B6]" />
                  <span className="text-xs font-mono text-[#9B59B6] uppercase tracking-wider">{isEs ? 'Velocidad' : 'Speed'}</span>
                </div>
                <div className="text-6xl font-bold text-[#9B59B6] mb-2">&lt;1s</div>
                <div className="text-sm text-[#7B8FA3] mb-3">
                  {isEs ? 'Por pasajero' : 'Per passenger'}
                </div>
                <p className="text-xs text-[#7B8FA3] leading-relaxed">
                  {isEs
                    ? '10x más rápido que verificación manual. Elimina colas y retrasos en horas pico.'
                    : '10x faster than manual verification. Eliminates queues and delays during peak hours.'}
                </p>
                <div className="mt-4 pt-4 border-t border-[#B8C5D6]/30">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7B8FA3]">{isEs ? 'Manual' : 'Manual'}</span>
                    <span className="text-[#7B8FA3]">15-30s</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-[#9B59B6] font-bold">AeroMind</span>
                    <span className="text-[#9B59B6] font-bold">&lt;1s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PRIVACIDAD POR DISEÑO ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <Lock className="w-3 h-3" />
              {isEs ? 'PRIVACIDAD POR DISEÑO' : 'PRIVACY BY DESIGN'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Tus Datos Biométricos, Bajo Tu Control' : 'Your Biometric Data, Under Your Control'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Diseñado desde el primer día para cumplir GDPR, CCPA y las normativas más estrictas de privacidad.'
                : 'Designed from day one to comply with GDPR, CCPA, and the strictest privacy regulations.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Lock,
                title: isEs ? 'Galerías Aisladas por Vuelo' : 'Flight-Isolated Galleries',
                desc: isEs
                  ? 'Cada vuelo tiene su propia galería de rostros. No existe una base de datos central que pueda ser comprometida. Si un vuelo termina, sus datos desaparecen con él.'
                  : 'Each flight has its own face gallery. No central database exists that could be compromised. When a flight ends, its data disappears with it.',
                color: 'blue'
              },
              {
                icon: Cpu,
                title: isEs ? 'Procesamiento en RAM' : 'In-RAM Processing',
                desc: isEs
                  ? 'Los embeddings faciales se procesan íntegramente en memoria. Nunca se escriben en disco, nunca se envían a la nube. Velocidad máxima + seguridad total.'
                  : 'Facial embeddings are processed entirely in memory. Never written to disk, never sent to the cloud. Maximum speed + total security.',
                color: 'purple'
              },
              {
                icon: Ban,
                title: isEs ? 'Destrucción Automática Post-Vuelo' : 'Automatic Post-Flight Destruction',
                desc: isEs
                  ? 'Cuando el vuelo finaliza, la galería se elimina automáticamente de la memoria. Cero datos biométricos persistentes. Cero riesgo de filtración futura.'
                  : 'When the flight ends, the gallery is automatically deleted from memory. Zero persistent biometric data. Zero risk of future leakage.',
                color: 'green'
              },
              {
                icon: Shield,
                title: isEs ? 'Edge Computing (Sin Nube)' : 'Edge Computing (No Cloud)',
                desc: isEs
                  ? 'Todo el procesamiento ocurre localmente en el hardware del aeropuerto (Jetson Nano). Los datos biométricos nunca salen de las instalaciones físicas.'
                  : 'All processing happens locally on airport hardware (Jetson Nano). Biometric data never leaves the physical facilities.',
                color: 'lightblue'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              const colors = colorMap[item.color];

              return (
                <div key={idx} className={`group relative bg-[#F5F7FA] border ${colors.border} rounded-2xl p-6 hover:border-opacity-60 transition-all duration-300 shadow-sm`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1A2A3A] mb-2">{item.title}</h3>
                      <p className="text-sm text-[#7B8FA3] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ COMPARACIÓN CON MÉTODOS TRADICIONALES ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'El Antes y el Después' : 'Before and After'}
            </h2>
            <p className="text-lg text-[#7B8FA3]">
              {isEs
                ? 'Compara el embarque tradicional con el embarque biométrico AeroMind.'
                : 'Compare traditional boarding with AeroMind biometric boarding.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Tradicional */}
            <div className="bg-[#E74C3C]/5 border border-[#E74C3C]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <XCircle className="w-5 h-5 text-[#E74C3C]" />
                <h3 className="text-lg font-bold text-[#E74C3C]">
                  {isEs ? 'Embarque Tradicional' : 'Traditional Boarding'}
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  { label: isEs ? 'Tiempo por pasajero' : 'Time per passenger', value: '15-30s' },
                  { label: isEs ? 'Documentos requeridos' : 'Documents required', value: isEs ? 'Pasaporte + boarding pass' : 'Passport + boarding pass' },
                  { label: isEs ? 'Riesgo de fraude' : 'Fraud risk', value: isEs ? 'Alto' : 'High' },
                  { label: isEs ? 'Colas en hora pico' : 'Peak hour queues', value: isEs ? 'Frecuentes' : 'Frequent' },
                  { label: isEs ? 'Agentes necesarios' : 'Required agents', value: '2-3' },
                  { label: isEs ? 'Experiencia pasajero' : 'Passenger experience', value: isEs ? 'Estresante' : 'Stressful' }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 pb-3 border-b border-[#E74C3C]/10 last:border-0">
                    <XCircle className="w-4 h-4 text-[#E74C3C] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">{item.label}</div>
                      <div className="text-sm text-[#1A2A3A] font-medium">{item.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* AeroMind */}
            <div className="bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                <h3 className="text-lg font-bold text-[#27AE60]">
                  AeroMind {isEs ? 'Biometría' : 'Biometrics'}
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  { label: isEs ? 'Tiempo por pasajero' : 'Time per passenger', value: '<1s' },
                  { label: isEs ? 'Documentos requeridos' : 'Documents required', value: isEs ? 'Ninguno (solo tu rostro)' : 'None (just your face)' },
                  { label: isEs ? 'Riesgo de fraude' : 'Fraud risk', value: isEs ? 'Mínimo (FAR 0%)' : 'Minimal (0% FAR)' },
                  { label: isEs ? 'Colas en hora pico' : 'Peak hour queues', value: isEs ? 'Eliminadas' : 'Eliminated' },
                  { label: isEs ? 'Agentes necesarios' : 'Required agents', value: '0' },
                  { label: isEs ? 'Experiencia pasajero' : 'Passenger experience', value: isEs ? 'Fluida y sin fricción' : 'Smooth and frictionless' }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 pb-3 border-b border-[#27AE60]/10 last:border-0">
                    <CheckCircle2 className="w-4 h-4 text-[#27AE60] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">{item.label}</div>
                      <div className="text-sm text-[#1A2A3A] font-bold">{item.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CUMPLIMIENTO NORMATIVO ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Cumplimiento Normativo' : 'Regulatory Compliance'}
            </h2>
            <p className="text-lg text-[#7B8FA3]">
              {isEs
                ? 'Diseñado para cumplir con las normativas más exigentes del mundo.'
                : 'Designed to comply with the world\'s most demanding regulations.'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'GDPR', desc: isEs ? 'Protección de datos UE' : 'EU data protection', color: 'blue' },
              { name: 'CCPA', desc: isEs ? 'Privacidad California' : 'California privacy', color: 'purple' },
              { name: 'ISO/IEC 19794-5', desc: isEs ? 'Datos biométricos' : 'Biometric data', color: 'green' },
              { name: 'IATA One ID', desc: isEs ? 'Estándar biométrico' : 'Biometric standard', color: 'lightblue' }
            ].map((item, idx) => {
              const colors = colorMap[item.color];
              return (
                <div key={idx} className={`bg-[#F5F7FA] border ${colors.border} rounded-xl p-5 text-center hover:border-opacity-60 transition-all shadow-sm`}>
                  <div className={`text-xl font-bold ${colors.text} mb-1`}>{item.name}</div>
                  <div className="text-xs text-[#7B8FA3]">{item.desc}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-[#7B8FA3] italic max-w-3xl mx-auto">
              {isEs
                ? '* AeroMind está diseñado para alinearse con estos estándares. La certificación oficial depende de la implementación específica y auditorías de terceros.'
                : '* AeroMind is designed to align with these standards. Official certification depends on specific implementation and third-party audits.'}
            </p>
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="py-24 bg-[#E8EDF2] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#27AE60]/10 via-[#E8EDF2] to-[#E8EDF2]"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="bg-white border border-[#27AE60]/20 rounded-3xl p-10 md:p-14 hover:border-[#27AE60]/40 transition-all duration-500 shadow-lg">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-2xl mb-6">
              <Fingerprint className="w-8 h-8 text-[#27AE60]" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-4">
              {isEs ? '¿Listo para eliminar las colas de embarque?' : 'Ready to eliminate boarding queues?'}
            </h2>
            <p className="text-lg text-[#7B8FA3] mb-8 max-w-2xl mx-auto">
              {isEs
                ? 'Implementa el sistema biométrico más rápido, seguro y privado del mercado. Open source, compliant con GDPR, listo para producción.'
                : 'Deploy the fastest, most secure, and most private biometric system on the market. Open source, GDPR compliant, production-ready.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/80 hover:bg-white text-[#1A2A3A] border border-[#B8C5D6] rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
              >
                {isEs ? 'Volver al Inicio' : 'Back to Home'}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BiometricBoarding;