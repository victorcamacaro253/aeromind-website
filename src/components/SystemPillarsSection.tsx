import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Brain,
  Activity,
  ScanFace,
  Zap,
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';

const SystemPillarsSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const pillars = data.system_pillars || {};
  const items = pillars.items || [];
  const isEs = language === 'es';

  // Iconos y colores por pilar (orden específico)
  const pillarConfig = [
    { 
      icon: Brain, 
      color: 'purple',
      number: '01',
      label: isEs ? 'MOTOR DE OPTIMIZACIÓN' : 'OPTIMIZATION ENGINE'
    },
    { 
      icon: Activity, 
      color: 'blue',
      number: '02',
      label: isEs ? 'MOTOR PREDICTIVO' : 'PREDICTIVE ENGINE'
    },
    { 
      icon: ScanFace, 
      color: 'green',
      number: '03',
      label: isEs ? 'MOTOR BIOMÉTRICO' : 'BIOMETRIC ENGINE'
    },
    { 
      icon: Zap, 
      color: 'amber',
      number: '04',
      label: isEs ? 'MOTOR DE SIMULACIÓN' : 'SIMULATION ENGINE'
    }
  ];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; 
    badge: string; glow: string; ring: string; hex: string
  }> = {
    purple: {
      bg: 'bg-[#9B59B6]/10',
      border: 'border-[#9B59B6]/20',
      text: 'text-[#9B59B6]',
      gradient: 'from-[#9B59B6]/20 to-[#9B59B6]/0',
      badge: 'bg-[#9B59B6]/10 text-[#9B59B6] border-[#9B59B6]/30',
      glow: 'shadow-[#9B59B6]/20',
      ring: 'ring-[#9B59B6]/30',
      hex: '#9B59B6'
    },
    blue: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0',
      badge: 'bg-[#4A90E2]/10 text-[#4A90E2] border-[#4A90E2]/30',
      glow: 'shadow-[#4A90E2]/20',
      ring: 'ring-[#4A90E2]/30',
      hex: '#4A90E2'
    },
    green: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0',
      badge: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/30',
      glow: 'shadow-[#27AE60]/20',
      ring: 'ring-[#27AE60]/30',
      hex: '#27AE60'
    },
    amber: {
      bg: 'bg-[#F39C12]/10',
      border: 'border-[#F39C12]/20',
      text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/20 to-[#F39C12]/0',
      badge: 'bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]/30',
      glow: 'shadow-[#F39C12]/20',
      ring: 'ring-[#F39C12]/30',
      hex: '#F39C12'
    }
  };

  return (
    <section id="system-pillars" className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-[#9B59B6]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#9B59B6]/30 text-[#9B59B6] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Layers className="w-3 h-3" />
            {isEs ? 'LOS 4 MOTORES' : 'THE 4 ENGINES'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {pillars.title || (isEs ? 'Los 4 Motores de AeroMind' : 'The 4 Engines of AeroMind')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {pillars.subtitle || (isEs 
              ? 'Una arquitectura modular diseñada para cubrir todo el ciclo de decisión aeroportuaria.'
              : 'A modular architecture designed to cover the entire airport decision cycle.')}
          </p>
        </div>

        {/* Grid de Pilares 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {items.map((item: any, idx: number) => {
            const config = pillarConfig[idx] || pillarConfig[0];
            const Icon = config.icon;
            const colors = colorMap[config.color];
            
            return (
              <div
                key={idx}
                className={`group relative bg-white border ${colors.border} rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl shadow-sm hover:border-opacity-60`}
              >
                {/* Gradiente de fondo al hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Efecto de brillo en esquina */}
                <div className={`absolute -top-20 -right-20 w-60 h-60 ${colors.bg} rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700`}></div>

                <div className="relative z-10">
                  
                  {/* Header: Número + Badge + Icono */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-14 h-14 ${colors.bg} ${colors.border} border rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <Icon className={`w-7 h-7 ${colors.text}`} />
                      </div>
                      <div>
                        <div className={`text-[10px] font-mono font-bold ${colors.text} uppercase tracking-wider mb-1`}>
                          {config.label}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-[#1A2A3A]">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    
                    <div className={`text-5xl font-bold ${colors.text} opacity-20 font-mono leading-none`}>
                      {config.number}
                    </div>
                  </div>

                  {/* Descripción */}
                  <p className="text-[#7B8FA3] leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  {/* Métrica destacada */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${colors.badge}`}>
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-bold">{item.metric}</span>
                  </div>
                </div>

                {/* Línea decorativa inferior */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(to right, ${colors.hex}80, ${colors.hex}00)`
                  }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Conexión visual entre motores */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 text-sm text-[#7B8FA3]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#9B59B6]"></div>
              <span className="font-mono text-xs">{isEs ? 'Optimiza' : 'Optimizes'}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#B8C5D6]" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4A90E2]"></div>
              <span className="font-mono text-xs">{isEs ? 'Predice' : 'Predicts'}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#B8C5D6]" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#27AE60]"></div>
              <span className="font-mono text-xs">{isEs ? 'Verifica' : 'Verifies'}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#B8C5D6]" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#F39C12]"></div>
              <span className="font-mono text-xs">{isEs ? 'Simula' : 'Simulates'}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SystemPillarsSection;