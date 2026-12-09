import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  Users,
  Clock,
  Plane,
  Heart,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Coffee,
  Briefcase
} from 'lucide-react';

const HumanImpactSection = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';

  // Escenarios humanos (sin tecnicismos)
  const scenarios = [
    {
      icon: Users,
      emoji: '🏃‍♂️',
      color: 'primary',
      title: isEs 
        ? 'El pasajero que corre por su conexión' 
        : 'The passenger running for their connection',
      before: isEs
        ? 'María aterriza en la Terminal B, pero su siguiente vuelo sale de la Terminal A. Tiene 35 minutos. Corre con su equipaje, pierde el aliento, y llega justo a tiempo... o no. Cada día, miles de pasajeros viven esta escena por asignaciones de puertas mal planificadas.'
        : 'María lands at Terminal B, but her next flight departs from Terminal A. She has 35 minutes. She runs with her luggage, out of breath, and arrives just in time... or not. Every day, thousands of passengers live this scene due to poorly planned gate assignments.',
      after: isEs
        ? 'Con AeroMind, María tiene el 94.7% de probabilidad de que su vuelo de conexión esté en la misma terminal. Menos carreras, menos estrés, menos conexiones perdidas. Ella llega tranquila a su puerta, se toma un café, y aborda sin prisa.'
        : 'With AeroMind, María has a 94.7% probability that her connecting flight is at the same terminal. Less running, less stress, fewer missed connections. She arrives calmly at her gate, grabs a coffee, and boards without rushing.',
      impact: isEs ? '+2 horas de tranquilidad al día para millones de pasajeros' : '+2 hours of peace of mind daily for millions of passengers'
    },
    {
      icon: Briefcase,
      emoji: '😰',
      color: 'warning',
      title: isEs 
        ? 'El operador de torre bajo presión' 
        : 'The tower operator under pressure',
      before: isEs
        ? 'Son las 6:47 AM. La Terminal A cierra inesperadamente por una fuga de combustible. Carlos, el operador, tiene 40+ vuelos sin puerta. Llama a colegas, revisa hojas de cálculo, toma decisiones a ciegas. En una hora, el caos se ha extendido a todo el aeropuerto.'
        : 'It\'s 6:47 AM. Terminal A closes unexpectedly due to a fuel leak. Carlos, the operator, has 40+ flights without a gate. He calls colleagues, reviews spreadsheets, makes blind decisions. Within an hour, chaos has spread across the entire airport.',
      after: isEs
        ? 'Con AeroMind, Carlos hace clic en un botón. En 10 segundos, el sistema reasigna los 72 vuelos afectados, muestra exactamente qué pasó, y le da un plan claro. Carlos respira, toma su café, y el aeropuerto sigue operando como si nada.'
        : 'With AeroMind, Carlos clicks a button. In 10 seconds, the system reassigns the 72 affected flights, shows exactly what happened, and gives him a clear plan. Carlos breathes, grabs his coffee, and the airport keeps operating as if nothing happened.',
      impact: isEs ? 'De 60 minutos de caos a 10 segundos de control' : 'From 60 minutes of chaos to 10 seconds of control'
    },
    {
      icon: Plane,
      emoji: '⛽',
      title: isEs 
        ? 'El piloto esperando en la pista' 
        : 'The pilot waiting on the runway',
      color: 'primary',
      before: isEs
        ? 'El vuelo AA-1234 acaba de aterrizar, pero su puerta está al otro lado del aeropuerto. El piloto da vueltas 15 minutos extra, quemando 800 litros de combustible. Los pasajeros esperan. La aerolínea paga. El planeta sufre. Esto pasa cientos de veces al día.'
        : 'Flight AA-1234 just landed, but its gate is on the other side of the airport. The pilot circles for 15 extra minutes, burning 800 liters of fuel. Passengers wait. The airline pays. The planet suffers. This happens hundreds of times a day.',
      after: isEs
        ? 'Con AeroMind, el sistema asigna la puerta más cercana a la pista de aterrizaje. El piloto llega en 9.8 minutos en promedio. Se ahorran 10 minutos por vuelo, 775 minutos al día, y toneladas de CO₂ cada año. Menos combustible, menos emisiones, más eficiencia.'
        : 'With AeroMind, the system assigns the gate closest to the landing runway. The pilot arrives in 9.8 minutes on average. 10 minutes are saved per flight, 775 minutes per day, and tons of CO₂ each year. Less fuel, fewer emissions, more efficiency.',
      impact: isEs ? '~$15,500 USD ahorrados al día en combustible' : '~$15,500 USD saved daily in fuel'
    },
    {
      icon: Heart,
      emoji: '🛂',
      color: 'success',
      title: isEs 
        ? 'La familia en la puerta de embarque' 
        : 'The family at the boarding gate',
      before: isEs
        ? 'Ana viaja con sus dos hijos. Llega a la puerta de embarque 40 minutos antes. Hay una cola enorme. Cada pasajero tarda 30 segundos mostrando pasaporte y boleto. Cuando llega su turno, los anuncios de "última llamada" ya empezaron. El estrés arruina el inicio de sus vacaciones.'
        : 'Ana travels with her two kids. She arrives at the boarding gate 40 minutes early. There\'s a huge line. Each passenger takes 30 seconds showing passport and ticket. By the time it\'s her turn, "final boarding" announcements have already started. The stress ruins the start of her vacation.',
      after: isEs
        ? 'Con AeroMind, Ana pasa por la puerta biométrica en menos de 1 segundo. Sin documentos, sin colas, sin estrés. Sus hijos ni se dan cuenta de que están "embarcando". Llegan al avión relajados, y las vacaciones empiezan con una sonrisa.'
        : 'With AeroMind, Ana passes through the biometric gate in less than 1 second. No documents, no lines, no stress. Her kids don\'t even realize they\'re "boarding." They arrive at the plane relaxed, and the vacation starts with a smile.',
      impact: isEs ? '10x más rápido que el embarque tradicional' : '10x faster than traditional boarding'
    }
  ];

  const colorMap: Record<string, { 
    bg: string; border: string; text: string; gradient: string; 
    beforeBg: string; afterBg: string
  }> = {
    primary: {
      bg: 'bg-[#4A90E2]/10',
      border: 'border-[#4A90E2]/20',
      text: 'text-[#4A90E2]',
      gradient: 'from-[#4A90E2]/10 to-transparent',
      beforeBg: 'bg-[#E74C3C]/5 border-[#E74C3C]/20',
      afterBg: 'bg-[#27AE60]/10 border-[#27AE60]/20'
    },
    warning: {
      bg: 'bg-[#F39C12]/10',
      border: 'border-[#F39C12]/20',
      text: 'text-[#F39C12]',
      gradient: 'from-[#F39C12]/10 to-transparent',
      beforeBg: 'bg-[#E74C3C]/5 border-[#E74C3C]/20',
      afterBg: 'bg-[#27AE60]/10 border-[#27AE60]/20'
    },
    success: {
      bg: 'bg-[#27AE60]/10',
      border: 'border-[#27AE60]/20',
      text: 'text-[#27AE60]',
      gradient: 'from-[#27AE60]/10 to-transparent',
      beforeBg: 'bg-[#E74C3C]/5 border-[#E74C3C]/20',
      afterBg: 'bg-[#27AE60]/10 border-[#27AE60]/20'
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#7BB3F0]/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado emocional */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#F39C12]/30 text-[#F39C12] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Heart className="w-3 h-3" />
            {isEs ? 'IMPACTO HUMANO' : 'HUMAN IMPACT'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-6 tracking-tight leading-tight">
            {isEs ? (
              <>
                Detrás de cada número,
                <br />
                <span className="bg-gradient-to-r from-[#F39C12] via-[#4A90E2] to-[#27AE60] bg-clip-text text-transparent">
                  hay una persona real
                </span>
              </>
            ) : (
              <>
                Behind every number,
                <br />
                <span className="bg-gradient-to-r from-[#F39C12] via-[#4A90E2] to-[#27AE60] bg-clip-text text-transparent">
                  there's a real person
                </span>
              </>
            )}
          </h2>
          <p className="text-lg text-[#7B8FA3] leading-relaxed">
            {isEs 
              ? 'AeroMind no solo optimiza puertas. Transforma la experiencia de millones de pasajeros, operadores y pilotos cada día.'
              : 'AeroMind doesn\'t just optimize gates. It transforms the experience of millions of passengers, operators, and pilots every day.'}
          </p>
        </div>

        {/* Escenarios humanos */}
        <div className="space-y-8">
          {scenarios.map((scenario, idx) => {
            const Icon = scenario.icon;
            const colors = colorMap[scenario.color];

            return (
              <div
                key={idx}
                className={`group relative bg-white border ${colors.border} rounded-3xl p-6 md:p-10 overflow-hidden transition-all duration-500 hover:border-opacity-60 hover:shadow-xl shadow-sm`}
              >
                {/* Gradiente de fondo al hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  
                  {/* Header del escenario */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="text-5xl flex-shrink-0">{scenario.emoji}</div>
                    <div className="flex-1">
                      <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full ${colors.bg} border ${colors.border} mb-3`}>
                        <Icon className={`w-3.5 h-3.5 ${colors.text}`} />
                        <span className={`text-[10px] font-bold ${colors.text} uppercase tracking-wider`}>
                          {isEs ? `Historia ${idx + 1}` : `Story ${idx + 1}`}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-[#1A2A3A] leading-tight">
                        {scenario.title}
                      </h3>
                    </div>
                  </div>

                  {/* Grid de "Antes" vs "Después" */}
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    
                    {/* ANTES (Problema) */}
                    <div className={`relative ${colors.beforeBg} rounded-2xl p-5`}>
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-4 h-4 text-[#E74C3C]" />
                        <span className="text-xs font-bold text-[#E74C3C] uppercase tracking-wider">
                          {isEs ? 'Sin AeroMind' : 'Without AeroMind'}
                        </span>
                      </div>
                      <p className="text-sm text-[#1A2A3A]/80 leading-relaxed">
                        {scenario.before}
                      </p>
                    </div>

                    {/* DESPUÉS (Solución) */}
                    <div className={`relative ${colors.afterBg} rounded-2xl p-5`}>
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-4 h-4 text-[#27AE60]" />
                        <span className="text-xs font-bold text-[#27AE60] uppercase tracking-wider">
                          {isEs ? 'Con AeroMind' : 'With AeroMind'}
                        </span>
                      </div>
                      <p className="text-sm text-[#1A2A3A] leading-relaxed">
                        {scenario.after}
                      </p>
                    </div>
                  </div>

                  {/* Impacto destacado */}
                  <div className={`flex items-center gap-3 p-4 ${colors.bg} border ${colors.border} rounded-xl`}>
                    <Sparkles className={`w-5 h-5 ${colors.text} flex-shrink-0`} />
                    <span className={`text-sm font-semibold ${colors.text}`}>
                      {scenario.impact}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cierre emocional */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-white backdrop-blur-xl border border-[#B8C5D6] rounded-3xl max-w-2xl shadow-lg">
            <Coffee className="w-10 h-10 text-[#F39C12]" />
            <h3 className="text-xl md:text-2xl font-bold text-[#1A2A3A]">
              {isEs 
                ? 'Al final del día, se trata de esto:'
                : 'At the end of the day, it comes down to this:'}
            </h3>
            <p className="text-[#7B8FA3] leading-relaxed text-center">
              {isEs 
                ? 'Menos estrés para los pasajeros. Menos presión para los operadores. Menos combustible quemado. Menos emisiones. Más tiempo para lo que realmente importa: llegar a donde necesitas, de la mejor manera posible.'
                : 'Less stress for passengers. Less pressure for operators. Less fuel burned. Fewer emissions. More time for what really matters: getting where you need to go, in the best way possible.'}
            </p>
            <a 
              href="#system-pillars"
              className="inline-flex items-center gap-2 text-[#4A90E2] hover:text-[#7BB3F0] font-semibold transition-colors group mt-2"
            >
              {isEs ? 'Descubre cómo lo hacemos posible' : 'Discover how we make it possible'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HumanImpactSection;