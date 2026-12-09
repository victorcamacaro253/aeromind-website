import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Clock,
  Target,
  Brain,
  ScanFace,
  DollarSign,
  CheckCircle2,
  XCircle,
  Trophy,
  Sparkles,
  ArrowRight,
  Zap,
  TrendingUp
} from 'lucide-react';

const MarketComparisonSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const comparison = data.market_comparison || {};
  const items = comparison.items || [];
  const isEs = language === 'es';

  // Iconos semánticos por característica (orden específico)
  const featureIcons = [Clock, Target, Brain, ScanFace, DollarSign];

  // Colores por característica
  const featureColors = ['blue', 'green', 'purple', 'lightblue', 'amber'];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; hex: string
  }> = {
    blue: { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', hex: '#4A90E2' },
    green: { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', hex: '#27AE60' },
    purple: { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', hex: '#9B59B6' },
    lightblue: { bg: 'bg-[#7BB3F0]/10', border: 'border-[#7BB3F0]/20', text: 'text-[#7BB3F0]', hex: '#7BB3F0' },
    amber: { bg: 'bg-[#F39C12]/10', border: 'border-[#F39C12]/20', text: 'text-[#F39C12]', hex: '#F39C12' }
  };

  return (
    <section id="market-comparison" className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Trophy className="w-3 h-3" />
            {isEs ? 'COMPARATIVA DE MERCADO' : 'MARKET COMPARISON'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {comparison.title || (isEs ? 'AeroMind vs. Soluciones Tradicionales' : 'AeroMind vs. Traditional Solutions')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {comparison.subtitle || (isEs 
              ? 'Por qué los aeropuertos modernos migran a arquitecturas abiertas e inteligentes.'
              : 'Why modern airports are migrating to open, intelligent architectures.')}
          </p>
        </div>

        {/* TABLA COMPARATIVA (Desktop) */}
        <div className="hidden md:block relative">
          {/* Header de la tabla */}
          <div className="grid grid-cols-[2fr_1.5fr_1.5fr] gap-4 mb-4 px-6">
            <div className="text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
              {isEs ? 'Característica' : 'Feature'}
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#E74C3C]/10 border border-[#E74C3C]/20 rounded-full">
                <XCircle className="w-4 h-4 text-[#E74C3C]" />
                <span className="text-xs font-bold text-[#E74C3C] uppercase tracking-wider">
                  {isEs ? 'Tradicional' : 'Traditional'}
                </span>
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />
                <span className="text-xs font-bold text-[#27AE60] uppercase tracking-wider">
                  AeroMind
                </span>
              </div>
            </div>
          </div>

          {/* Filas de comparación */}
          <div className="space-y-3">
            {items.map((item: any, idx: number) => {
              const Icon = featureIcons[idx] || Target;
              const color = featureColors[idx] || 'blue';
              const colors = colorMap[color];
              
              return (
                <div 
                  key={idx}
                  className="group relative bg-white border border-[#B8C5D6] rounded-2xl p-5 hover:border-[#4A90E2]/30 transition-all duration-300 overflow-hidden shadow-sm"
                >
                  {/* Efecto de brillo en hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4A90E2]/0 to-transparent group-hover:via-[#4A90E2]/5 transition-all duration-500"></div>

                  <div className="relative z-10 grid grid-cols-[2fr_1.5fr_1.5fr] gap-4 items-center">
                    
                    {/* Característica */}
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-[#1A2A3A] truncate">
                          {item.feature}
                        </h3>
                      </div>
                    </div>

                    {/* Competidor */}
                    <div className="flex justify-center">
                      <div className="flex items-center gap-3 p-3 bg-[#E74C3C]/5 border border-[#E74C3C]/10 rounded-xl w-full group-hover:bg-[#E74C3C]/10 transition-all duration-300">
                        <div className="w-8 h-8 bg-[#E74C3C]/10 rounded-lg border border-[#E74C3C]/20 flex items-center justify-center flex-shrink-0">
                          <XCircle className="w-4 h-4 text-[#E74C3C]" />
                        </div>
                        <p className="text-sm text-[#1A2A3A] font-medium leading-tight">
                          {item.competitor}
                        </p>
                      </div>
                    </div>

                    {/* AeroMind */}
                    <div className="flex justify-center">
                      <div className="flex items-center gap-3 p-3 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-xl w-full group-hover:bg-[#27AE60]/15 group-hover:border-[#27AE60]/40 transition-all duration-300">
                        <div className="w-8 h-8 bg-[#27AE60]/20 rounded-lg border border-[#27AE60]/30 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />
                        </div>
                        <p className="text-sm text-[#1A2A3A] font-bold leading-tight">
                          {item.aeromind}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Línea divisoria decorativa */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#B8C5D6] to-transparent -translate-x-1/2 pointer-events-none"></div>
        </div>

        {/* TARJETAS COMPARATIVAS (Mobile) */}
        <div className="md:hidden space-y-4">
          {items.map((item: any, idx: number) => {
            const Icon = featureIcons[idx] || Target;
            const color = featureColors[idx] || 'blue';
            const colors = colorMap[color];
            
            return (
              <div 
                key={idx}
                className="bg-white border border-[#B8C5D6] rounded-2xl p-5 overflow-hidden shadow-sm"
              >
                {/* Header de la tarjeta */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#B8C5D6]">
                  <div className={`w-10 h-10 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <h3 className="text-base font-bold text-[#1A2A3A]">
                    {item.feature}
                  </h3>
                </div>

                {/* Comparación vertical */}
                <div className="space-y-3">
                  {/* Competidor */}
                  <div className="flex items-start gap-3 p-3 bg-[#E74C3C]/5 border border-[#E74C3C]/10 rounded-xl">
                    <div className="w-8 h-8 bg-[#E74C3C]/10 rounded-lg border border-[#E74C3C]/20 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-4 h-4 text-[#E74C3C]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono text-[#E74C3C] uppercase tracking-wider mb-1">
                        {isEs ? 'Tradicional' : 'Traditional'}
                      </div>
                      <p className="text-sm text-[#1A2A3A] font-medium leading-tight">
                        {item.competitor}
                      </p>
                    </div>
                  </div>

                  {/* AeroMind */}
                  <div className="flex items-start gap-3 p-3 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-xl">
                    <div className="w-8 h-8 bg-[#27AE60]/20 rounded-lg border border-[#27AE60]/30 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono text-[#27AE60] uppercase tracking-wider mb-1">
                        AeroMind
                      </div>
                      <p className="text-sm text-[#1A2A3A] font-bold leading-tight">
                        {item.aeromind}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BANNER DE AHORRO TOTAL */}
        <div className="mt-16 relative bg-white border border-[#27AE60]/20 rounded-3xl p-8 md:p-10 overflow-hidden hover:border-[#27AE60]/40 transition-all duration-500 shadow-sm">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#27AE60]/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-full text-xs font-bold text-[#27AE60] mb-4">
                <Trophy className="w-3 h-3" />
                {isEs ? 'VEREDICTO' : 'VERDICT'}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#1A2A3A] mb-4">
                {isEs 
                  ? 'Software inteligente > Hardware costoso'
                  : 'Smart software > Expensive hardware'}
              </h3>
              <p className="text-[#7B8FA3] leading-relaxed">
                {isEs 
                  ? 'AeroMind demuestra que la verdadera innovación en gestión aeroportuaria no está en licencias millonarias, sino en algoritmos que optimizan, predicen y automatizan. El resultado: 99% menos costo, 100% más inteligencia.'
                  : 'AeroMind proves that true innovation in airport management isn\'t in million-dollar licenses, but in algorithms that optimize, predict, and automate. The result: 99% less cost, 100% more intelligence.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F5F7FA] backdrop-blur-sm rounded-2xl p-5 border border-[#B8C5D6] text-center">
                <div className="text-3xl font-bold text-[#27AE60] mb-1">99%</div>
                <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">
                  {isEs ? 'Menos costo' : 'Less cost'}
                </div>
              </div>
              <div className="bg-[#F5F7FA] backdrop-blur-sm rounded-2xl p-5 border border-[#B8C5D6] text-center">
                <div className="text-3xl font-bold text-[#4A90E2] mb-1">60x</div>
                <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">
                  {isEs ? 'Más rápido' : 'Faster'}
                </div>
              </div>
              <div className="bg-[#F5F7FA] backdrop-blur-sm rounded-2xl p-5 border border-[#B8C5D6] text-center">
                <div className="text-3xl font-bold text-[#9B59B6] mb-1">0</div>
                <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">
                  {isEs ? 'Vendor Lock-in' : 'Vendor Lock-in'}
                </div>
              </div>
              <div className="bg-[#F5F7FA] backdrop-blur-sm rounded-2xl p-5 border border-[#B8C5D6] text-center">
                <div className="text-3xl font-bold text-[#F39C12] mb-1">100%</div>
                <div className="text-xs text-[#7B8FA3] uppercase tracking-wider">
                  {isEs ? 'Open Source' : 'Open Source'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="mt-12 text-center">
          <a 
            href="#cta"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#27AE60] hover:bg-[#27AE60]/90 text-white rounded-xl font-semibold transition-all hover:shadow-[0_0_40px_-10px_rgba(39,174,96,0.6)] group"
          >
            {isEs ? 'Comenzar con AeroMind' : 'Get Started with AeroMind'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default MarketComparisonSection;