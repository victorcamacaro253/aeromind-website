import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Shield,
  CheckCircle2,
  Globe,
  Award,
  Lock,
  Plane,
  Building2,
  Sparkles
} from 'lucide-react';

const ComplianceSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const compliance = data.compliance || {};
  const items = compliance.items || [];
  const isEs = language === 'es';

  // Configuración visual por estándar
  const standardConfig = [
    { 
      icon: Plane, 
      color: 'blue',
      region: 'IATA',
      sublabel: isEs ? 'Internacional' : 'International'
    },
    { 
      icon: Building2, 
      color: 'purple',
      region: 'EUROCONTROL',
      sublabel: isEs ? 'Europa' : 'Europe'
    },
    { 
      icon: Lock, 
      color: 'green',
      region: 'ISO/IEC',
      sublabel: isEs ? 'Global' : 'Global'
    },
    { 
      icon: Globe, 
      color: 'amber',
      region: 'FAA',
      sublabel: isEs ? 'Norteamérica' : 'North America'
    }
  ];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; 
    badge: string; glow: string; hex: string
  }> = {
    blue: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/20 to-[#4A90E2]/0',
      badge: 'bg-[#4A90E2]/10 text-[#4A90E2] border-[#4A90E2]/30',
      glow: 'shadow-[#4A90E2]/20',
      hex: '#4A90E2'
    },
    purple: {
      bg: 'bg-[#9B59B6]/10',
      border: 'border-[#9B59B6]/20',
      text: 'text-[#9B59B6]',
      gradient: 'from-[#9B59B6]/20 to-[#9B59B6]/0',
      badge: 'bg-[#9B59B6]/10 text-[#9B59B6] border-[#9B59B6]/30',
      glow: 'shadow-[#9B59B6]/20',
      hex: '#9B59B6'
    },
    green: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/20 to-[#27AE60]/0',
      badge: 'bg-[#27AE60]/10 text-[#27AE60] border-[#27AE60]/30',
      glow: 'shadow-[#27AE60]/20',
      hex: '#27AE60'
    },
    amber: {
      bg: 'bg-[#F39C12]/10',
      border: 'border-[#F39C12]/20',
      text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/20 to-[#F39C12]/0',
      badge: 'bg-[#F39C12]/10 text-[#F39C12] border-[#F39C12]/30',
      glow: 'shadow-[#F39C12]/20',
      hex: '#F39C12'
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      {/* Patrón de "certificación" sutil */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231A2A3A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#27AE60]/30 text-[#27AE60] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Award className="w-3 h-3" />
            {isEs ? 'CUMPLIMIENTO NORMATIVO' : 'REGULATORY COMPLIANCE'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {compliance.title || (isEs ? 'Cumplimiento de Estándares de la Industria' : 'Industry Standard Compliance')}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {compliance.subtitle || (isEs 
              ? 'Construido desde el día uno para cumplir con las normativas globales más exigentes.'
              : 'Built from day one to comply with the most demanding global regulations.')}
          </p>
        </div>

        {/* Grid de estándares */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item: any, idx: number) => {
            const config = standardConfig[idx] || standardConfig[0];
            const Icon = config.icon;
            const colors = colorMap[config.color];
            
            return (
              <div
                key={idx}
                className={`group relative bg-white border ${colors.border} rounded-3xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl shadow-sm ${colors.glow} hover:border-opacity-60`}
              >
                {/* Gradiente de fondo al hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  
                  {/* Header: Icono + Badge de región */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 ${colors.bg} ${colors.border} border rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <div className={`px-2.5 py-1 rounded-full border ${colors.badge} text-[10px] font-bold uppercase tracking-wider`}>
                      {config.sublabel}
                    </div>
                  </div>

                  {/* Nombre del estándar */}
                  <div className="mb-3">
                    <div className={`text-xs font-mono ${colors.text} uppercase tracking-wider mb-1`}>
                      {config.region}
                    </div>
                    <h3 className="text-xl font-bold text-[#1A2A3A] leading-tight">
                      {item.standard}
                    </h3>
                  </div>

                  {/* Descripción */}
                  <p className="text-sm text-[#7B8FA3] leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  {/* Badge de cumplimiento */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${colors.border} bg-[#F5F7FA]`}>
                    <CheckCircle2 className={`w-4 h-4 ${colors.text}`} />
                    <span className={`text-xs font-bold ${colors.text} uppercase tracking-wider`}>
                      {isEs ? 'Cumplido' : 'Compliant'}
                    </span>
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

        {/* Banner de confianza */}
        <div className="mt-12 relative bg-white border border-[#B8C5D6] rounded-2xl p-6 md:p-8 overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#27AE60]/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#27AE60]" />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-[#1A2A3A] mb-2">
                {isEs 
                  ? 'Garantía de Interoperabilidad'
                  : 'Interoperability Guarantee'}
              </h3>
              <p className="text-[#7B8FA3] leading-relaxed">
                {isEs 
                  ? 'Al cumplir con estos estándares, AeroMind garantiza la integración con cualquier sistema aeroportuario moderno (AODB, FIDS, DCS) sin necesidad de personalizaciones costosas ni vendor lock-in.'
                  : 'By complying with these standards, AeroMind guarantees integration with any modern airport system (AODB, FIDS, DCS) without the need for costly customizations or vendor lock-in.'}
              </p>
            </div>

            <div className="flex-shrink-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-[#F5F7FA] rounded-xl border border-[#B8C5D6]">
                  <div className="text-2xl font-bold text-[#27AE60] mb-1">4</div>
                  <div className="text-[10px] text-[#7B8FA3] uppercase tracking-wider">
                    {isEs ? 'Estándares' : 'Standards'}
                  </div>
                </div>
                <div className="text-center p-3 bg-[#F5F7FA] rounded-xl border border-[#B8C5D6]">
                  <div className="text-2xl font-bold text-[#4A90E2] mb-1">100%</div>
                  <div className="text-[10px] text-[#7B8FA3] uppercase tracking-wider">
                    {isEs ? 'Compatible' : 'Compatible'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Nota al pie */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[#7B8FA3] italic">
            {isEs 
              ? '* AeroMind es agnóstico al proveedor: puede coexistir con sistemas legacy mientras migra gradualmente a estándares abiertos.'
              : '* AeroMind is vendor-agnostic: it can coexist with legacy systems while gradually migrating to open standards.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;