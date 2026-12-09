import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Satellite,
  Brain,
  Cpu,
  Monitor,
  ArrowRight,
  Layers,
  Database,
  Activity
} from 'lucide-react';

const DataFlowSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const dataFlow = data.data_flow || {};
  const steps = dataFlow.steps || [];
  const isEs = language === 'es';

  // Configuración visual por paso (orden específico del pipeline)
  const stepConfig = [
    { 
      icon: Satellite, 
      color: 'blue',
      number: '01',
      label: isEs ? 'INGESTA' : 'INGESTION'
    },
    { 
      icon: Brain, 
      color: 'purple',
      number: '02',
      label: isEs ? 'ENRIQUECIMIENTO' : 'ENRICHMENT'
    },
    { 
      icon: Cpu, 
      color: 'lightblue',
      number: '03',
      label: isEs ? 'OPTIMIZACIÓN' : 'OPTIMIZATION'
    },
    { 
      icon: Monitor, 
      color: 'green',
      number: '04',
      label: isEs ? 'PRESENTACIÓN' : 'PRESENTATION'
    }
  ];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; 
    badge: string; glow: string; line: string; hex: string
  }> = {
    blue: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0',
      badge: 'bg-[#4A90E2]/10 text-[#4A90E2] border-[#4A90E2]/30',
      glow: 'shadow-[#4A90E2]/20',
      line: 'from-[#4A90E2]/60',
      hex: '#4A90E2'
    },
    purple: {
      bg: 'bg-[#9B59B6]/10',
      border: 'border-[#9B59B6]/20',
      text: 'text-[#9B59B6]',
      gradient: 'from-[#9B59B6]/20 to-[#9B59B6]/0',
      badge: 'bg-[#9B59B6]/10 text-[#9B59B6] border-[#9B59B6]/30',
      glow: 'shadow-[#9B59B6]/20',
      line: 'from-[#9B59B6]/60',
      hex: '#9B59B6'
    },
    lightblue: {
      bg: 'bg-[#7BB3F0]/10',
      border: 'border-[#7BB3F0]/20',
      text: 'text-[#7BB3F0]',
      gradient: 'from-[#7BB3F0]/20 to-[#7BB3F0]/0',
      badge: 'bg-[#7BB3F0]/10 text-[#7BB3F0] border-[#7BB3F0]/30',
      glow: 'shadow-[#7BB3F0]/20',
      line: 'from-[#7BB3F0]/60',
      hex: '#7BB3F0'
    },
    green: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0',
      badge: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/30',
      glow: 'shadow-[#27AE60]/20',
      line: 'from-[#27AE60]/60',
      hex: '#27AE60'
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Database className="w-3 h-3" />
            {isEs ? 'FLUJO DE DATOS' : 'DATA FLOW'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {dataFlow.title || (isEs ? 'Integración con Tu Ecosistema' : 'Integration with Your Ecosystem')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {dataFlow.subtitle || (isEs 
              ? 'Diseñado para interoperar con los sistemas que ya gestionan tu aeropuerto, sin fricción.'
              : 'Designed to interoperate with the systems already managing your airport, without friction.')}
          </p>
        </div>

        {/* Pipeline de 4 pasos */}
        <div className="relative">
          {/* Línea conectora horizontal (solo desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4A90E2]/40 via-[#9B59B6]/40 via-[#7BB3F0]/40 to-[#27AE60]/40"></div>
            {/* Puntos animados que recorren la línea */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[#4A90E2] rounded-full shadow-[0_0_10px_rgba(74,144,226,0.8)] animate-[flowRight_8s_linear_infinite]"></div>
              <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[#9B59B6] rounded-full shadow-[0_0_10px_rgba(155,89,182,0.8)] animate-[flowRight_8s_linear_infinite_2s]"></div>
              <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[#7BB3F0] rounded-full shadow-[0_0_10px_rgba(123,179,240,0.8)] animate-[flowRight_8s_linear_infinite_4s]"></div>
              <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[#27AE60] rounded-full shadow-[0_0_10px_rgba(39,174,96,0.8)] animate-[flowRight_8s_linear_infinite_6s]"></div>
            </div>
          </div>

          {/* Grid de pasos */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step: any, idx: number) => {
              const config = stepConfig[idx] || stepConfig[0];
              const Icon = config.icon;
              const colors = colorMap[config.color];
              const isLast = idx === steps.length - 1;
              
              return (
                <div key={idx} className="relative">
                  {/* Tarjeta del paso */}
                  <div className={`group relative bg-white border ${colors.border} rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl shadow-sm ${colors.glow} hover:border-opacity-60 h-full`}>
                    
                    {/* Gradiente de fondo al hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                    <div className="relative z-10">
                      
                      {/* Número + Badge */}
                      <div className="flex items-start justify-between mb-4">
                        <div className={`px-2.5 py-1 rounded-full border ${colors.badge} text-[10px] font-bold uppercase tracking-wider`}>
                          {config.label}
                        </div>
                        <div className={`text-3xl font-bold ${colors.text} opacity-20 font-mono leading-none`}>
                          {config.number}
                        </div>
                      </div>

                      {/* Icono */}
                      <div className={`w-14 h-14 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <Icon className={`w-7 h-7 ${colors.text}`} />
                      </div>

                      {/* Título */}
                      <h3 className="text-lg font-bold text-[#1A2A3A] mb-2">
                        {step.title}
                      </h3>

                      {/* Descripción */}
                      <p className="text-sm text-[#7B8FA3] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Flecha entre tarjetas (solo mobile/tablet) */}
                  {!isLast && (
                    <div className="lg:hidden flex justify-center my-4">
                      <div className={`w-10 h-10 rounded-full ${colors.bg} ${colors.border} border flex items-center justify-center`}>
                        <ArrowRight className={`w-5 h-5 ${colors.text} rotate-90`} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Fuentes de datos integradas */}
        <div className="mt-16 bg-white border border-[#B8C5D6] rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-5 h-5 text-[#4A90E2]" />
            <h3 className="text-lg font-bold text-[#1A2A3A]">
              {isEs ? 'Fuentes de Datos Integradas' : 'Integrated Data Sources'}
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'OpenSky Network', desc: isEs ? 'ADS-B en vivo' : 'Live ADS-B', color: 'blue' },
              { name: 'AviationStack', desc: isEs ? 'Datos de aerolíneas' : 'Airline data', color: 'purple' },
              { name: 'AODB', desc: isEs ? 'Base de datos aeroportuaria' : 'Airport database', color: 'lightblue' },
              { name: 'A-CDM', desc: isEs ? 'Estándar EUROCONTROL' : 'EUROCONTROL standard', color: 'green' }
            ].map((source, idx) => {
              const colors = colorMap[source.color];
              return (
                <div key={idx} className={`p-4 bg-[#F5F7FA] border ${colors.border} rounded-xl hover:border-opacity-60 transition-all duration-300`}>
                  <div className={`text-sm font-bold ${colors.text} mb-1`}>{source.name}</div>
                  <div className="text-xs text-[#7B8FA3]">{source.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nota al pie */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[#7B8FA3] italic">
            {isEs 
              ? '* Degradación elegante: si alguna API externa falla, el sistema continúa operando con datos mock sin interrumpir el servicio.'
              : '* Elegant degradation: if any external API fails, the system continues operating with mock data without interrupting service.'}
          </p>
        </div>
      </div>

      {/* Keyframes para la animación de flujo */}
      <style>{`
        @keyframes flowRight {
          0% { left: -10px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default DataFlowSection;