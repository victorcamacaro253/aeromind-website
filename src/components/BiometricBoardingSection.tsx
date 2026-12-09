import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import { 
  ScanFace,
  Shield,
  Lock,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Fingerprint,
  Eye,
  Clock,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const BiometricBoardingSection = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.aeroMind?.[language] || texts?.aeroMind?.es || {};
  const isEs = language === 'es';

  return (
    <section className="relative py-24 md:py-32 bg-[#E8EDF2] overflow-hidden">
      {/* Fondos decorativos */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#27AE60]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-[#4A90E2]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,42,58,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(26,42,58,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#27AE60]/30 text-[#27AE60] text-xs font-mono font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <Fingerprint className="w-3 h-3" />
            {isEs ? 'EMBARQUE BIOMÉTRICO' : 'BIOMETRIC BOARDING'}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1A2A3A] mb-4 tracking-tight">
            {isEs ? 'Verificación Facial en <1 Segundo' : 'Facial Verification in <1 Second'}
          </h2>
          <p className="text-lg text-[#7B8FA3]">
            {isEs 
              ? 'Embarque sin fricciones con privacidad por diseño. Galerías aisladas por vuelo, procesadas en RAM y destruidas post-vuelo.'
              : 'Frictionless boarding with privacy by design. Flight-isolated galleries, processed in RAM, and destroyed post-flight.'}
          </p>
        </div>

        {/* PIPELINE VISUAL DEL PROCESO BIOMÉTRICO */}
        <div className="mb-16">
          <div className="relative bg-white border border-[#B8C5D6] rounded-3xl p-8 md:p-10 overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#27AE60]/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-[#1A2A3A] mb-8 text-center">
                {isEs ? 'Pipeline de Verificación 1:1' : '1:1 Verification Pipeline'}
              </h3>

              {/* Pasos del pipeline */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  {
                    icon: ScanFace,
                    title: isEs ? '1. Detección' : '1. Detection',
                    desc: isEs ? 'RetinaFace detecta el rostro en la imagen' : 'RetinaFace detects the face in the image',
                    color: 'blue',
                    metric: '<50ms'
                  },
                  {
                    icon: Fingerprint,
                    title: isEs ? '2. Embedding' : '2. Embedding',
                    desc: isEs ? 'ArcFace genera vector de 512 dimensiones' : 'ArcFace generates 512-dimensional vector',
                    color: 'purple',
                    metric: '512D'
                  },
                  {
                    icon: Eye,
                    title: isEs ? '3. Matching' : '3. Matching',
                    desc: isEs ? 'Comparación con galería del vuelo' : 'Comparison with flight gallery',
                    color: 'lightblue',
                    metric: '<100ms'
                  },
                  {
                    icon: CheckCircle2,
                    title: isEs ? '4. Verificación' : '4. Verification',
                    desc: isEs ? 'Decisión: VERIFICADO o RECHAZADO' : 'Decision: VERIFIED or REJECTED',
                    color: 'green',
                    metric: '<1s total'
                  }
                ].map((step, idx) => {
                  const Icon = step.icon;
                  const colorMap: Record<string, { bg: string; border: string; text: string; hex: string }> = {
                    blue: { bg: 'bg-[#4A90E2]/10', border: 'border-[#4A90E2]/20', text: 'text-[#4A90E2]', hex: '#4A90E2' },
                    purple: { bg: 'bg-[#9B59B6]/10', border: 'border-[#9B59B6]/20', text: 'text-[#9B59B6]', hex: '#9B59B6' },
                    lightblue: { bg: 'bg-[#7BB3F0]/10', border: 'border-[#7BB3F0]/20', text: 'text-[#7BB3F0]', hex: '#7BB3F0' },
                    green: { bg: 'bg-[#27AE60]/10', border: 'border-[#27AE60]/20', text: 'text-[#27AE60]', hex: '#27AE60' }
                  };
                  const colors = colorMap[step.color];

                  return (
                    <div key={idx} className="relative">
                      <div className={`bg-[#F5F7FA] border ${colors.border} rounded-2xl p-5 h-full`}>
                        <div className={`w-12 h-12 ${colors.bg} ${colors.border} border rounded-xl flex items-center justify-center mb-4`}>
                          <Icon className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <h4 className="text-base font-bold text-[#1A2A3A] mb-2">{step.title}</h4>
                        <p className="text-sm text-[#7B8FA3] leading-relaxed mb-3">{step.desc}</p>
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${colors.bg} border ${colors.border}`}>
                          <span className={`text-xs font-bold ${colors.text}`}>{step.metric}</span>
                        </div>
                      </div>

                      {/* Flecha entre pasos (solo desktop) */}
                      {idx < 3 && (
                        <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                          <ArrowRight className="w-6 h-6 text-[#B8C5D6]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* MÉTRICAS DE SEGURIDAD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* FAR */}
          <div className="group relative bg-gradient-to-br from-[#27AE60]/10 to-white border border-[#27AE60]/20 rounded-3xl p-6 overflow-hidden hover:border-[#27AE60]/40 transition-all duration-500 shadow-sm">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#27AE60]/10 rounded-full blur-3xl group-hover:bg-[#27AE60]/20 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-[#27AE60]" />
                <span className="text-xs font-mono text-[#27AE60] uppercase tracking-wider">
                  {isEs ? 'Falsa Aceptación' : 'False Acceptance'}
                </span>
              </div>
              <div className="text-5xl font-bold text-[#27AE60] mb-2">0%</div>
              <div className="text-sm text-[#7B8FA3] mb-3">FAR (False Acceptance Rate)</div>
              <p className="text-xs text-[#7B8FA3] leading-relaxed">
                {isEs 
                  ? 'Cero falsas aceptaciones en 50 pruebas. Seguridad máxima.'
                  : 'Zero false acceptances in 50 tests. Maximum security.'}
              </p>
            </div>
          </div>

          {/* FRR */}
          <div className="group relative bg-gradient-to-br from-[#4A90E2]/10 to-white border border-[#4A90E2]/20 rounded-3xl p-6 overflow-hidden hover:border-[#4A90E2]/40 transition-all duration-500 shadow-sm">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#4A90E2]/10 rounded-full blur-3xl group-hover:bg-[#4A90E2]/20 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-6 h-6 text-[#4A90E2]" />
                <span className="text-xs font-mono text-[#4A90E2] uppercase tracking-wider">
                  {isEs ? 'Falso Rechazo' : 'False Rejection'}
                </span>
              </div>
              <div className="text-5xl font-bold text-[#4A90E2] mb-2">&lt;5%</div>
              <div className="text-sm text-[#7B8FA3] mb-3">FRR (False Rejection Rate)</div>
              <p className="text-xs text-[#7B8FA3] leading-relaxed">
                {isEs 
                  ? 'Menos de 5 falsos rechazos por cada 100 pasajeros.'
                  : 'Less than 5 false rejections per 100 passengers.'}
              </p>
            </div>
          </div>

          {/* Velocidad */}
          <div className="group relative bg-gradient-to-br from-[#9B59B6]/10 to-white border border-[#9B59B6]/20 rounded-3xl p-6 overflow-hidden hover:border-[#9B59B6]/40 transition-all duration-500 shadow-sm">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#9B59B6]/10 rounded-full blur-3xl group-hover:bg-[#9B59B6]/20 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-[#9B59B6]" />
                <span className="text-xs font-mono text-[#9B59B6] uppercase tracking-wider">
                  {isEs ? 'Velocidad' : 'Speed'}
                </span>
              </div>
              <div className="text-5xl font-bold text-[#9B59B6] mb-2">&lt;1s</div>
              <div className="text-sm text-[#7B8FA3] mb-3">
                {isEs ? 'Por pasajero' : 'Per passenger'}
              </div>
              <p className="text-xs text-[#7B8FA3] leading-relaxed">
                {isEs 
                  ? '10x más rápido que verificación manual (15-30s).'
                  : '10x faster than manual verification (15-30s).'}
              </p>
            </div>
          </div>
        </div>

        {/* PRIVACIDAD POR DISEÑO */}
        <div className="relative bg-white border border-[#B8C5D6] rounded-3xl p-8 md:p-10 overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#4A90E2]/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-[#4A90E2]" />
              <h3 className="text-xl font-bold text-[#1A2A3A]">
                {isEs ? 'Privacidad por Diseño (GDPR Compliant)' : 'Privacy by Design (GDPR Compliant)'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Galerías aisladas */}
              <div className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#4A90E2]/10 border border-[#4A90E2]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-[#4A90E2]" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A2A3A] mb-1">
                      {isEs ? 'Galerías Aisladas por Vuelo' : 'Flight-Isolated Galleries'}
                    </h4>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed">
                      {isEs 
                        ? 'Cada vuelo tiene su propia galería de rostros. No hay base de datos central que pueda ser comprometida.'
                        : 'Each flight has its own face gallery. No central database that could be compromised.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Procesamiento en RAM */}
              <div className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#9B59B6]/10 border border-[#9B59B6]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-[#9B59B6]" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A2A3A] mb-1">
                      {isEs ? 'Procesamiento en RAM' : 'In-RAM Processing'}
                    </h4>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed">
                      {isEs 
                        ? 'Los embeddings faciales se procesan en memoria, nunca se escriben en disco. Velocidad + seguridad.'
                        : 'Facial embeddings are processed in memory, never written to disk. Speed + security.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Destrucción post-vuelo */}
              <div className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <XCircle className="w-5 h-5 text-[#27AE60]" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A2A3A] mb-1">
                      {isEs ? 'Destrucción Automática Post-Vuelo' : 'Automatic Post-Flight Destruction'}
                    </h4>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed">
                      {isEs 
                        ? 'Cuando el vuelo finaliza, la galería se elimina automáticamente. Cero datos biométricos persistentes.'
                        : 'When the flight ends, the gallery is automatically deleted. Zero persistent biometric data.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Edge computing */}
              <div className="bg-[#F5F7FA] border border-[#B8C5D6] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#7BB3F0]/10 border border-[#7BB3F0]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-[#7BB3F0]" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A2A3A] mb-1">
                      {isEs ? 'Edge Computing (Sin Nube)' : 'Edge Computing (No Cloud)'}
                    </h4>
                    <p className="text-sm text-[#7B8FA3] leading-relaxed">
                      {isEs 
                        ? 'Todo el procesamiento ocurre en el borde (Jetson Nano). Los datos biométricos nunca salen del aeropuerto.'
                        : 'All processing happens at the edge (Jetson Nano). Biometric data never leaves the airport.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COMPARACIÓN CON MÉTODOS TRADICIONALES */}
        <div className="mt-16 bg-white border border-[#B8C5D6] rounded-3xl p-8 md:p-10 overflow-hidden shadow-sm">
          <h3 className="text-xl font-bold text-[#1A2A3A] mb-6 text-center">
            {isEs ? 'Biometría vs. Métodos Tradicionales' : 'Biometrics vs. Traditional Methods'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Método tradicional */}
            <div className="bg-[#E74C3C]/5 border border-[#E74C3C]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-[#E74C3C]" />
                <h4 className="text-base font-bold text-[#E74C3C]">
                  {isEs ? 'Verificación Manual' : 'Manual Verification'}
                </h4>
              </div>
              <ul className="space-y-3">
                {[
                  isEs ? '15-30 segundos por pasajero' : '15-30 seconds per passenger',
                  isEs ? 'Requiere documentos físicos' : 'Requires physical documents',
                  isEs ? 'Vulnerable a fraude' : 'Vulnerable to fraud',
                  isEs ? 'Colas largas en horas pico' : 'Long queues during peak hours'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-[#E74C3C] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1A2A3A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AeroMind Biometría */}
            <div className="bg-[#27AE60]/10 border border-[#27AE60]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-[#27AE60]" />
                <h4 className="text-base font-bold text-[#27AE60]">
                  AeroMind {isEs ? 'Biometría' : 'Biometrics'}
                </h4>
              </div>
              <ul className="space-y-3">
                {[
                  isEs ? '<1 segundo por pasajero' : '<1 second per passenger',
                  isEs ? 'Sin documentos físicos necesarios' : 'No physical documents needed',
                  isEs ? 'FAR 0% (seguridad máxima)' : '0% FAR (maximum security)',
                  isEs ? 'Flujo continuo sin cuellos de botella' : 'Continuous flow without bottlenecks'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#27AE60] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1A2A3A] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#7B8FA3] mb-4">
            {isEs 
              ? '¿Listo para eliminar las colas de embarque?'
              : 'Ready to eliminate boarding queues?'}
          </p>
          <a 
            href="#cta"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#27AE60] hover:bg-[#27AE60]/90 text-white rounded-xl font-semibold transition-all hover:shadow-[0_0_40px_-10px_rgba(39,174,96,0.6)] group"
          >
            {isEs ? 'Implementar Biometría' : 'Implement Biometrics'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default BiometricBoardingSection;