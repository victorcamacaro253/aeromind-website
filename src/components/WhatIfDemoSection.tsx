import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  AlertTriangle,
  Plane,
  Clock,
  TrendingDown,
  CheckCircle2,
  Zap,
  ArrowRight,
  XCircle,
  Shield
} from 'lucide-react';

const WhatIfDemoSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const whatIf = data.what_if_demo || {};
  const isEs = language === 'es';

  // Iconos para cada resultado
  const resultIcons = [Plane, Clock, TrendingDown, CheckCircle2];
  const resultColors = ['blue', 'amber', 'rose', 'green'];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; hex: string
  }> = {
    blue: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0',
      hex: '#4A90E2'
    },
    amber: {
      bg: 'bg-[#F39C12]/10',
      border: 'border-[#F39C12]/20',
      text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/20 to-[#F39C12]/0',
      hex: '#F39C12'
    },
    rose: {
      bg: 'bg-[#E74C3C]/10',
      border: 'border-[#E74C3C]/20',
      text: 'text-[#E74C3C]',
      gradient: 'from-[#E74C3C]/20 to-[#E74C3C]/0',
      hex: '#E74C3C'
    },
    green: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0',
      hex: '#27AE60'
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondo con efecto de "alerta" sutil */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#F39C12]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#F5F7FA] via-[#E8EDF2] to-[#E8EDF2]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#F39C12]/30 text-[#F39C12] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Zap className="w-3 h-3" />
            {isEs ? 'SIMULADOR WHAT-IF' : 'WHAT-IF SIMULATOR'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {whatIf.title || (isEs ? 'Planificación de Contingencias' : 'Contingency Planning')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {whatIf.subtitle || (isEs ? 'No adivines. Simula.' : "Don't guess. Simulate.")}
          </p>
        </div>

        {/* Panel principal del simulador */}
        <div className="relative bg-white border border-[#B8C5D6] rounded-3xl overflow-hidden shadow-lg">
          
          {/* Barra superior tipo "dashboard" */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#B8C5D6] bg-[#F5F7FA]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#E74C3C]/70"></div>
                <div className="w-3 h-3 rounded-full bg-[#F39C12]/70"></div>
                <div className="w-3 h-3 rounded-full bg-[#27AE60]/70"></div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <AlertTriangle className="w-4 h-4 text-[#F39C12]" />
                <span className="text-xs font-mono text-[#7B8FA3]">
                  {isEs ? 'SIMULADOR DE CONTINGENCIAS · ESCENARIO EN VIVO' : 'CONTINGENCY SIMULATOR · LIVE SCENARIO'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#F39C12] animate-pulse"></div>
              <span className="text-xs font-mono text-[#F39C12] font-bold">
                {isEs ? 'SIMULANDO' : 'SIMULATING'}
              </span>
            </div>
          </div>

          {/* Contenido principal: 2 columnas */}
          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-10">
            
            {/* Columna izquierda: El Escenario */}
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E74C3C]/10 border border-[#E74C3C]/20 text-[#E74C3C] text-xs font-mono font-semibold mb-4">
                  <AlertTriangle className="w-3 h-3" />
                  {isEs ? 'ESCENARIO DE CRISIS' : 'CRISIS SCENARIO'}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-4 leading-tight">
                  {whatIf.scenario_title || (isEs ? 'Escenario: Cierre de Emergencia de Terminal A' : 'Scenario: Emergency Closure of Terminal A')}
                </h3>
                <p className="text-[#7B8FA3] leading-relaxed">
                  {whatIf.scenario_desc || (isEs 
                    ? 'La Terminal A (ej. American Airlines) cierra inesperadamente. 40+ vuelos quedan sin puerta asignada.'
                    : 'Terminal A (e.g., American Airlines) closes unexpectedly. 40+ flights are left without an assigned gate.')}
                </p>
              </div>

              {/* Timeline visual del evento */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#E74C3C]/20 border border-[#E74C3C]/30 flex items-center justify-center flex-shrink-0">
                    <XCircle className="w-4 h-4 text-[#E74C3C]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#E74C3C] mb-0.5">T+00:00</div>
                    <div className="text-sm text-[#1A2A3A]">
                      {isEs ? 'Cierre inesperado de Terminal A detectado' : 'Unexpected Terminal A closure detected'}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#F39C12]/20 border border-[#F39C12]/30 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-[#F39C12]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#F39C12] mb-0.5">T+00:02</div>
                    <div className="text-sm text-[#1A2A3A]">
                      {isEs ? 'AeroMind inicia re-optimización con OR-Tools' : 'AeroMind starts re-optimization with OR-Tools'}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#27AE60]/20 border border-[#27AE60]/30 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#27AE60] mb-0.5">T+00:10</div>
                    <div className="text-sm text-[#1A2A3A]">
                      {isEs ? 'Nueva asignación óptima desplegada' : 'New optimal assignment deployed'}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a 
                  href="#market-comparison"
                  className="inline-flex items-center gap-2 text-[#4A90E2] hover:text-[#7BB3F0] font-semibold transition-colors group"
                >
                  {isEs ? 'Ver comparativa con sistemas tradicionales' : 'See comparison with traditional systems'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Columna derecha: Resultados */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-[#27AE60] animate-pulse"></div>
                <span className="text-xs font-mono text-[#27AE60] font-bold uppercase tracking-wider">
                  {isEs ? 'Resultados de la Simulación' : 'Simulation Results'}
                </span>
              </div>

              {/* Grid de resultados 2x2 */}
              <div className="grid grid-cols-2 gap-4">
                {(whatIf.results || []).map((result: any, idx: number) => {
                  const Icon = resultIcons[idx] || CheckCircle2;
                  const color = resultColors[idx] || 'blue';
                  const colors = colorMap[color];
                  
                  return (
                    <div
                      key={idx}
                      className={`group relative bg-[#F5F7FA] border ${colors.border} rounded-2xl p-5 overflow-hidden hover:border-opacity-60 transition-all duration-300 hover:-translate-y-0.5 shadow-sm`}
                    >
                      {/* Gradiente sutil */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                      
                      <div className="relative z-10">
                        <div className={`w-10 h-10 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                          <Icon className={`w-5 h-5 ${colors.text}`} />
                        </div>
                        <div className={`text-3xl md:text-4xl font-bold ${colors.text} font-mono leading-none mb-2`}>
                          {result.value}
                        </div>
                        <div className="text-xs text-[#7B8FA3] uppercase tracking-wider font-medium">
                          {result.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Nota explicativa */}
              <div className="mt-6 p-4 bg-[#27AE60]/5 border border-[#27AE60]/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#1A2A3A] mb-1">
                      {isEs ? 'Impacto Controlado' : 'Controlled Impact'}
                    </div>
                    <p className="text-xs text-[#7B8FA3] leading-relaxed">
                      {isEs 
                        ? 'A pesar del cierre total de una terminal, el sistema mantiene la operación con 0 vuelos rechazados y respuesta en tiempo récord.'
                        : 'Despite a total terminal closure, the system maintains operations with 0 rejected flights and record-time response.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beneficios adicionales debajo */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { 
              icon: Zap, 
              title: isEs ? 'Respuesta en Segundos' : 'Response in Seconds',
              desc: isEs 
                ? 'Re-optimización completa en <10s, no en horas de trabajo manual.'
                : 'Complete re-optimization in <10s, not hours of manual work.'
            },
            { 
              icon: Shield, 
              title: isEs ? 'Cero Vuelos Rechazados' : 'Zero Rejected Flights',
              desc: isEs 
                ? 'Puertas de contingencia (Remote Stands) absorben el exceso de demanda.'
                : 'Contingency gates (Remote Stands) absorb excess demand.'
            },
            { 
              icon: TrendingDown, 
              title: isEs ? 'Impacto Cuantificado' : 'Quantified Impact',
              desc: isEs 
                ? 'Métricas exactas de pérdida de eficiencia para toma de decisiones informada.'
                : 'Exact efficiency loss metrics for informed decision-making.'
            }
          ].map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div key={idx} className="bg-white border border-[#B8C5D6] rounded-2xl p-5 hover:border-[#4A90E2]/30 transition-all duration-300 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#4A90E2]/10 border border-[#4A90E2]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#4A90E2]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1A2A3A] mb-1">{benefit.title}</h4>
                    <p className="text-xs text-[#7B8FA3] leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhatIfDemoSection;