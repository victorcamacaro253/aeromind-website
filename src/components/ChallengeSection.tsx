import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Plane,
  Activity,
  Gauge,
  AlertTriangle,
  ScanFace,
  GitMerge,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const ChallengesSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const challenges = data.critical_challenges || {};
  const items = challenges.items || [];
  const isEs = language === 'es';

  // Iconos mapeados a cada pregunta (orden específico)
  const challengeIcons = [Plane, Activity, Gauge, AlertTriangle, ScanFace, GitMerge, DollarSign];

  // Paleta de colores adaptada a AeroMind (tonos claros)
  const colorPalette = [
    { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', hoverBorder: 'hover:border-[#4A90E2]/50', glow: 'shadow-[#4A90E2]/10', line: '#4A90E2' },
    { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', hoverBorder: 'hover:border-[#27AE60]/50', glow: 'shadow-[#27AE60]/10', line: '#27AE60' },
    { bg: 'bg-[#7B8FA3]/10', border: 'border-[#7B8FA3]/20', text: 'text-[#7B8FA3]', hoverBorder: 'hover:border-[#7B8FA3]/50', glow: 'shadow-[#7B8FA3]/10', line: '#7B8FA3' },
    { bg: 'bg-[#F39C12]/10', border: 'border-[#F39C12]/20', text: 'text-[#F39C12]', hoverBorder: 'hover:border-[#F39C12]/50', glow: 'shadow-[#F39C12]/10', line: '#F39C12' },
    { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', hoverBorder: 'hover:border-[#9B59B6]/50', glow: 'shadow-[#9B59B6]/10', line: '#9B59B6' },
    { bg: 'bg-[#E74C3C]/10', border: 'border-[#E74C3C]/20', text: 'text-[#E74C3C]', hoverBorder: 'hover:border-[#E74C3C]/50', glow: 'shadow-[#E74C3C]/10', line: '#E74C3C' },
    { bg: 'bg-[#1ABC9C]/10', border: 'border-[#1ABC9C]/20', text: 'text-[#1ABC9C]', hoverBorder: 'hover:border-[#1ABC9C]/50', glow: 'shadow-[#1ABC9C]/10', line: '#1ABC9C' }
  ];

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#F39C12]/30 text-[#F39C12] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <AlertTriangle className="w-3 h-3" />
            {isEs ? 'DESAFÍOS CRÍTICOS' : 'CRITICAL CHALLENGES'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {challenges.title || (isEs ? 'El Desafío de las Operaciones Aeroportuarias' : 'The Airport Operations Challenge')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {challenges.subtitle || (isEs 
              ? 'Detrás de cada despegue hay una orquesta de decisiones que los sistemas tradicionales no pueden resolver a tiempo.'
              : 'Behind every takeoff is an orchestra of decisions that traditional systems cannot solve in time.')}
          </p>
        </div>

        {/* Grid de Tarjetas de Desafíos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any, idx: number) => {
            const Icon = challengeIcons[idx] || Plane;
            const colors = colorPalette[idx % colorPalette.length];
            
            return (
              <div
                key={idx}
                className={`group relative bg-white border ${colors.border} rounded-2xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl shadow-sm ${colors.hoverBorder}`}
              >
                {/* Efecto de brillo en hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-[${colors.line}]/5 transition-all duration-500`}></div>

                <div className="relative z-10">
                  
                  {/* Número + Icono */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div className={`text-4xl font-bold ${colors.text} opacity-20 font-mono leading-none`}>
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Pregunta (El Desafío) */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E74C3C]"></div>
                      <span className="text-[10px] font-bold text-[#E74C3C] uppercase tracking-wider">
                        {isEs ? 'El Desafío' : 'The Challenge'}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#1A2A3A] leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  {/* Flecha de transformación */}
                  <div className="flex items-center gap-2 my-4">
                    <div 
                      className="flex-1 h-px bg-[#B8C5D6] group-hover:bg-gradient-to-r transition-all duration-500"
                      style={{
                        backgroundImage: `linear-gradient(to right, #B8C5D6, ${colors.line}80, #27AE6080)`
                      }}
                    ></div>
                    <ArrowRight className={`w-4 h-4 ${colors.text} opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300`} />
                    <div 
                      className="flex-1 h-px bg-[#B8C5D6] group-hover:bg-gradient-to-r transition-all duration-500"
                      style={{
                        backgroundImage: `linear-gradient(to right, #27AE6080, ${colors.line}80, #B8C5D6)`
                      }}
                    ></div>
                  </div>

                  {/* Solución AeroMind */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${colors.text}`} />
                      <span className={`text-[10px] font-bold ${colors.text} uppercase tracking-wider`}>
                        {isEs ? 'Solución AeroMind' : 'AeroMind Solution'}
                      </span>
                    </div>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>

                  {/* Impacto medible */}
                  <div className="pt-4 border-t border-[#B8C5D6]/50 group-hover:border-[#B8C5D6] transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#27AE60] flex-shrink-0" />
                      <span className="text-sm font-bold text-[#27AE60]">
                        {item.impact}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA sutil al final */}
        <div className="mt-16 text-center">
          <p className="text-[#7B8FA3] mb-4">
            {isEs 
              ? '¿Cansado de los sistemas tradicionales que no se adaptan a tu realidad?'
              : 'Tired of traditional systems that don\'t adapt to your reality?'}
          </p>
          <a 
            href="#system-pillars" 
            className="inline-flex items-center gap-2 text-[#4A90E2] hover:text-[#7BB3F0] font-semibold transition-colors group"
          >
            {isEs ? 'Descubre cómo AeroMind lo resuelve' : 'Discover how AeroMind solves it'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default ChallengesSection;