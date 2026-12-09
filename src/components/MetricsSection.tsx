import { useContext, useEffect, useRef, useState } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Target, 
  Clock, 
  TrendingDown, 
  Shield,
  Sparkles
} from 'lucide-react';

// Hook personalizado para animación de conteo
const useCountUp = (end: number, duration: number = 2000, startOnView: boolean = true) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    },
      { threshold: 0.3 });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (easeOutExpo)
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(eased * end);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return { count, ref };
};

// Función helper para parsear valores como "<10s", "94.7%", "10.2m"
const parseValue = (value: string) => {
  const hasPrefix = value.startsWith('<') || value.startsWith('>');
  const prefix = hasPrefix ? value[0] : '';
  const numericPart = hasPrefix ? value.slice(1) : value;
  
  // Extraer número y sufijo
  const match = numericPart.match(/^([\d.]+)(.*)$/);
  if (!match) return { prefix: '', number: 0, suffix: '' };
  
  return {
    prefix,
    number: parseFloat(match[1]),
    suffix: match[2]
  };
};

const MetricsSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const metrics = data.performance_metrics || {};
  const items = metrics.items || [];
  const isEs = language === 'es';

  // Configuración visual por métrica (orden específico para el Bento Grid)
  const metricStyles = [
    { 
      icon: Target, 
      color: 'green',
      size: 'large',
      glow: 'shadow-[#27AE60]/20'
    },
    { 
      icon: Clock, 
      color: 'blue',
      size: 'tall',
      glow: 'shadow-[#4A90E2]/20'
    },
    { 
      icon: TrendingDown, 
      color: 'primary',
      size: 'wide',
      glow: 'shadow-[#7BB3F0]/20'
    },
    { 
      icon: Shield, 
      color: 'amber',
      size: 'small',
      glow: 'shadow-[#F39C12]/20'
    }
  ];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; badge: string; hex: string
  }> = {
    green: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0',
      badge: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/30',
      hex: '#27AE60'
    },
    blue: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0',
      badge: 'bg-[#4A90E2]/10 text-[#4A90E2] border-[#4A90E2]/30',
      hex: '#4A90E2'
    },
    primary: {
      bg: 'bg-[#7BB3F0]/10',
      border: 'border-[#7BB3F0]/20',
      text: 'text-[#7BB3F0]',
      gradient: 'from-[#7BB3F0]/20 to-[#7BB3F0]/0',
      badge: 'bg-[#7BB3F0]/10 text-[#7BB3F0] border-[#7BB3F0]/30',
      hex: '#7BB3F0'
    },
    amber: {
      bg: 'bg-[#F39C12]/10',
      border: 'border-[#F39C12]/20',
      text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/20 to-[#F39C12]/0',
      badge: 'bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]/30',
      hex: '#F39C12'
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3 h-3" />
            {isEs ? 'MÉTRICAS DE RENDIMIENTO' : 'PERFORMANCE METRICS'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {metrics.title || (isEs ? 'El Impacto en Números' : 'The Impact in Numbers')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {metrics.subtitle || (isEs 
              ? 'Métricas validadas en pruebas reales con el dataset de DFW y operaciones en vivo.'
              : 'Metrics validated in real tests with the DFW dataset and live operations.')}
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[200px]">
          
          {items.map((item: any, idx: number) => {
            const style = metricStyles[idx] || metricStyles[0];
            const Icon = style.icon;
            const colors = colorMap[style.color];
            const { count, ref } = useCountUp(parseValue(item.value).number, 2000);
            const parsed = parseValue(item.value);
            
            // Clases de tamaño para el Bento Grid
            const sizeClasses = {
              large: 'md:col-span-2 md:row-span-2',
              tall: 'md:col-span-2 md:row-span-2',
              wide: 'md:col-span-2 md:row-span-1',
              small: 'md:col-span-2 md:row-span-1'
            }[style.size];

            return (
              <div
                key={idx}
                ref={ref}
                className={`group relative bg-white border ${colors.border} rounded-3xl p-6 md:p-8 overflow-hidden hover:border-opacity-60 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl shadow-sm ${style.glow} ${sizeClasses}`}
              >
                {/* Gradiente de fondo al hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Efecto de brillo en esquina */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 ${colors.bg} rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700`}></div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                  
                  {/* Header: Icono + Badge */}
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 md:w-14 md:h-14 ${colors.bg} ${colors.border} border rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 md:w-7 md:h-7 ${colors.text}`} />
                    </div>
                    <div className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${colors.badge}`}>
                      {isEs ? 'Validado' : 'Validated'}
                    </div>
                  </div>

                  {/* Número grande animado */}
                  <div className="mt-4">
                    <div className={`text-4xl md:text-5xl lg:text-6xl font-bold ${colors.text} font-mono tracking-tight leading-none mb-2`}>
                      {parsed.prefix}
                      {style.size === 'large' || style.size === 'tall' 
                        ? count.toFixed(parsed.number % 1 !== 0 ? 1 : 0)
                        : count.toFixed(parsed.number % 1 !== 0 ? 1 : 0)
                      }
                      <span className="text-2xl md:text-3xl opacity-70">{parsed.suffix}</span>
                    </div>
                    <div className="text-sm md:text-base font-semibold text-[#1A2A3A] mb-1">
                      {item.label}
                    </div>
                    <div className="text-xs md:text-sm text-[#7B8FA3]">
                      {item.sub}
                    </div>
                  </div>

                  {/* Línea decorativa inferior */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(to right, ${colors.hex}60, ${colors.hex}00)`
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nota al pie */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#7B8FA3] italic">
            {isEs 
              ? '* Métricas extraídas de ejecuciones reales del sistema con el dataset de DFW 2015 y operaciones en vivo vía OpenSky Network.'
              : '* Metrics extracted from real system executions with the DFW 2015 dataset and live operations via OpenSky Network.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;