import { useContext, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/languageContext';
import {
  AlertTriangle,
  Zap,
  Plane,
  Clock,
  TrendingDown,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Terminal,
  FlaskConical,
  Shield,
  Activity,
  ArrowRight,
  CloudRain,
  Lock,
  Building2,
  Gauge,
  Sparkles,
  Play,
  RotateCcw
} from 'lucide-react';

const WhatIf = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';

  // ============ ESTADO DE LA SIMULACIÓN ============
  const [activeScenario, setActiveScenario] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    `[${new Date().toLocaleTimeString()}] INFO: What-If Engine initialized.`,
    `[${new Date().toLocaleTimeString()}] INFO: OR-Tools CP-SAT solver ready.`,
    `[${new Date().toLocaleTimeString()}] INFO: Baseline loaded: 76 flights, 22 gates.`,
    `[${new Date().toLocaleTimeString()}] INFO: Waiting for scenario selection...`,
  ]);

  const simulationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ============ ESCENARIOS ============
  const scenarios = [
    {
      id: 0,
      icon: Building2,
      title: isEs ? 'Cierre de Terminal A' : 'Terminal A Closure',
      severity: 'CRITICAL',
      severityColor: 'red',
      description: isEs
        ? 'La Terminal A (American Airlines) cierra inesperadamente por una fuga de combustible. 40+ vuelos deben ser reasignados a otras terminales en tiempo récord.'
        : 'Terminal A (American Airlines) closes unexpectedly due to a fuel leak. 40+ flights must be reassigned to other terminals in record time.',
      metrics: {
        reassigned: 72,
        computeTime: 10.06,
        preferenceImpact: -84.2,
        rejected: 0,
        penaltyChange: 39.8
      },
      affectedFlights: [
        { flight: 'AA-1234', from: 'A4', to: 'B7', airline: 'American', passengers: 180 },
        { flight: 'AA-2456', from: 'A2', to: 'C3', airline: 'American', passengers: 156 },
        { flight: 'AA-3789', from: 'A8', to: 'B2', airline: 'American', passengers: 142 },
        { flight: 'AA-4512', from: 'A1', to: 'REMOTE_1', airline: 'American', passengers: 220 },
        { flight: 'AA-5678', from: 'A6', to: 'B5', airline: 'American', passengers: 165 }
      ]
    },
    {
      id: 1,
      icon: CloudRain,
      title: isEs ? 'Tormenta Severa' : 'Severe Storm',
      severity: 'HIGH',
      severityColor: 'amber',
      description: isEs
        ? 'Una tormenta severa reduce la capacidad de pistas en un 60%. Los tiempos de rodaje se duplican y múltiples vuelos requieren reasignación a puertas con mangas cubiertas.'
        : 'A severe storm reduces runway capacity by 60%. Taxi times double and multiple flights require reassignment to gates with covered jet bridges.',
      metrics: {
        reassigned: 38,
        computeTime: 8.42,
        preferenceImpact: -42.5,
        rejected: 0,
        penaltyChange: 28.4
      },
      affectedFlights: [
        { flight: 'DL-1567', from: 'B4', to: 'A3', airline: 'Delta', passengers: 178 },
        { flight: 'UA-2890', from: 'C2', to: 'B6', airline: 'United', passengers: 195 },
        { flight: 'WN-3421', from: 'A7', to: 'C5', airline: 'Southwest', passengers: 143 },
        { flight: 'B6-4567', from: 'B8', to: 'A9', airline: 'JetBlue', passengers: 162 },
        { flight: 'NK-5789', from: 'C4', to: 'REMOTE_2', airline: 'Spirit', passengers: 189 }
      ]
    },
    {
      id: 2,
      icon: Gauge,
      title: isEs ? 'Pico de Demanda' : 'Demand Spike',
      severity: 'MEDIUM',
      severityColor: 'blue',
      description: isEs
        ? 'Black Friday: el volumen de vuelos aumenta un 300% en 4 horas. El sistema debe reoptimizar toda la operación manteniendo preferencias de aerolínea y minimizando conflictos.'
        : 'Black Friday: flight volume increases 300% in 4 hours. The system must reoptimize the entire operation while maintaining airline preferences and minimizing conflicts.',
      metrics: {
        reassigned: 54,
        computeTime: 12.87,
        preferenceImpact: -18.3,
        rejected: 2,
        penaltyChange: 15.2
      },
      affectedFlights: [
        { flight: 'AA-7890', from: 'B3', to: 'A5', airline: 'American', passengers: 210 },
        { flight: 'DL-2345', from: 'C6', to: 'B9', airline: 'Delta', passengers: 175 },
        { flight: 'UA-6789', from: 'A2', to: 'C8', airline: 'United', passengers: 198 },
        { flight: 'WN-1234', from: 'B7', to: 'A4', airline: 'Southwest', passengers: 143 },
        { flight: 'AA-9012', from: 'C1', to: 'REMOTE_3', airline: 'American', passengers: 225 }
      ]
    },
    {
      id: 3,
      icon: Lock,
      title: isEs ? 'Falla de Seguridad' : 'Security Incident',
      severity: 'CRITICAL',
      severityColor: 'red',
      description: isEs
        ? 'Alerta de seguridad en la Terminal B. Todas las puertas deben ser evacuadas y reasignadas a terminales seguras. Los pasajeros requieren re-screening.'
        : 'Security alert at Terminal B. All gates must be evacuated and reassigned to secure terminals. Passengers require re-screening.',
      metrics: {
        reassigned: 64,
        computeTime: 6.23,
        preferenceImpact: -92.1,
        rejected: 0,
        penaltyChange: 45.6
      },
      affectedFlights: [
        { flight: 'DL-3456', from: 'B1', to: 'A8', airline: 'Delta', passengers: 189 },
        { flight: 'UA-7890', from: 'B5', to: 'C2', airline: 'United', passengers: 201 },
        { flight: 'AA-2345', from: 'B9', to: 'A6', airline: 'American', passengers: 176 },
        { flight: 'B6-6789', from: 'B3', to: 'C7', airline: 'JetBlue', passengers: 158 },
        { flight: 'NK-9012', from: 'B7', to: 'REMOTE_1', airline: 'Spirit', passengers: 192 }
      ]
    }
  ];

  const currentScenario = scenarios[activeScenario];

  // Colores por severidad (adaptados a AeroMind)
  const severityColors: Record<string, { bg: string; border: string; text: string; gradient: string; badge: string; hex: string }> = {
    red: {
      bg: 'bg-[#E74C3C]/10', border: 'border-[#E74C3C]/20', text: 'text-[#E74C3C]',
      gradient: 'from-[#E74C3C]/20 to-[#E74C3C]/0', badge: 'bg-[#E74C3C]/10 text-[#E74C3C] border-[#E74C3C]/30',
      hex: '#E74C3C'
    },
    amber: {
      bg: 'bg-[#F39C12]/10', border: 'border-[#F39C12]/20', text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/20 to-[#F39C12]/0', badge: 'bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]/30',
      hex: '#F39C12'
    },
    green: {
      bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0', badge: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/30',
      hex: '#27AE60'
    },
    blue: {
      bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0', badge: 'bg-[#4A90E2]/10 text-[#4A90E2] border-[#4A90E2]/30',
      hex: '#4A90E2'
    }
  };

  // ============ SIMULACIÓN ============
  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationComplete(false);
    setLogs([
      `[${new Date().toLocaleTimeString()}] 🚨 SCENARIO: ${currentScenario.title}`,
      `[${new Date().toLocaleTimeString()}] ⚙️ Loading baseline configuration...`,
    ]);

    // Secuencia de logs simulados
    const logSequence = [
      { delay: 800, msg: `[${new Date().toLocaleTimeString()}] 🔍 Analyzing constraints: ${currentScenario.metrics.reassigned} flights affected` },
      { delay: 1600, msg: `[${new Date().toLocaleTimeString()}] 🧠 OR-Tools CP-SAT solver started` },
      { delay: 2400, msg: `[${new Date().toLocaleTimeString()}] ⚡ Evaluating ${currentScenario.metrics.reassigned * 22} possible assignments...` },
      { delay: 3200, msg: `[${new Date().toLocaleTimeString()}] 🎯 Optimizing multi-objective function` },
      { delay: 4200, msg: `[${new Date().toLocaleTimeString()}] ✅ Solution found in ${currentScenario.metrics.computeTime}s` },
      { delay: 5000, msg: `[${new Date().toLocaleTimeString()}] 📊 ${currentScenario.metrics.reassigned} flights reassigned, ${currentScenario.metrics.rejected} rejected` },
      { delay: 5800, msg: `[${new Date().toLocaleTimeString()}] 🎉 Simulation complete. Deploying new configuration...` },
    ];

    logSequence.forEach(({ delay, msg }) => {
      setTimeout(() => {
        setLogs(prev => [msg, ...prev].slice(0, 10));
      }, delay);
    });

    setTimeout(() => {
      setIsSimulating(false);
      setSimulationComplete(true);
    }, 6500);
  };

  const resetSimulation = () => {
    setSimulationComplete(false);
    setLogs([
      `[${new Date().toLocaleTimeString()}] INFO: Simulation reset.`,
      `[${new Date().toLocaleTimeString()}] INFO: Ready for new scenario.`,
    ]);
  };

  // ============ CONTADORES ANIMADOS ============
  const useCountUp = (end: number, duration: number = 1500, trigger: boolean = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!trigger) {
        setCount(0);
        return;
      }

      let startTime: number | null = null;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(eased * end);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, trigger]);

    return count;
  };

  const reassignedCount = useCountUp(currentScenario.metrics.reassigned, 1500, simulationComplete);
  const computeTimeCount = useCountUp(currentScenario.metrics.computeTime, 1500, simulationComplete);
  const rejectedCount = useCountUp(currentScenario.metrics.rejected, 1500, simulationComplete);

  return (
    <div className="min-h-screen bg-[#E8EDF2] text-[#1A2A3A]">

      {/* ============ HERO ============ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#E8EDF2]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#F39C12]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#F39C12]/30 text-[#F39C12] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <FlaskConical className="w-3 h-3" />
            {isEs ? 'SIMULADOR DE CONTINGENCIAS' : 'CONTINGENCY SIMULATOR'}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05] text-[#1A2A3A]">
            {isEs ? (
              <>
                No adivines.
                <br />
                <span className="bg-gradient-to-r from-[#F39C12] via-[#E74C3C] to-[#27AE60] bg-clip-text text-transparent">
                  Simula.
                </span>
              </>
            ) : (
              <>
                Don't guess.
                <br />
                <span className="bg-gradient-to-r from-[#F39C12] via-[#E74C3C] to-[#27AE60] bg-clip-text text-transparent">
                  Simulate.
                </span>
              </>
            )}
          </h1>

          <p className="text-lg md:text-xl text-[#7B8FA3] max-w-3xl mx-auto leading-relaxed mb-10">
            {isEs
              ? 'Prueba escenarios críticos antes de aplicarlos en el aeropuerto real. Reasigna cientos de vuelos en segundos, visualiza el impacto exacto, y toma decisiones basadas en datos, no en intuición.'
              : 'Test critical scenarios before applying them at the real airport. Reassign hundreds of flights in seconds, visualize the exact impact, and make data-driven decisions, not intuition-based ones.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#scenarios"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F39C12] hover:bg-[#F39C12]/90 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:shadow-[#F39C12]/30"
            >
              <Play className="w-4 h-4" />
              {isEs ? 'Probar Simulador' : 'Try Simulator'}
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/80 hover:bg-white text-[#1A2A3A] border border-[#B8C5D6] rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
            >
              {isEs ? 'Volver al Inicio' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SELECTOR DE ESCENARIOS ============ */}
      <section id="scenarios" className="py-16 bg-[#E8EDF2] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Selecciona un Escenario' : 'Select a Scenario'}
            </h2>
            <p className="text-lg text-[#7B8FA3]">
              {isEs
                ? 'Cada escenario representa un desafío real que los aeropuertos enfrentan.'
                : 'Each scenario represents a real challenge airports face.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {scenarios.map((scenario, idx) => {
              const Icon = scenario.icon;
              const colors = severityColors[scenario.severityColor];
              const isActive = activeScenario === idx;

              return (
                <button
                  key={scenario.id}
                  onClick={() => {
                    setActiveScenario(idx);
                    resetSimulation();
                  }}
                  className={`group relative text-left bg-white border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 shadow-sm ${
                    isActive
                      ? `${colors.border} border-2 shadow-lg`
                      : 'border-[#B8C5D6] hover:border-[#B8C5D6]/60'
                  }`}
                >
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-20 rounded-2xl`}></div>
                  )}

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${colors.badge} border`}>
                        {scenario.severity}
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-[#1A2A3A] mb-2">{scenario.title}</h3>
                    <p className="text-xs text-[#7B8FA3] leading-relaxed line-clamp-2">
                      {scenario.description}
                    </p>

                    {isActive && (
                      <div className={`mt-3 pt-3 border-t ${colors.border} flex items-center gap-2`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${colors.text.replace('text-', 'bg-')} animate-pulse`}></div>
                        <span className={`text-[10px] font-mono font-bold ${colors.text} uppercase tracking-wider`}>
                          {isEs ? 'Seleccionado' : 'Selected'}
                        </span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PANEL DE SIMULACIÓN ============ */}
      <section className="py-16 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Badge de simulación */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 border border-[#F39C12]/30 rounded-full backdrop-blur-sm shadow-sm">
              <FlaskConical className="w-4 h-4 text-[#F39C12]" />
              <span className="text-xs font-mono font-bold text-[#F39C12] uppercase tracking-wider">
                {isEs ? '⚠ Simulación Interactiva · Datos generados en tiempo real' : '⚠ Interactive Simulation · Real-time generated data'}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Columna izquierda: Escenario + Botón */}
            <div className="space-y-4">
              {/* Escenario activo */}
              <div className={`bg-white border ${severityColors[currentScenario.severityColor].border} rounded-2xl p-5 shadow-sm`}>
                <div className="flex items-center gap-2 mb-3">
                  {(() => { const Icon = currentScenario.icon; return <Icon className={`w-5 h-5 ${severityColors[currentScenario.severityColor].text}`} />; })()}
                  <span className="text-xs font-mono text-[#7B8FA3] uppercase">
                    {isEs ? 'Escenario Activo' : 'Active Scenario'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1A2A3A] mb-2">{currentScenario.title}</h3>
                <p className="text-sm text-[#7B8FA3] leading-relaxed">{currentScenario.description}</p>

                <div className={`mt-4 pt-4 border-t ${severityColors[currentScenario.severityColor].border}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#7B8FA3] uppercase tracking-wider">
                      {isEs ? 'Severidad' : 'Severity'}
                    </span>
                    <span className={`text-xs font-bold ${severityColors[currentScenario.severityColor].text}`}>
                      {currentScenario.severity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Botón de simulación */}
              <button
                onClick={runSimulation}
                disabled={isSimulating}
                className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all shadow-sm ${
                  isSimulating
                    ? 'bg-[#B8C5D6] text-[#7B8FA3] cursor-not-allowed'
                    : 'bg-[#F39C12] hover:bg-[#F39C12]/90 text-white hover:shadow-lg hover:shadow-[#F39C12]/30'
                }`}
              >
                {isSimulating ? (
                  <>
                    <RotateCcw className="w-5 h-5 animate-spin" />
                    {isEs ? 'Simulando...' : 'Simulating...'}
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    {isEs ? 'Ejecutar Simulación' : 'Run Simulation'}
                  </>
                )}
              </button>

              {/* Estado */}
              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-[#4A90E2]" />
                  <span className="text-xs font-mono uppercase text-[#7B8FA3]">
                    {isEs ? 'Estado' : 'Status'}
                  </span>
                </div>
                <div className={`text-lg font-bold ${
                  isSimulating ? 'text-[#F39C12]' :
                  simulationComplete ? 'text-[#27AE60]' : 'text-[#7B8FA3]'
                }`}>
                  {isSimulating
                    ? (isEs ? '⚙️ Procesando...' : '⚙️ Processing...')
                    : simulationComplete
                    ? (isEs ? '✅ Completado' : '✅ Completed')
                    : (isEs ? '⏸ Listo para ejecutar' : '⏸ Ready to execute')
                  }
                </div>
              </div>

              {/* Timeline del evento */}
              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-[#4A90E2]" />
                  <span className="text-xs font-mono uppercase text-[#7B8FA3]">
                    {isEs ? 'Timeline del Evento' : 'Event Timeline'}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#E74C3C]/20 border border-[#E74C3C]/30 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-3.5 h-3.5 text-[#E74C3C]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#E74C3C] mb-0.5">T+00:00</div>
                      <div className="text-xs text-[#1A2A3A]">
                        {isEs ? 'Evento detectado' : 'Event detected'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#F39C12]/20 border border-[#F39C12]/30 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-3.5 h-3.5 text-[#F39C12]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#F39C12] mb-0.5">T+00:02</div>
                      <div className="text-xs text-[#1A2A3A]">
                        {isEs ? 'AeroMind inicia re-optimización' : 'AeroMind starts re-optimization'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#27AE60]/20 border border-[#27AE60]/30 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#27AE60]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#27AE60] mb-0.5">T+00:10</div>
                      <div className="text-xs text-[#1A2A3A]">
                        {isEs ? 'Nueva asignación desplegada' : 'New assignment deployed'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna central: Métricas animadas */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${simulationComplete ? 'bg-[#27AE60] animate-pulse' : 'bg-[#B8C5D6]'}`}></div>
                <span className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                  {isEs ? 'Resultados de la Simulación' : 'Simulation Results'}
                </span>
              </div>

              {/* Vuelos reasignados */}
              <div className={`bg-white border ${simulationComplete ? 'border-[#4A90E2]/30' : 'border-[#B8C5D6]'} rounded-2xl p-5 transition-all duration-500 shadow-sm`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#7B8FA3]">
                    <Plane className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">
                      {isEs ? 'Vuelos Reasignados' : 'Reassigned Flights'}
                    </span>
                  </div>
                  {simulationComplete && <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />}
                </div>
                <div className="text-4xl font-bold text-[#4A90E2] mb-1">
                  {simulationComplete ? Math.round(reassignedCount) : '—'}
                </div>
                <div className="text-xs text-[#7B8FA3]">
                  {isEs ? 'de 76 vuelos totales' : 'out of 76 total flights'}
                </div>
                {simulationComplete && (
                  <div className="mt-3 pt-3 border-t border-[#B8C5D6]/30">
                    <div className="w-full bg-[#E8EDF2] rounded-full h-2 overflow-hidden">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#7BB3F0] transition-all duration-1500"
                        style={{ width: `${(currentScenario.metrics.reassigned / 76) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tiempo de cómputo */}
              <div className={`bg-white border ${simulationComplete ? 'border-[#F39C12]/30' : 'border-[#B8C5D6]'} rounded-2xl p-5 transition-all duration-500 shadow-sm`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#7B8FA3]">
                    <Zap className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">
                      {isEs ? 'Tiempo de Cálculo' : 'Compute Time'}
                    </span>
                  </div>
                  {simulationComplete && <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />}
                </div>
                <div className="text-4xl font-bold text-[#F39C12] mb-1">
                  {simulationComplete ? computeTimeCount.toFixed(2) : '—'}
                  <span className="text-xl text-[#7B8FA3] ml-1">s</span>
                </div>
                <div className="text-xs text-[#7B8FA3]">
                  {isEs ? 'vs 30-60 min manual' : 'vs 30-60 min manual'}
                </div>
              </div>

              {/* Vuelos rechazados */}
              <div className={`bg-white border ${simulationComplete ? 'border-[#27AE60]/30' : 'border-[#B8C5D6]'} rounded-2xl p-5 transition-all duration-500 shadow-sm`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#7B8FA3]">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">
                      {isEs ? 'Vuelos Rechazados' : 'Rejected Flights'}
                    </span>
                  </div>
                  {simulationComplete && <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />}
                </div>
                <div className="text-4xl font-bold text-[#27AE60] mb-1">
                  {simulationComplete ? Math.round(rejectedCount) : '—'}
                </div>
                <div className="text-xs text-[#7B8FA3]">
                  {isEs ? 'Cero operaciones perdidas' : 'Zero lost operations'}
                </div>
              </div>

              {/* Impacto en preferencia */}
              <div className={`bg-white border ${simulationComplete ? 'border-[#E74C3C]/30' : 'border-[#B8C5D6]'} rounded-2xl p-5 transition-all duration-500 shadow-sm`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-[#7B8FA3]">
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase">
                      {isEs ? 'Impacto en Preferencia' : 'Preference Impact'}
                    </span>
                  </div>
                </div>
                <div className="text-4xl font-bold text-[#E74C3C] mb-1">
                  {simulationComplete ? `${currentScenario.metrics.preferenceImpact}%` : '—'}
                </div>
                <div className="text-xs text-[#7B8FA3]">
                  {isEs ? 'Caída esperada en eficiencia' : 'Expected efficiency drop'}
                </div>
              </div>
            </div>

            {/* Columna derecha: Consola de logs */}
            <div className="space-y-4">
              <div className="bg-[#1A2A3A] border border-[#B8C5D6] rounded-2xl p-4 font-mono text-xs h-[500px] overflow-y-auto">
                <div className="flex items-center gap-2 text-[#7B8FA3] mb-3 pb-2 border-b border-[#B8C5D6]/30">
                  <Terminal className="w-4 h-4" />
                  <span>{isEs ? 'Consola del Simulador' : 'Simulator Console'}</span>
                </div>
                <div className="space-y-1.5">
                  {logs.map((log, idx) => {
                    const isScenario = log.includes('🚨');
                    const isAnalyzing = log.includes('🔍');
                    const isSolver = log.includes('🧠');
                    const isEvaluating = log.includes('⚡');
                    const isOptimizing = log.includes('🎯');
                    const isSolution = log.includes('✅');
                    const isMetrics = log.includes('📊');
                    const isComplete = log.includes('🎉');

                    return (
                      <div key={idx} className="text-[#B8C5D6]">
                        <span className="text-[#4A90E2]">{log.split(']')[0]}]</span>
                        <span className={
                          isScenario ? 'text-[#E74C3C] font-bold' :
                          isAnalyzing ? 'text-[#4A90E2]' :
                          isSolver ? 'text-[#9B59B6]' :
                          isEvaluating ? 'text-[#F39C12]' :
                          isOptimizing ? 'text-[#7BB3F0]' :
                          isSolution ? 'text-[#27AE60] font-bold' :
                          isMetrics ? 'text-[#4A90E2]' :
                          isComplete ? 'text-[#27AE60] font-bold' :
                          'text-[#B8C5D6]'
                        }>
                          {log.split(']')[1]}
                        </span>
                      </div>
                    );
                  })}
                  {isSimulating && (
                    <div className="text-[#7B8FA3] animate-pulse">▊</div>
                  )}
                </div>
              </div>

              {/* Nota explicativa */}
              {simulationComplete && (
                <div className="bg-[#27AE60]/10 border border-[#27AE60]/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#1A2A3A] mb-1">
                        {isEs ? 'Impacto Controlado' : 'Controlled Impact'}
                      </div>
                      <p className="text-xs text-[#7B8FA3] leading-relaxed">
                        {isEs
                          ? `A pesar de la severidad del escenario, el sistema mantiene la operación con ${currentScenario.metrics.rejected} vuelos rechazados y respuesta en tiempo récord.`
                          : `Despite the scenario severity, the system maintains operations with ${currentScenario.metrics.rejected} rejected flights and record-time response.`}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TABLA DE VUELOS AFECTADOS ============ */}
      {simulationComplete && (
        <section className="py-16 bg-[#E8EDF2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
                {isEs ? 'Vuelos Reasignados' : 'Reassigned Flights'}
              </h2>
              <p className="text-lg text-[#7B8FA3]">
                {isEs
                  ? 'Detalle de los primeros 5 vuelos afectados por la contingencia.'
                  : 'Details of the first 5 flights affected by the contingency.'}
              </p>
            </div>

            <div className="bg-white border border-[#B8C5D6] rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#B8C5D6] bg-[#F5F7FA]">
                      <th className="text-left py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        {isEs ? 'Vuelo' : 'Flight'}
                      </th>
                      <th className="text-left py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        {isEs ? 'Aerolínea' : 'Airline'}
                      </th>
                      <th className="text-center py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        {isEs ? 'Puerta Original' : 'Original Gate'}
                      </th>
                      <th className="text-center py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        <ArrowRight className="w-3 h-3 inline mx-1" />
                      </th>
                      <th className="text-center py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        {isEs ? 'Nueva Puerta' : 'New Gate'}
                      </th>
                      <th className="text-right py-4 px-6 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                        {isEs ? 'Pasajeros' : 'Passengers'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentScenario.affectedFlights.map((flight, idx) => (
                      <tr key={idx} className="border-b border-[#B8C5D6]/50 hover:bg-[#F5F7FA] transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <Plane className="w-4 h-4 text-[#4A90E2]" />
                            <span className="font-mono font-bold text-[#1A2A3A]">{flight.flight}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-sm text-[#1A2A3A]">{flight.airline}</span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="px-3 py-1 bg-[#E74C3C]/10 border border-[#E74C3C]/20 rounded-lg text-sm font-mono font-bold text-[#E74C3C]">
                            {flight.from}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <ArrowRight className="w-4 h-4 text-[#B8C5D6] mx-auto" />
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="px-3 py-1 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-lg text-sm font-mono font-bold text-[#27AE60]">
                            {flight.to}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <span className="text-sm text-[#1A2A3A] font-mono">{flight.passengers}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-[#7B8FA3] italic">
                {isEs
                  ? `* Mostrando 5 de ${currentScenario.metrics.reassigned} vuelos reasignados. Datos completos disponibles en exportación CSV.`
                  : `* Showing 5 of ${currentScenario.metrics.reassigned} reassigned flights. Full data available in CSV export.`}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ============ BENEFICIOS DEL SIMULADOR ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#27AE60]/30 text-[#27AE60] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3 h-3" />
              {isEs ? 'BENEFICIOS CLAVE' : 'KEY BENEFITS'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? '¿Por Qué un Simulador What-If?' : 'Why a What-If Simulator?'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Porque en aviación, cada minuto de retraso cuesta miles de dólares y cada decisión equivocada tiene consecuencias en cascada.'
                : 'Because in aviation, every minute of delay costs thousands of dollars and every wrong decision has cascading consequences.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: isEs ? 'Respuesta en Segundos' : 'Response in Seconds',
                desc: isEs
                  ? 'Re-optimización completa en menos de 10 segundos, no en horas de trabajo manual. Tu aeropuerto nunca se detiene.'
                  : 'Complete re-optimization in under 10 seconds, not hours of manual work. Your airport never stops.',
                color: 'amber'
              },
              {
                icon: Shield,
                title: isEs ? 'Cero Vuelos Rechazados' : 'Zero Rejected Flights',
                desc: isEs
                  ? 'Puertas de contingencia (Remote Stands) absorben el exceso de demanda. Ningún pasajero se queda en tierra.'
                  : 'Contingency gates (Remote Stands) absorb excess demand. No passenger is left behind.',
                color: 'green'
              },
              {
                icon: TrendingUp,
                title: isEs ? 'Impacto Cuantificado' : 'Quantified Impact',
                desc: isEs
                  ? 'Métricas exactas de pérdida de eficiencia, penalización y vuelos afectados para toma de decisiones informada.'
                  : 'Exact metrics of efficiency loss, penalty, and affected flights for informed decision-making.',
                color: 'blue'
              }
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              const colors = severityColors[benefit.color];

              return (
                <div key={idx} className={`group relative bg-[#F5F7FA] border ${colors.border} rounded-2xl p-6 hover:border-opacity-60 transition-all duration-300 shadow-sm`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1A2A3A] mb-2">{benefit.title}</h3>
                      <p className="text-sm text-[#7B8FA3] leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ COMPARATIVA CON MÉTODOS TRADICIONALES ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Manual vs. AeroMind' : 'Manual vs. AeroMind'}
            </h2>
            <p className="text-lg text-[#7B8FA3]">
              {isEs
                ? 'Compara la respuesta tradicional a contingencias con el simulador AeroMind.'
                : 'Compare traditional contingency response with the AeroMind simulator.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Manual */}
            <div className="bg-[#E74C3C]/5 border border-[#E74C3C]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <XCircle className="w-5 h-5 text-[#E74C3C]" />
                <h3 className="text-lg font-bold text-[#E74C3C]">
                  {isEs ? 'Método Manual' : 'Manual Method'}
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  { label: isEs ? 'Tiempo de respuesta' : 'Response time', value: '30-60 min' },
                  { label: isEs ? 'Vuelos reasignados' : 'Reassigned flights', value: isEs ? 'Parcial' : 'Partial' },
                  { label: isEs ? 'Riesgo de error humano' : 'Human error risk', value: isEs ? 'Alto' : 'High' },
                  { label: isEs ? 'Análisis de impacto' : 'Impact analysis', value: isEs ? 'Ninguno' : 'None' },
                  { label: isEs ? 'Estrés del operador' : 'Operator stress', value: isEs ? 'Extremo' : 'Extreme' },
                  { label: isEs ? 'Costo operacional' : 'Operational cost', value: isEs ? '$50K+/evento' : '$50K+/event' }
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
                  AeroMind What-If
                </h3>
              </div>
              <ul className="space-y-4">
                {[
                  { label: isEs ? 'Tiempo de respuesta' : 'Response time', value: '<10s' },
                  { label: isEs ? 'Vuelos reasignados' : 'Reassigned flights', value: '100%' },
                  { label: isEs ? 'Riesgo de error humano' : 'Human error risk', value: isEs ? 'Mínimo' : 'Minimal' },
                  { label: isEs ? 'Análisis de impacto' : 'Impact analysis', value: isEs ? 'En tiempo real' : 'Real-time' },
                  { label: isEs ? 'Estrés del operador' : 'Operator stress', value: isEs ? 'Controlado' : 'Controlled' },
                  { label: isEs ? 'Costo operacional' : 'Operational cost', value: '<$500/evento' }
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

      {/* ============ CTA FINAL ============ */}
      <section className="py-24 bg-[#E8EDF2] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#F39C12]/10 via-[#E8EDF2] to-[#E8EDF2]"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="bg-white border border-[#F39C12]/20 rounded-3xl p-10 md:p-14 hover:border-[#F39C12]/40 transition-all duration-500 shadow-lg">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F39C12]/10 border border-[#F39C12]/20 rounded-2xl mb-6">
              <FlaskConical className="w-8 h-8 text-[#F39C12]" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2A3A] mb-4">
              {isEs ? '¿Listo para probar tus propios escenarios?' : 'Ready to test your own scenarios?'}
            </h2>
            <p className="text-lg text-[#7B8FA3] mb-8 max-w-2xl mx-auto">
              {isEs
                ? 'AeroMind te permite simular cualquier contingencia antes de que ocurra. Open source, listo para producción, con soporte para múltiples aeropuertos.'
                : 'AeroMind lets you simulate any contingency before it happens. Open source, production-ready, with support for multiple airports.'}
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

export default WhatIf;