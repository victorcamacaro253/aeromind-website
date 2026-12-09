import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/languageContext';
import { ArrowRight, Zap, Shield, Activity, Clock, Plane } from 'lucide-react';

const Hero = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#E8EDF2]">
      
      {/* ============ 1. IMAGEN DE FONDO (RECUPERADA) ============ */}
      <img
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2070&auto=format&fit=crop"
        alt="Airport Control Tower View"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        style={{ filter: 'saturate(0.7) brightness(1.1)' }}
      />

      {/* ============ 2. WHITE WASH (VELADURA BLANCA) ============ */}
      {/* Gradiente que lava la imagen de izquierda a derecha */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#E8EDF2] via-[#E8EDF2]/85 to-[#E8EDF2]/30"></div>
      
      {/* Capa superior que suaviza el tono general */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F7FA]/60 via-transparent to-[#4A90E2]/10"></div>

      {/* ============ 3. ELEMENTOS DECORATIVOS ============ */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#4A90E2]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#7BB3F0]/15 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Columna Izquierda: Contenido */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 border border-[#4A90E2]/30 text-[#4A90E2] text-xs font-mono font-semibold mb-8 tracking-wide backdrop-blur-sm shadow-sm">
              <Zap className="w-3.5 h-3.5" />
              {isEs ? 'OPTIMIZACIÓN AEROPORTUARIA DE NIVEL EMPRESARIAL' : 'ENTERPRISE-GRADE AIRPORT OPTIMIZATION'}
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1A2A3A] mb-6 leading-[1.05]">
              {isEs ? (
                <>
                  La mente inteligente que
                  <br />
                  <span className="bg-gradient-to-r from-[#4A90E2] via-[#7BB3F0] to-[#27AE60] bg-clip-text text-transparent">
                    optimiza tus puertas
                  </span>
                </>
              ) : (
                <>
                  The intelligent mind that
                  <br />
                  <span className="bg-gradient-to-r from-[#4A90E2] via-[#7BB3F0] to-[#27AE60] bg-clip-text text-transparent">
                    optimizes your gates
                  </span>
                </>
              )}
            </h1>

            <p className="text-lg md:text-xl text-[#7B8FA3] mb-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {isEs
                ? 'El sistema que asigna puertas de embarque de forma inteligente. AeroMind combina optimización avanzada e inteligencia artificial para reducir retrasos, ahorrar combustible y mejorar la experiencia de millones de pasajeros.'
                : 'The system that intelligently assigns boarding gates. AeroMind combines advanced optimization and artificial intelligence to reduce delays, save fuel, and improve the experience of millions of passengers.'}
            </p>

            {/* Badges con números + biometría */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10">
              <div className="px-4 py-2 bg-white/60 border border-[#B8C5D6] rounded-full backdrop-blur-sm">
                <span className="text-sm font-bold text-[#4A90E2]">&lt;10s</span>
                <span className="text-xs text-[#7B8FA3] ml-2">{isEs ? 'por asignación' : 'per assignment'}</span>
              </div>
              <div className="px-4 py-2 bg-white/60 border border-[#B8C5D6] rounded-full backdrop-blur-sm">
                <span className="text-sm font-bold text-[#27AE60]">94.7%</span>
                <span className="text-xs text-[#7B8FA3] ml-2">{isEs ? 'eficiencia' : 'efficiency'}</span>
              </div>
              <div className="px-4 py-2 bg-white/60 border border-[#B8C5D6] rounded-full backdrop-blur-sm">
                <span className="text-sm font-bold text-[#9B59B6]">1:1</span>
                <span className="text-xs text-[#7B8FA3] ml-2">{isEs ? 'biometría facial' : 'facial biometrics'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                to="/#features"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#4A90E2] hover:bg-[#7BB3F0] text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:shadow-[#4A90E2]/30"
              >
                {isEs ? 'Explorar el Sistema' : 'Explore the System'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/architecture"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/80 hover:bg-white text-[#1A2A3A] border border-[#B8C5D6] rounded-xl font-semibold transition-all shadow-sm hover:shadow-md backdrop-blur-sm"
              >
                {isEs ? 'Ver Arquitectura Técnica' : 'View Technical Architecture'}
              </Link>
            </div>

            {/* Badges de confianza */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg border border-[#B8C5D6] shadow-sm backdrop-blur-sm">
                <Activity className="w-4 h-4 text-[#27AE60]" />
                <span className="text-[#1A2A3A]">94.7% {isEs ? 'Eficiencia' : 'Efficiency'}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg border border-[#B8C5D6] shadow-sm backdrop-blur-sm">
                <Clock className="w-4 h-4 text-[#4A90E2]" />
                <span className="text-[#1A2A3A]">&lt;10s {isEs ? 'Optimización' : 'Optimization'}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg border border-[#B8C5D6] shadow-sm backdrop-blur-sm">
                <Shield className="w-4 h-4 text-[#F39C12]" />
                <span className="text-[#1A2A3A]">IATA / EUROCONTROL</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Mockup del Dashboard de Control */}
          <div className="relative hidden lg:block">
            {/* Glow de fondo */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#4A90E2] to-[#7BB3F0] rounded-2xl blur opacity-30"></div>
            
            <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl border border-[#B8C5D6] shadow-2xl overflow-hidden">
              {/* Barra superior del mockup */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#B8C5D6] bg-[#F5F7FA]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#27AE60] animate-pulse"></div>
                  <span className="text-xs font-mono text-[#7B8FA3]">AEROMIND CONTROL TOWER v2.0</span>
                </div>
                <span className="text-xs font-mono text-[#4A90E2] font-semibold">LIVE OPTIMIZATION</span>
              </div>
              
              {/* Contenido simulado del dashboard */}
              <div className="p-6 space-y-4">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#F5F7FA] rounded-xl p-3 border border-[#B8C5D6] text-center">
                    <div className="text-[10px] text-[#7B8FA3] uppercase mb-1">{isEs ? 'Vuelos Asignados' : 'Flights Assigned'}</div>
                    <div className="text-2xl font-bold text-[#1A2A3A]">76<span className="text-sm text-[#7B8FA3]">/76</span></div>
                  </div>
                  <div className="bg-[#F5F7FA] rounded-xl p-3 border border-[#B8C5D6] text-center">
                    <div className="text-[10px] text-[#7B8FA3] uppercase mb-1">{isEs ? 'Eficiencia Terminal' : 'Terminal Efficiency'}</div>
                    <div className="text-2xl font-bold text-[#27AE60]">94.7<span className="text-sm text-[#7B8FA3]">%</span></div>
                  </div>
                  <div className="bg-[#F5F7FA] rounded-xl p-3 border border-[#B8C5D6] text-center">
                    <div className="text-[10px] text-[#7B8FA3] uppercase mb-1">{isEs ? 'Tiempo de Cálculo' : 'Compute Time'}</div>
                    <div className="text-2xl font-bold text-[#4A90E2]">9.8<span className="text-sm text-[#7B8FA3]">s</span></div>
                  </div>
                </div>

                {/* Simulated Map / Timeline */}
                <div className="relative bg-[#F5F7FA] rounded-xl border border-[#B8C5D6] p-4 h-40 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(74,144,226,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(74,144,226,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                  <div className="text-center z-10">
                    <div className="text-4xl mb-2">✈️ 🏢</div>
                    <div className="text-xs font-mono text-[#4A90E2] font-semibold">AA1234 → GATE A4 (Optimized)</div>
                    <div className="text-[10px] text-[#7B8FA3] mt-1">Taxi Time: 9.8 min | Risk: LOW</div>
                  </div>
                  
                  {/* Avión animado */}
                  <div className="absolute top-8 left-8 animate-pulse">
                    <Plane className="w-6 h-6 text-[#4A90E2] transform -rotate-45" />
                  </div>
                  <div className="absolute bottom-8 right-8">
                    <div className="w-3 h-3 rounded-full bg-[#27AE60] animate-ping"></div>
                  </div>
                </div>

                {/* Mini timeline */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[#E8EDF2] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#4A90E2] to-[#27AE60] rounded-full" style={{ width: '73%' }}></div>
                  </div>
                  <span className="text-xs font-mono text-[#7B8FA3]">73%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;