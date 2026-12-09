import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/languageContext';
import {
  Layers,
  Cloud,
  Server,
  Monitor,
  Brain,
  Database,
  Cpu,
  Activity,
  Shield,
  Zap,
  ArrowRight,
  GitBranch,
  Code2,
  CheckCircle2,
  AlertTriangle,
  Terminal,
  Network,
  Workflow,
  Boxes,
  Lock,
  Eye,
  Sparkles,
  Satellite,
  Plane,
  Building2,
  Globe,
  ChevronRight,
  ChevronDown,
  FileCode,
  Package,
  Workflow as FlowPattern,
  XCircle
} from 'lucide-react';

const Architecture = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';
  const [expandedFlow, setExpandedFlow] = useState<number | null>(0);
  const [expandedDecision, setExpandedDecision] = useState<number | null>(0);

  // ============ ARQUITECTURA DE 3 CAPAS ============
  const architectureLayers = [
    {
      id: 1,
      icon: Cloud,
      title: isEs ? 'Capa 1: Nube / Backend' : 'Layer 1: Cloud / Backend',
      subtitle: isEs ? 'IA + Optimización' : 'AI + Optimization',
      color: 'blue',
      components: [
        { name: 'OR-Tools CP-SAT', desc: isEs ? 'Optimización combinatoria' : 'Combinatorial optimization' },
        { name: 'ML Predictivo', desc: isEs ? 'Random Forest' : 'Random Forest' },
        { name: 'OpenSky API', desc: isEs ? 'ADS-B en tiempo real' : 'Live ADS-B' },
        { name: 'A-CDM Service', desc: isEs ? 'AIBT/MTTT/TOBT' : 'AIBT/MTTT/TOBT' }
      ]
    },
    {
      id: 2,
      icon: Server,
      title: isEs ? 'Capa 2: Borde / Middleware' : 'Layer 2: Edge / Middleware',
      subtitle: isEs ? 'Biometría + DCS' : 'Biometrics + DCS',
      color: 'purple',
      components: [
        { name: 'InsightFace', desc: isEs ? 'Reconocimiento facial' : 'Face recognition' },
        { name: 'Motor Biométrico', desc: isEs ? 'Verificación 1:1' : '1:1 verification' },
        { name: 'AODB Adapter', desc: isEs ? 'Mock/Real dual' : 'Mock/Real dual' },
        { name: 'CUPPS/CUSS', desc: isEs ? 'Integración DCS' : 'DCS integration' }
      ]
    },
    {
      id: 3,
      icon: Monitor,
      title: isEs ? 'Capa 3: Dashboard / UI' : 'Layer 3: Dashboard / UI',
      subtitle: isEs ? 'Visualización + Control' : 'Visualization + Control',
      color: 'green',
      components: [
        { name: 'Streamlit', desc: isEs ? 'Multi-page app' : 'Multi-page app' },
        { name: 'Plotly Maps', desc: isEs ? 'Control Tower view' : 'Control Tower view' },
        { name: 'What-If Engine', desc: isEs ? 'Simulador de contingencias' : 'Contingency simulator' },
        { name: 'KPIs Dashboard', desc: isEs ? 'Métricas en vivo' : 'Live metrics' }
      ]
    }
  ];

  // ============ MÓDULOS DEL SISTEMA ============
  const modules = [
    {
      icon: Brain,
      title: isEs ? 'Optimizer' : 'Optimizer',
      path: 'src/optimizer/',
      desc: isEs ? 'Motor central de OR-Tools CP-SAT' : 'Core OR-Tools CP-SAT engine',
      files: ['gate_assigner.py', 'constraints.py', 'objective.py', 'solver.py'],
      color: 'blue'
    },
    {
      icon: Activity,
      title: isEs ? 'Integration' : 'Integration',
      path: 'src/integration/',
      desc: isEs ? 'APIs externas y adaptadores' : 'External APIs and adapters',
      files: ['aodb_adapter.py', 'taxi_model.py', 'delay_predictor.py'],
      color: 'purple'
    },
    {
      icon: Zap,
      title: isEs ? 'Simulation' : 'Simulation',
      path: 'src/simulation/',
      desc: isEs ? 'Motor What-If y A-CDM' : 'What-If engine and A-CDM',
      files: ['what_if_engine.py', 'metrics.py', 'acdm_service.py'],
      color: 'amber'
    },
    {
      icon: Eye,
      title: isEs ? 'Biometrics' : 'Biometrics',
      path: 'src/biometrics/',
      desc: isEs ? 'InsightFace + ArcFace 512D' : 'InsightFace + ArcFace 512D',
      files: ['face_detector.py', 'face_encoder.py', 'face_matcher.py'],
      color: 'green'
    },
    {
      icon: Database,
      title: isEs ? 'Data Loader' : 'Data Loader',
      path: 'src/data_loader/',
      desc: isEs ? 'Ingesta de vuelos y puertas' : 'Flight and gate ingestion',
      files: ['flight_loader.py', 'gate_loader.py', 'preprocessor.py'],
      color: 'lightblue'
    },
    {
      icon: Monitor,
      title: isEs ? 'Dashboard' : 'Dashboard',
      path: 'dashboard/',
      desc: isEs ? 'UI Streamlit multi-página' : 'Multi-page Streamlit UI',
      files: ['app.py', 'pages/1_Map.py', 'pages/2_Analytics.py'],
      color: 'rose'
    }
  ];

  // ============ FLUJOS DE DATOS ============
  const dataFlows = [
    {
      title: isEs ? 'Flujo 1: Operación Batch' : 'Flow 1: Batch Operation',
      icon: Package,
      color: 'blue',
      steps: [
        { name: 'FlightLoader', desc: isEs ? 'Carga CSV histórico (76 vuelos DFW)' : 'Loads historical CSV (76 DFW flights)' },
        { name: 'Preprocessor', desc: isEs ? 'Filtra y muestrea datos' : 'Filters and samples data' },
        { name: 'ML Service', desc: isEs ? 'Predice retrasos y taxi times' : 'Predicts delays and taxi times' },
        { name: 'Gate Assigner', desc: isEs ? 'Optimiza con OR-Tools' : 'Optimizes with OR-Tools' },
        { name: 'A-CDM Service', desc: isEs ? 'Calcula AIBT/MTTT/TOBT' : 'Calculates AIBT/MTTT/TOBT' },
        { name: 'Validator', desc: isEs ? 'Valida solución' : 'Validates solution' },
        { name: 'JSON Output', desc: isEs ? 'Guarda resultado para dashboard' : 'Saves result for dashboard' }
      ]
    },
    {
      title: isEs ? 'Flujo 2: Operación en Vivo' : 'Flow 2: Live Operation',
      icon: Satellite,
      color: 'lightblue',
      steps: [
        { name: 'OpenSky API', desc: isEs ? 'Recibe 97 estados ADS-B' : 'Receives 97 ADS-B states' },
        { name: 'Data Enricher', desc: isEs ? 'Filtra a 62 vuelos comerciales' : 'Filters to 62 commercial flights' },
        { name: 'Rolling Window', desc: isEs ? 'Selecciona 15 vuelos por ETA' : 'Selects 15 flights by ETA' },
        { name: 'ML Enrichment', desc: isEs ? 'Agrega predicciones' : 'Adds predictions' },
        { name: 'OR-Tools', desc: isEs ? 'Optimiza en <10s' : 'Optimizes in <10s' },
        { name: 'JSON Output', desc: isEs ? 'live_assignment_result.json' : 'live_assignment_result.json' }
      ]
    },
    {
      title: isEs ? 'Flujo 3: Simulación What-If' : 'Flow 3: What-If Simulation',
      icon: Zap,
      color: 'amber',
      steps: [
        { name: 'Scenario Selection', desc: isEs ? 'Usuario elige escenario' : 'User selects scenario' },
        { name: 'Gate Simulation', desc: isEs ? 'Crea puertas simuladas' : 'Creates simulated gates' },
        { name: 'Re-optimization', desc: isEs ? 'Ejecuta assign_gates' : 'Runs assign_gates' },
        { name: 'Comparison', desc: isEs ? 'Compara con baseline' : 'Compares with baseline' },
        { name: 'Impact Metrics', desc: isEs ? 'Calcula preference/penalty' : 'Calculates preference/penalty' },
        { name: 'Dashboard Display', desc: isEs ? 'Muestra resultados' : 'Displays results' }
      ]
    },
    {
      title: isEs ? 'Flujo 4: Embarque Biométrico' : 'Flow 4: Biometric Boarding',
      icon: Eye,
      color: 'green',
      steps: [
        { name: 'Camera Capture', desc: isEs ? 'Captura rostro del pasajero' : 'Captures passenger face' },
        { name: 'RetinaFace', desc: isEs ? 'Detecta rostro en imagen' : 'Detects face in image' },
        { name: 'ArcFace 512D', desc: isEs ? 'Genera embedding' : 'Generates embedding' },
        { name: 'Flight Gallery', desc: isEs ? 'Compara con galería del vuelo' : 'Compares with flight gallery' },
        { name: 'Cosine Similarity', desc: isEs ? 'Si > 0.40 → VERIFICADO' : 'If > 0.40 → VERIFIED' },
        { name: 'Gate Access', desc: isEs ? 'Permite embarque' : 'Allows boarding' }
      ]
    }
  ];

  // ============ DECISIONES ARQUITECTÓNICAS ============
  const decisions = [
    {
      title: isEs ? 'OR-Tools vs Solver Propio' : 'OR-Tools vs Custom Solver',
      icon: Brain,
      color: 'blue',
      decision: 'OR-Tools CP-SAT',
      reasoning: isEs
        ? 'Solver probado en producción (Google, Uber, Amazon). Optimizado para problemas NP-hard. Soporte multi-objetivo nativo.'
        : 'Production-proven solver (Google, Uber, Amazon). Optimized for NP-hard problems. Native multi-objective support.',
      rejected: ['PuLP (más lento)', 'Gurobi ($12K/año)', 'Solver propio (meses de desarrollo)'],
      impact: isEs ? '76 vuelos en 9.83s vs 30-60 min manual' : '76 flights in 9.83s vs 30-60 min manual'
    },
    {
      title: isEs ? 'Random Forest vs Deep Learning' : 'Random Forest vs Deep Learning',
      icon: Activity,
      color: 'purple',
      decision: 'Random Forest',
      reasoning: isEs
        ? 'Interpretable (feature importance). Entrenamiento rápido (<1 min). Funciona bien con datos tabulares. No requiere GPU.'
        : 'Interpretable (feature importance). Fast training (<1 min). Works well with tabular data. No GPU required.',
      rejected: ['XGBoost (similar, más complejo)', 'LSTM (overkill para tabular)', 'Redes neuronales (requiere más datos)'],
      impact: isEs ? '78% accuracy en predicción de retrasos' : '78% accuracy in delay prediction'
    },
    {
      title: isEs ? 'Streamlit vs React/Vue' : 'Streamlit vs React/Vue',
      icon: Monitor,
      color: 'green',
      decision: 'Streamlit',
      reasoning: isEs
        ? 'Desarrollo 10x más rápido (Python puro). Integración nativa con pandas/plotly. Multi-page nativo. Session state robusto.'
        : '10x faster development (pure Python). Native pandas/plotly integration. Native multi-page. Robust session state.',
      rejected: ['React + D3.js (semanas de desarrollo)', 'Dash (menos flexible)', 'Shiny (no Python)'],
      impact: isEs ? 'Dashboard completo en 2 semanas vs 2 meses' : 'Complete dashboard in 2 weeks vs 2 months'
    },
    {
      title: isEs ? 'InsightFace vs AWS Rekognition' : 'InsightFace vs AWS Rekognition',
      icon: Eye,
      color: 'lightblue',
      decision: 'InsightFace (Open Source)',
      reasoning: isEs
        ? 'Sin costos por API call. Control total de datos (privacidad GDPR). Personalizable. FAR 0% en pruebas.'
        : 'No API call costs. Full data control (GDPR privacy). Customizable. 0% FAR in tests.',
      rejected: ['AWS Rekognition ($1/1000 imágenes)', 'Azure Face API (costo similar)', 'FaceNet (menor precisión)'],
      impact: isEs ? '$0 vs $500/mes en costos de API' : '$0 vs $500/month in API costs'
    },
    {
      title: isEs ? 'Imports Absolutos vs Relativos' : 'Absolute vs Relative Imports',
      icon: FileCode,
      color: 'amber',
      decision: 'Imports Absolutos',
      reasoning: isEs
        ? 'Funciona desde cualquier directorio. Más legible. Fácil refactorización. Estándar en proyectos grandes.'
        : 'Works from any directory. More readable. Easy refactoring. Standard in large projects.',
      rejected: ['Imports relativos (frágiles)', 'sys.path hacks (anti-pattern)'],
      impact: isEs ? '0 errores de importación en producción' : '0 import errors in production'
    }
  ];

  // ============ PATRONES DE DISEÑO ============
  const patterns = [
    { name: 'Adapter', icon: Network, desc: isEs ? 'AODBAdapter unifica múltiples fuentes' : 'AODBAdapter unifies multiple sources' },
    { name: 'Strategy', icon: GitBranch, desc: isEs ? 'Diferentes estrategias de optimización' : 'Different optimization strategies' },
    { name: 'Factory', icon: Boxes, desc: isEs ? 'Creación de vuelos según fuente' : 'Flight creation by source' },
    { name: 'Observer', icon: Activity, desc: isEs ? 'Dashboard observa session_state' : 'Dashboard observes session_state' },
    { name: 'Singleton', icon: Lock, desc: isEs ? 'Modelos ML cargados una vez' : 'ML models loaded once' },
    { name: 'Command', icon: Workflow, desc: isEs ? 'What-If ejecuta comandos' : 'What-If executes commands' }
  ];

  // ============ ESTÁNDARES ============
  const standards = [
    { name: 'IATA BCBP', desc: isEs ? 'Bar-coded boarding pass' : 'Bar-coded boarding pass', color: 'blue' },
    { name: 'IATA AIDX', desc: isEs ? 'Airport information exchange' : 'Airport information exchange', color: 'purple' },
    { name: 'EUROCONTROL A-CDM', desc: isEs ? 'Collaborative decision making' : 'Collaborative decision making', color: 'green' },
    { name: 'ISO/IEC 19794-5', desc: isEs ? 'Biometric facial data' : 'Biometric facial data', color: 'lightblue' },
    { name: 'FAA SWIM', desc: isEs ? 'System wide info management' : 'System wide info management', color: 'amber' },
    { name: 'CUPPS/CUSS', desc: isEs ? 'Common use passenger processing' : 'Common use passenger processing', color: 'rose' }
  ];

  const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string; hex: string }> = {
    blue: { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0', hex: '#4A90E2' },
    purple: { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', gradient: 'from-[#9B59B6]/20 to-[#9B59B6]/0', hex: '#9B59B6' },
    green: { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', gradient: 'from-[#27AE60]/20 to-[#27AE60]/0', hex: '#27AE60' },
    lightblue: { bg: 'bg-[#7BB3F0]/10', border: 'border-[#7BB3F0]/20', text: 'text-[#7BB3F0]', gradient: 'from-[#7BB3F0]/20 to-[#7BB3F0]/0', hex: '#7BB3F0' },
    amber: { bg: 'bg-[#F39C12]/10', border: 'border-[#F39C12]/20', text: 'text-[#F39C12]', gradient: 'from-[#F39C12]/20 to-[#F39C12]/0', hex: '#F39C12' },
    rose: { bg: 'bg-[#E74C3C]/10', border: 'border-[#E74C3C]/20', text: 'text-[#E74C3C]', gradient: 'from-[#E74C3C]/20 to-[#E74C3C]/0', hex: '#E74C3C' }
  };

  return (
    <div className="min-h-screen bg-[#E8EDF2] text-[#1A2A3A]">

      {/* ============ HERO ============ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#E8EDF2]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#4A90E2]/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Layers className="w-3 h-3" />
            {isEs ? 'ARQUITECTURA DEL SISTEMA' : 'SYSTEM ARCHITECTURE'}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05] text-[#1A2A3A]">
            {isEs ? (
              <>
                Diseñada para la
                <br />
                <span className="bg-gradient-to-r from-[#4A90E2] via-[#9B59B6] to-[#27AE60] bg-clip-text text-transparent">
                  Aviación de Producción
                </span>
              </>
            ) : (
              <>
                Designed for
                <br />
                <span className="bg-gradient-to-r from-[#4A90E2] via-[#9B59B6] to-[#27AE60] bg-clip-text text-transparent">
                  Production Aviation
                </span>
              </>
            )}
          </h1>

          <p className="text-lg md:text-xl text-[#7B8FA3] max-w-3xl mx-auto leading-relaxed mb-10">
            {isEs
              ? 'AeroMind no es un script monolítico. Es una arquitectura de 3 capas que separa la optimización pesada, la biometría de borde y la visualización en tiempo real, unificadas por estándares abiertos de la industria.'
              : 'AeroMind is not a monolithic script. It is a 3-layer architecture that separates heavy optimization, edge biometrics, and real-time visualization, unified by open industry standards.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#layers"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4A90E2] hover:bg-[#4A90E2]/90 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:shadow-[#4A90E2]/30"
            >
              {isEs ? 'Explorar la Arquitectura' : 'Explore the Architecture'}
              <ArrowRight className="w-4 h-4" />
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

      {/* ============ ARQUITECTURA DE 3 CAPAS ============ */}
      <section id="layers" className="py-24 bg-[#E8EDF2] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#9B59B6]/30 text-[#9B59B6] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <Layers className="w-3 h-3" />
              {isEs ? 'ARQUITECTURA DE 3 CAPAS' : '3-LAYER ARCHITECTURE'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Separación de Responsabilidades' : 'Separation of Concerns'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Cada capa tiene una responsabilidad única, comunicándose mediante interfaces claras para garantizar escalabilidad y mantenibilidad.'
                : 'Each layer has a unique responsibility, communicating through clear interfaces to guarantee scalability and maintainability.'}
            </p>
          </div>

          <div className="space-y-6">
            {architectureLayers.map((layer, idx) => {
              const Icon = layer.icon;
              const colors = colorMap[layer.color];

              return (
                <div key={layer.id} className="relative">
                  <div className={`group relative bg-white border ${colors.border} rounded-3xl p-6 md:p-8 overflow-hidden hover:border-opacity-60 transition-all duration-500 shadow-sm`}>
                    {/* Gradiente de fondo */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        {/* Header de la capa */}
                        <div className="flex items-center gap-4 md:w-1/3">
                          <div className={`w-16 h-16 ${colors.bg} ${colors.border} border rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                            <Icon className={`w-8 h-8 ${colors.text}`} />
                          </div>
                          <div>
                            <div className={`text-xs font-mono ${colors.text} uppercase tracking-wider mb-1`}>
                              {isEs ? 'CAPA' : 'LAYER'} {layer.id}
                            </div>
                            <h3 className="text-xl font-bold text-[#1A2A3A]">{layer.title}</h3>
                            <p className={`text-sm ${colors.text}`}>{layer.subtitle}</p>
                          </div>
                        </div>

                        {/* Componentes */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:w-2/3">
                          {layer.components.map((comp, cIdx) => (
                            <div key={cIdx} className={`bg-[#F5F7FA] border ${colors.border} rounded-xl p-3 hover:border-opacity-60 transition-all`}>
                              <div className={`text-xs font-bold ${colors.text} mb-1 truncate`}>
                                {comp.name}
                              </div>
                              <div className="text-[10px] text-[#7B8FA3] truncate">
                                {comp.desc}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Flecha entre capas */}
                  {idx < architectureLayers.length - 1 && (
                    <div className="flex justify-center my-2">
                      <div className="w-10 h-10 bg-white border border-[#B8C5D6] rounded-full flex items-center justify-center shadow-sm">
                        <ChevronDown className="w-5 h-5 text-[#B8C5D6]" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DIAGRAMA DE SISTEMA COMPLETO ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Diagrama de Sistema' : 'System Diagram'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Todos los componentes conectados, desde las fuentes de datos hasta el dashboard final.'
                : 'All components connected, from data sources to the final dashboard.'}
            </p>
          </div>

          {/* Diagrama visual simplificado */}
          <div className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-3xl p-6 md:p-10 overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Fuentes de datos */}
              <div className="mb-8">
                <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-3">
                  {isEs ? 'Fuentes de Datos' : 'Data Sources'}
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: 'OpenSky', icon: Satellite, color: 'lightblue' },
                    { name: 'AviationStack', icon: Globe, color: 'purple' },
                    { name: 'Kaggle DFW', icon: Database, color: 'blue' },
                    { name: 'Config JSON', icon: FileCode, color: 'amber' }
                  ].map((source, idx) => {
                    const Icon = source.icon;
                    const colors = colorMap[source.color];
                    return (
                      <div key={idx} className={`${colors.bg} ${colors.border} border rounded-xl p-3 flex items-center gap-2`}>
                        <Icon className={`w-4 h-4 ${colors.text}`} />
                        <span className={`text-xs font-bold ${colors.text}`}>{source.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Flecha */}
              <div className="flex justify-center my-4">
                <ChevronDown className="w-6 h-6 text-[#B8C5D6]" />
              </div>

              {/* Capa de ingesta */}
              <div className="mb-8">
                <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-3">
                  {isEs ? 'Capa de Ingesta' : 'Ingestion Layer'}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'AODB Adapter', desc: 'Mock/Real' },
                    { name: 'Data Enricher', desc: 'ML + Filter' },
                    { name: 'Flight Loader', desc: 'CSV/JSON' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#7BB3F0]/10 border border-[#7BB3F0]/20 rounded-xl p-3">
                      <div className="text-xs font-bold text-[#7BB3F0] mb-1">{item.name}</div>
                      <div className="text-[10px] text-[#7B8FA3]">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flecha */}
              <div className="flex justify-center my-4">
                <ChevronDown className="w-6 h-6 text-[#B8C5D6]" />
              </div>

              {/* Capa de inteligencia */}
              <div className="mb-8">
                <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-3">
                  {isEs ? 'Capa de Inteligencia' : 'Intelligence Layer'}
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: 'OR-Tools', desc: 'Optimizer' },
                    { name: 'ML Service', desc: 'Retrasos + Taxi' },
                    { name: 'What-If', desc: 'Simulación' },
                    { name: 'A-CDM', desc: 'TOBT' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#9B59B6]/10 border border-[#9B59B6]/20 rounded-xl p-3">
                      <div className="text-xs font-bold text-[#9B59B6] mb-1">{item.name}</div>
                      <div className="text-[10px] text-[#7B8FA3]">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flecha */}
              <div className="flex justify-center my-4">
                <ChevronDown className="w-6 h-6 text-[#B8C5D6]" />
              </div>

              {/* Capa de biometría */}
              <div className="mb-8">
                <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-3">
                  {isEs ? 'Capa de Biometría' : 'Biometric Layer'}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'Face Detector', desc: 'RetinaFace' },
                    { name: 'Face Encoder', desc: 'ArcFace 512D' },
                    { name: 'Face Matcher', desc: '1:1 Verification' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-xl p-3">
                      <div className="text-xs font-bold text-[#27AE60] mb-1">{item.name}</div>
                      <div className="text-[10px] text-[#7B8FA3]">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flecha */}
              <div className="flex justify-center my-4">
                <ChevronDown className="w-6 h-6 text-[#B8C5D6]" />
              </div>

              {/* Capa de presentación */}
              <div>
                <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-3">
                  {isEs ? 'Capa de Presentación' : 'Presentation Layer'}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'Streamlit App', desc: 'Multi-Page' },
                    { name: 'Plotly Maps', desc: 'Control Tower' },
                    { name: 'KPIs Dashboard', desc: 'Métricas' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#F39C12]/10 border border-[#F39C12]/20 rounded-xl p-3">
                      <div className="text-xs font-bold text-[#F39C12] mb-1">{item.name}</div>
                      <div className="text-[10px] text-[#7B8FA3]">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MÓDULOS DEL SISTEMA ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Módulos y Responsabilidades' : 'Modules and Responsibilities'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Cada módulo tiene una única responsabilidad bien definida. Sin dependencias circulares.'
                : 'Each module has a single well-defined responsibility. No circular dependencies.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, idx) => {
              const Icon = module.icon;
              const colors = colorMap[module.color];

              return (
                <div key={idx} className={`group relative bg-white border ${colors.border} rounded-2xl p-6 overflow-hidden hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 shadow-sm`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#1A2A3A] mb-1">{module.title}</h3>
                    <div className={`text-xs font-mono ${colors.text} mb-3`}>{module.path}</div>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed mb-4">{module.desc}</p>

                    {/* Archivos */}
                    <div className="space-y-1.5">
                      {module.files.map((file, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs font-mono text-[#7B8FA3]">
                          <Code2 className="w-3 h-3" />
                          <span>{file}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ FLUJOS DE DATOS ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Flujos de Datos' : 'Data Flows'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Los 4 flujos principales del sistema, desde la ingesta hasta la presentación.'
                : 'The 4 main system flows, from ingestion to presentation.'}
            </p>
          </div>

          <div className="space-y-4">
            {dataFlows.map((flow, idx) => {
              const Icon = flow.icon;
              const colors = colorMap[flow.color];
              const isExpanded = expandedFlow === idx;

              return (
                <div key={idx} className={`bg-[#F5F7FA] border ${colors.border} rounded-2xl overflow-hidden transition-all duration-300`}>
                  {/* Header */}
                  <button
                    onClick={() => setExpandedFlow(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-[#E8EDF2] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#1A2A3A]">{flow.title}</h3>
                        <p className="text-xs text-[#7B8FA3]">{flow.steps.length} {isEs ? 'pasos' : 'steps'}</p>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className={`w-5 h-5 ${colors.text}`} />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#B8C5D6]" />
                    )}
                  </button>

                  {/* Steps */}
                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-[#B8C5D6]">
                      <div className="space-y-3 pt-4">
                        {flow.steps.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-3">
                            <div className={`w-7 h-7 ${colors.bg} ${colors.border} border rounded-full flex items-center justify-center flex-shrink-0`}>
                              <span className={`text-xs font-bold ${colors.text}`}>{sIdx + 1}</span>
                            </div>
                            <div className="flex-1 pt-1">
                              <div className={`text-sm font-bold ${colors.text} mb-0.5`}>{step.name}</div>
                              <div className="text-xs text-[#7B8FA3]">{step.desc}</div>
                            </div>
                            {sIdx < flow.steps.length - 1 && (
                              <div className="absolute left-[2.6rem] mt-7 w-0.5 h-4 bg-[#B8C5D6]"></div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DECISIONES ARQUITECTÓNICAS ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#F39C12]/30 text-[#F39C12] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3 h-3" />
              {isEs ? 'DECISIONES CLAVE' : 'KEY DECISIONS'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Decisiones Arquitectónicas' : 'Architectural Decisions'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Las 5 decisiones técnicas más importantes del proyecto, con su justificación y alternativas consideradas.'
                : 'The 5 most important technical decisions of the project, with their justification and considered alternatives.'}
            </p>
          </div>

          <div className="space-y-4">
            {decisions.map((decision, idx) => {
              const Icon = decision.icon;
              const colors = colorMap[decision.color];
              const isExpanded = expandedDecision === idx;

              return (
                <div key={idx} className={`bg-white border ${colors.border} rounded-2xl overflow-hidden transition-all duration-300 shadow-sm`}>
                  {/* Header */}
                  <button
                    onClick={() => setExpandedDecision(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-[#E8EDF2] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#1A2A3A]">{decision.title}</h3>
                        <p className={`text-xs ${colors.text} font-mono`}>{decision.decision}</p>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className={`w-5 h-5 ${colors.text}`} />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#B8C5D6]" />
                    )}
                  </button>

                  {/* Contenido expandido */}
                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-[#B8C5D6]">
                      <div className="pt-4 space-y-4">
                        {/* Justificación */}
                        <div>
                          <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-2">
                            {isEs ? 'Justificación' : 'Justification'}
                          </div>
                          <p className="text-sm text-[#1A2A3A] leading-relaxed">{decision.reasoning}</p>
                        </div>

                        {/* Alternativas rechazadas */}
                        <div>
                          <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider mb-2">
                            {isEs ? 'Alternativas Rechazadas' : 'Rejected Alternatives'}
                          </div>
                          <div className="space-y-1.5">
                            {decision.rejected.map((alt, aIdx) => (
                              <div key={aIdx} className="flex items-center gap-2 text-sm text-[#7B8FA3]">
                                <XCircle className="w-3.5 h-3.5 text-[#E74C3C] flex-shrink-0" />
                                <span>{alt}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Impacto */}
                        <div className={`p-3 ${colors.bg} ${colors.border} border rounded-xl`}>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className={`w-4 h-4 ${colors.text}`} />
                            <span className={`text-sm font-bold ${colors.text}`}>{decision.impact}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PATRONES DE DISEÑO ============ */}
      <section className="py-24 bg-white border-y border-[#B8C5D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Patrones de Diseño' : 'Design Patterns'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? '6 patrones de diseño aplicados para mantener el código limpio, mantenible y escalable.'
                : '6 design patterns applied to keep the code clean, maintainable, and scalable.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {patterns.map((pattern, idx) => {
              const Icon = pattern.icon;
              return (
                <div key={idx} className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-xl p-5 hover:border-[#4A90E2]/30 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#4A90E2]/10 border border-[#4A90E2]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#4A90E2]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#1A2A3A] mb-1">{pattern.name}</h3>
                      <p className="text-xs text-[#7B8FA3] leading-relaxed">{pattern.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ ESTÁNDARES ============ */}
      <section className="py-24 bg-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
              {isEs ? 'Estándares y Protocolos' : 'Standards and Protocols'}
            </h2>
            <p className="text-lg text-[#7B8FA3] max-w-2xl mx-auto">
              {isEs
                ? 'Construido para cumplir con las normativas globales más exigentes de la aviación.'
                : 'Built to comply with the most demanding global aviation regulations.'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {standards.map((standard, idx) => {
              const colors = colorMap[standard.color];
              return (
                <div key={idx} className={`bg-white border ${colors.border} rounded-xl p-5 hover:border-opacity-60 transition-all duration-300 shadow-sm`}>
                  <div className={`text-lg font-bold ${colors.text} mb-1`}>{standard.name}</div>
                  <div className="text-xs text-[#7B8FA3]">{standard.desc}</div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <CheckCircle2 className={`w-3 h-3 ${colors.text}`} />
                    <span className={`text-[10px] font-mono ${colors.text} uppercase tracking-wider`}>
                      {isEs ? 'Implementado' : 'Implemented'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Architecture;