import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/languageContext';
import {
  Plane,
  Activity,
  Users,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Map as MapIcon,
  BarChart3,
  Gauge,
  Building2,
  ArrowRight,
  FlaskConical,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  Terminal,
  Zap,
  Target,
  Shield,
  Sparkles,
  Eye
} from 'lucide-react';

const Dashboard = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState<'map' | 'analytics' | 'flights'>('map');
  const [selectedGate, setSelectedGate] = useState<string | null>(null);

  // Actualizar hora en tiempo real
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // ============ DATOS DEL AEROPUERTO ============
  const gates = [
    { id: 'A1', terminal: 'A', size: 'large', status: 'occupied', flight: 'AA-1234', airline: 'American', eta: '14:32', passengers: 180 },
    { id: 'A2', terminal: 'A', size: 'large', status: 'occupied', flight: 'AA-2456', airline: 'American', eta: '14:45', passengers: 156 },
    { id: 'A3', terminal: 'A', size: 'medium', status: 'available', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'A4', terminal: 'A', size: 'medium', status: 'occupied', flight: 'AA-3789', airline: 'American', eta: '15:10', passengers: 142 },
    { id: 'A5', terminal: 'A', size: 'medium', status: 'maintenance', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'A6', terminal: 'A', size: 'medium', status: 'occupied', flight: 'AA-4512', airline: 'American', eta: '15:25', passengers: 165 },
    { id: 'A7', terminal: 'A', size: 'small', status: 'available', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'A8', terminal: 'A', size: 'small', status: 'occupied', flight: 'AA-5678', airline: 'American', eta: '15:40', passengers: 138 },
    { id: 'B1', terminal: 'B', size: 'large', status: 'occupied', flight: 'DL-1567', airline: 'Delta', eta: '14:38', passengers: 178 },
    { id: 'B2', terminal: 'B', size: 'medium', status: 'occupied', flight: 'UA-2890', airline: 'United', eta: '14:52', passengers: 195 },
    { id: 'B3', terminal: 'B', size: 'medium', status: 'available', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'B4', terminal: 'B', size: 'medium', status: 'occupied', flight: 'DL-3421', airline: 'Delta', eta: '15:05', passengers: 143 },
    { id: 'C1', terminal: 'C', size: 'medium', status: 'occupied', flight: 'WN-4567', airline: 'Southwest', eta: '14:55', passengers: 143 },
    { id: 'C2', terminal: 'C', size: 'medium', status: 'available', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'C3', terminal: 'C', size: 'small', status: 'occupied', flight: 'B6-5789', airline: 'JetBlue', eta: '15:15', passengers: 162 },
    { id: 'C4', terminal: 'C', size: 'small', status: 'occupied', flight: 'NK-6789', airline: 'Spirit', eta: '15:30', passengers: 189 },
    { id: 'R1', terminal: 'REMOTE', size: 'large', status: 'occupied', flight: 'AA-7890', airline: 'American', eta: '15:45', passengers: 210 },
    { id: 'R2', terminal: 'REMOTE', size: 'large', status: 'available', flight: null, airline: null, eta: null, passengers: 0 },
    { id: 'R3', terminal: 'REMOTE', size: 'large', status: 'available', flight: null, airline: null, eta: null, passengers: 0 }
  ];

  const aircraft = [
    { id: 1, flight: 'AA-1234', from: 'runway-1', to: 'A1', progress: 0.7, airline: 'American', color: '#4A90E2' },
    { id: 2, flight: 'DL-1567', from: 'runway-2', to: 'B1', progress: 0.4, airline: 'Delta', color: '#E74C3C' },
    { id: 3, flight: 'UA-2890', from: 'runway-1', to: 'B2', progress: 0.9, airline: 'United', color: '#7F8C8D' },
    { id: 4, flight: 'WN-4567', from: 'runway-2', to: 'C1', progress: 0.6, airline: 'Southwest', color: '#F39C12' },
    { id: 5, flight: 'B6-5789', from: 'runway-1', to: 'C3', progress: 0.2, airline: 'JetBlue', color: '#3498DB' }
  ];

  const kpis = [
    { icon: Plane, label: isEs ? 'Vuelos Activos' : 'Active Flights', value: 76, delta: '+12', color: 'primary', trend: 'up' },
    { icon: Users, label: isEs ? 'Pasajeros' : 'Passengers', value: 12847, delta: '+8.2%', color: 'success', trend: 'up' },
    { icon: Target, label: isEs ? 'Eficiencia' : 'Efficiency', value: 94.7, suffix: '%', delta: '+2.3%', color: 'primary', trend: 'up' },
    { icon: Building2, label: isEs ? 'Puertas Usadas' : 'Gates Used', value: 16, suffix: '/22', delta: '73%', color: 'secondary', trend: 'neutral' },
    { icon: Clock, label: isEs ? 'Taxi Time' : 'Taxi Time', value: 9.8, suffix: 'min', delta: '-10.2min', color: 'warning', trend: 'down' },
    { icon: DollarSign, label: isEs ? 'Ahorro Hoy' : 'Savings Today', value: 15500, prefix: '$', delta: '+$2.3K', color: 'success', trend: 'up' }
  ];

  const airlines = [
    { name: 'American', code: 'AA', flights: 28, efficiency: 96.2, passengers: 4820, color: '#4A90E2' },
    { name: 'Delta', code: 'DL', flights: 18, efficiency: 94.8, passengers: 3150, color: '#E74C3C' },
    { name: 'United', code: 'UA', flights: 14, efficiency: 93.5, passengers: 2450, color: '#7F8C8D' },
    { name: 'Southwest', code: 'WN', flights: 10, efficiency: 95.1, passengers: 1430, color: '#F39C12' },
    { name: 'JetBlue', code: 'B6', flights: 4, efficiency: 92.8, passengers: 650, color: '#3498DB' },
    { name: 'Spirit', code: 'NK', flights: 2, efficiency: 91.4, passengers: 347, color: '#9B59B6' }
  ];

  const timeline = Array.from({ length: 12 }, (_, i) => {
    const hour = 8 + i;
    const occupancy = Math.floor(40 + Math.sin(i / 2) * 30 + Math.random() * 20);
    return { hour: `${hour}:00`, occupancy: Math.min(100, occupancy) };
  });

  // ============ NUEVA PALETA DE COLORES ============
  const colorMap: Record<string, { bg: string; border: string; text: string; hover: string }> = {
    primary: { 
      bg: 'bg-[#4A90E2]/10', 
      border: 'border-[#4A90E2]/30', 
      text: 'text-[#4A90E2]',
      hover: 'hover:bg-[#4A90E2]/20'
    },
    success: { 
      bg: 'bg-[#27AE60]/10', 
      border: 'border-[#27AE60]/30', 
      text: 'text-[#27AE60]',
      hover: 'hover:bg-[#27AE60]/20'
    },
    warning: { 
      bg: 'bg-[#F39C12]/10', 
      border: 'border-[#F39C12]/30', 
      text: 'text-[#F39C12]',
      hover: 'hover:bg-[#F39C12]/20'
    },
    secondary: { 
      bg: 'bg-[#7B8FA3]/10', 
      border: 'border-[#7B8FA3]/30', 
      text: 'text-[#7B8FA3]',
      hover: 'hover:bg-[#7B8FA3]/20'
    }
  };

  const gateStatusColors = {
    available: { bg: 'bg-[#27AE60]/20', border: 'border-[#27AE60]/40', text: 'text-[#27AE60]', label: isEs ? 'Libre' : 'Available' },
    occupied: { bg: 'bg-[#4A90E2]/20', border: 'border-[#4A90E2]/40', text: 'text-[#4A90E2]', label: isEs ? 'Ocupada' : 'Occupied' },
    maintenance: { bg: 'bg-[#F39C12]/20', border: 'border-[#F39C12]/40', text: 'text-[#F39C12]', label: isEs ? 'Mantenimiento' : 'Maintenance' }
  };

  return (
    // ============ FONDO CLARO ============
    <div className="min-h-screen bg-[#E8EDF2] text-[#1A2A3A]">

      {/* ============ HERO ============ */}
      <section className="relative pt-32 pb-12 overflow-hidden bg-gradient-to-br from-[#7B8FA3] to-[#4A90E2]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-mono font-semibold mb-4">
                <FlaskConical className="w-3 h-3" />
                {isEs ? 'CONTROL TOWER DASHBOARD' : 'CONTROL TOWER DASHBOARD'}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                {isEs ? 'Torre de Control Digital' : 'Digital Control Tower'}
              </h1>
              <p className="text-lg text-white/90 max-w-2xl">
                {isEs
                  ? 'Visualización en tiempo real de la operación aeroportuaria. Monitorea vuelos, puertas, pasajeros y métricas clave desde una única interfaz.'
                  : 'Real-time visualization of airport operations. Monitor flights, gates, passengers, and key metrics from a single interface.'}
              </p>
            </div>

            {/* Reloj en vivo */}
            <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-4 md:p-5">
              <div className="text-xs font-mono text-white/80 uppercase tracking-wider mb-1">
                {isEs ? 'Hora Local' : 'Local Time'}
              </div>
              <div className="text-3xl font-bold text-white font-mono">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-xs text-white/80 mt-1">
                DFW · {currentTime.toLocaleDateString(isEs ? 'es-ES' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>

          {/* Badge de simulación */}
          <div className="mt-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F39C12]/20 backdrop-blur-sm border border-[#F39C12]/40 rounded-full">
              <FlaskConical className="w-4 h-4 text-[#F39C12]" />
              <span className="text-xs font-mono font-bold text-[#F39C12] uppercase tracking-wider">
                {isEs ? '⚠ Dashboard Demo · Datos simulados en tiempo real' : '⚠ Demo Dashboard · Real-time simulated data'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ KPIs PRINCIPALES ============ */}
      <section className="py-8 bg-[#E8EDF2] relative -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {kpis.map((kpi, idx) => {
              const Icon = kpi.icon;
              const colors = colorMap[kpi.color];
              const TrendIcon = kpi.trend === 'up' ? TrendingUp : kpi.trend === 'down' ? TrendingDown : Activity;

              return (
                <div key={idx} className={`group relative bg-white border ${colors.border} rounded-2xl p-4 hover:border-opacity-60 transition-all duration-300 shadow-sm hover:shadow-md`}>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                    <div className={`flex items-center gap-1 text-[10px] font-mono ${colors.text}`}>
                      <TrendIcon className="w-3 h-3" />
                      <span>{kpi.delta}</span>
                    </div>
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${colors.text} font-mono leading-none mb-1`}>
                    {kpi.prefix || ''}{kpi.value.toLocaleString()}{kpi.suffix || ''}
                  </div>
                  <div className="text-[10px] text-[#7B8FA3] uppercase tracking-wider">
                    {kpi.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TABS ============ */}
      <section className="py-4 bg-white border-b border-[#B8C5D6] sticky top-20 z-30 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2">
            {[
              { id: 'map', label: isEs ? 'Mapa del Aeropuerto' : 'Airport Map', icon: MapIcon },
              { id: 'analytics', label: isEs ? 'Analíticas' : 'Analytics', icon: BarChart3 },
              { id: 'flights', label: isEs ? 'Vuelos' : 'Flights', icon: Plane }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#4A90E2] text-white shadow-md'
                      : 'text-[#7B8FA3] hover:text-[#1A2A3A] hover:bg-[#E8EDF2] border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ CONTENIDO PRINCIPAL ============ */}
      <section className="py-8 bg-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* TAB: MAPA */}
          {activeTab === 'map' && (
            <div className="grid lg:grid-cols-3 gap-6">

              {/* Mapa del aeropuerto */}
              <div className="lg:col-span-2 bg-white border border-[#B8C5D6] rounded-2xl p-6 relative overflow-hidden shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-[#4A90E2]" />
                    <h3 className="text-lg font-bold text-[#1A2A3A]">
                      {isEs ? 'Vista de Torre de Control' : 'Control Tower View'}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#27AE60]"></div>
                      <span className="text-[#7B8FA3]">{isEs ? 'Libre' : 'Free'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#4A90E2]"></div>
                      <span className="text-[#7B8FA3]">{isEs ? 'Ocupada' : 'Occupied'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#F39C12]"></div>
                      <span className="text-[#7B8FA3]">{isEs ? 'Mantenimiento' : 'Maintenance'}</span>
                    </div>
                  </div>
                </div>

                {/* SVG del aeropuerto */}
                <div className="relative bg-[#F5F7FA] rounded-xl border border-[#B8C5D6] aspect-[16/10] overflow-hidden">
                  <svg viewBox="0 0 800 500" className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(123,143,163,0.1)" strokeWidth="1"/>
                      </pattern>
                      <linearGradient id="runwayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(44,62,80,0.2)" />
                        <stop offset="50%" stopColor="rgba(44,62,80,0.4)" />
                        <stop offset="100%" stopColor="rgba(44,62,80,0.2)" />
                      </linearGradient>
                    </defs>
                    <rect width="800" height="500" fill="url(#grid)" />

                    {/* Pistas */}
                    <g>
                      <rect x="50" y="60" width="700" height="24" fill="url(#runwayGrad)" rx="2" />
                      <line x1="50" y1="72" x2="750" y2="72" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeDasharray="20,15" />
                      <text x="60" y="55" fill="rgba(44,62,80,0.6)" fontSize="10" fontFamily="monospace">RWY 17L/35R</text>

                      <rect x="50" y="420" width="700" height="24" fill="url(#runwayGrad)" rx="2" />
                      <line x1="50" y1="432" x2="750" y2="432" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeDasharray="20,15" />
                      <text x="60" y="460" fill="rgba(44,62,80,0.6)" fontSize="10" fontFamily="monospace">RWY 18L/36R</text>
                    </g>

                    {/* Taxiways */}
                    <g stroke="rgba(243,156,18,0.4)" strokeWidth="2" fill="none">
                      <path d="M 150 84 L 150 150" />
                      <path d="M 300 84 L 300 150" />
                      <path d="M 450 84 L 450 150" />
                      <path d="M 600 84 L 600 150" />
                      <path d="M 150 350 L 150 420" />
                      <path d="M 300 350 L 300 420" />
                      <path d="M 450 350 L 450 420" />
                      <path d="M 600 350 L 600 420" />
                    </g>

                    {/* Terminal A */}
                    <g>
                      <rect x="100" y="150" width="200" height="60" fill="rgba(74,144,226,0.1)" stroke="rgba(74,144,226,0.4)" strokeWidth="1.5" rx="4" />
                      <text x="200" y="185" fill="rgba(74,144,226,0.9)" fontSize="14" fontFamily="monospace" fontWeight="bold" textAnchor="middle">TERMINAL A</text>
                      {['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'].map((gateId, i) => {
                        const gate = gates.find(g => g.id === gateId);
                        const status = gate?.status || 'available';
                        const statusColor = status === 'occupied' ? '#4A90E2' : status === 'maintenance' ? '#F39C12' : '#27AE60';
                        return (
                          <g key={gateId} onClick={() => setSelectedGate(gateId)} style={{ cursor: 'pointer' }}>
                            <rect x={110 + i * 23} y="215" width="20" height="20" fill={`${statusColor}30`} stroke={statusColor} strokeWidth="1.5" rx="2" />
                            <text x={120 + i * 23} y="229" fill={statusColor} fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle">{gateId}</text>
                          </g>
                        );
                      })}
                    </g>

                    {/* Terminal B */}
                    <g>
                      <rect x="320" y="150" width="160" height="60" fill="rgba(231,76,60,0.1)" stroke="rgba(231,76,60,0.4)" strokeWidth="1.5" rx="4" />
                      <text x="400" y="185" fill="rgba(231,76,60,0.9)" fontSize="14" fontFamily="monospace" fontWeight="bold" textAnchor="middle">TERMINAL B</text>
                      {['B1', 'B2', 'B3', 'B4'].map((gateId, i) => {
                        const gate = gates.find(g => g.id === gateId);
                        const status = gate?.status || 'available';
                        const statusColor = status === 'occupied' ? '#4A90E2' : status === 'maintenance' ? '#F39C12' : '#27AE60';
                        return (
                          <g key={gateId} onClick={() => setSelectedGate(gateId)} style={{ cursor: 'pointer' }}>
                            <rect x={335 + i * 35} y="215" width="25" height="20" fill={`${statusColor}30`} stroke={statusColor} strokeWidth="1.5" rx="2" />
                            <text x={347.5 + i * 35} y="229" fill={statusColor} fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">{gateId}</text>
                          </g>
                        );
                      })}
                    </g>

                    {/* Terminal C */}
                    <g>
                      <rect x="500" y="150" width="160" height="60" fill="rgba(155,89,182,0.1)" stroke="rgba(155,89,182,0.4)" strokeWidth="1.5" rx="4" />
                      <text x="580" y="185" fill="rgba(155,89,182,0.9)" fontSize="14" fontFamily="monospace" fontWeight="bold" textAnchor="middle">TERMINAL C</text>
                      {['C1', 'C2', 'C3', 'C4'].map((gateId, i) => {
                        const gate = gates.find(g => g.id === gateId);
                        const status = gate?.status || 'available';
                        const statusColor = status === 'occupied' ? '#4A90E2' : status === 'maintenance' ? '#F39C12' : '#27AE60';
                        return (
                          <g key={gateId} onClick={() => setSelectedGate(gateId)} style={{ cursor: 'pointer' }}>
                            <rect x={515 + i * 35} y="215" width="25" height="20" fill={`${statusColor}30`} stroke={statusColor} strokeWidth="1.5" rx="2" />
                            <text x={527.5 + i * 35} y="229" fill={statusColor} fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">{gateId}</text>
                          </g>
                        );
                      })}
                    </g>

                    {/* Remote stands */}
                    <g>
                      <rect x="100" y="350" width="140" height="50" fill="rgba(243,156,18,0.05)" stroke="rgba(243,156,18,0.3)" strokeWidth="1" strokeDasharray="4,4" rx="4" />
                      <text x="170" y="380" fill="rgba(243,156,18,0.7)" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">REMOTE STANDS</text>
                      {['R1', 'R2', 'R3'].map((gateId, i) => {
                        const gate = gates.find(g => g.id === gateId);
                        const status = gate?.status || 'available';
                        const statusColor = status === 'occupied' ? '#4A90E2' : '#27AE60';
                        return (
                          <g key={gateId} onClick={() => setSelectedGate(gateId)} style={{ cursor: 'pointer' }}>
                            <rect x={115 + i * 40} y="385" width="30" height="20" fill={`${statusColor}30`} stroke={statusColor} strokeWidth="1.5" rx="2" />
                            <text x={130 + i * 40} y="399" fill={statusColor} fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">{gateId}</text>
                          </g>
                        );
                      })}
                    </g>

                    {/* Aviones animados */}
                    {aircraft.map((plane) => {
                      const startX = 100;
                      const endX = plane.to.startsWith('A') ? 150 : plane.to.startsWith('B') ? 350 : plane.to.startsWith('C') ? 530 : 130;
                      const startY = plane.from === 'runway-1' ? 72 : 432;
                      const endY = plane.to.startsWith('R') ? 395 : 225;

                      const currentX = startX + (endX - startX) * plane.progress;
                      const currentY = startY + (endY - startY) * plane.progress;

                      return (
                        <g key={plane.id}>
                          <line
                            x1={startX}
                            y1={startY}
                            x2={currentX}
                            y2={currentY}
                            stroke={plane.color}
                            strokeWidth="1"
                            strokeDasharray="2,4"
                            opacity="0.3"
                          />
                          <g transform={`translate(${currentX}, ${currentY})`}>
                            <circle r="8" fill={plane.color} opacity="0.3">
                              <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
                            </circle>
                            <circle r="5" fill={plane.color} />
                            <text y="-12" fill={plane.color} fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                              {plane.flight}
                            </text>
                          </g>
                        </g>
                      );
                    })}

                    {/* Brújula */}
                    <g transform="translate(750, 40)">
                      <circle r="20" fill="rgba(255,255,255,0.9)" stroke="rgba(123,143,163,0.3)" strokeWidth="1" />
                      <text y="-5" fill="rgba(44,62,80,0.8)" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">N</text>
                      <path d="M 0 -15 L 3 0 L 0 15 L -3 0 Z" fill="rgba(231,76,60,0.6)" />
                    </g>
                  </svg>

                  {/* Tooltip de puerta seleccionada */}
                  {selectedGate && (() => {
                    const gate = gates.find(g => g.id === selectedGate);
                    if (!gate) return null;
                    const statusInfo = gateStatusColors[gate.status as keyof typeof gateStatusColors];
                    return (
                      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md border border-[#B8C5D6] rounded-xl p-4 min-w-[200px] shadow-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-lg font-bold text-[#1A2A3A] font-mono">Gate {gate.id}</div>
                          <button onClick={() => setSelectedGate(null)} className="text-[#7B8FA3] hover:text-[#1A2A3A]">✕</button>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-[#7B8FA3]">Terminal</span>
                            <span className="text-[#1A2A3A] font-mono">{gate.terminal}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#7B8FA3]">Tamaño</span>
                            <span className="text-[#1A2A3A] font-mono uppercase">{gate.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#7B8FA3]">Estado</span>
                            <span className={`font-mono font-bold ${statusInfo.text}`}>{statusInfo.label}</span>
                          </div>
                          {gate.flight && (
                            <>
                              <div className="flex justify-between pt-2 border-t border-[#B8C5D6]">
                                <span className="text-[#7B8FA3]">Vuelo</span>
                                <span className="text-[#4A90E2] font-mono font-bold">{gate.flight}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-[#7B8FA3]">Aerolínea</span>
                                <span className="text-[#1A2A3A]">{gate.airline}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-[#7B8FA3]">ETA</span>
                                <span className="text-[#1A2A3A] font-mono">{gate.eta}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-[#7B8FA3]">Pax</span>
                                <span className="text-[#1A2A3A] font-mono">{gate.passengers}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Leyenda de aerolíneas */}
                <div className="mt-4 flex flex-wrap gap-3 text-xs">
                  {airlines.map((airline) => (
                    <div key={airline.code} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: airline.color }}></div>
                      <span className="text-[#7B8FA3]">{airline.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Panel lateral */}
              <div className="space-y-4">

                {/* Estado de puertas */}
                <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#1A2A3A] uppercase tracking-wider">
                      {isEs ? 'Estado de Puertas' : 'Gate Status'}
                    </h3>
                    <span className="text-xs font-mono text-[#7B8FA3]">{gates.length} total</span>
                  </div>
                  <div className="space-y-2">
                    {['available', 'occupied', 'maintenance'].map((status) => {
                      const count = gates.filter(g => g.status === status).length;
                      const percentage = (count / gates.length) * 100;
                      const statusInfo = gateStatusColors[status as keyof typeof gateStatusColors];
                      return (
                        <div key={status}>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className={statusInfo.text}>{statusInfo.label}</span>
                            <span className="text-[#7B8FA3] font-mono">{count}</span>
                          </div>
                          <div className="w-full bg-[#E8EDF2] rounded-full h-1.5 overflow-hidden">
                            <div
                              className={`h-1.5 rounded-full transition-all duration-500 ${
                                status === 'available' ? 'bg-[#27AE60]' :
                                status === 'occupied' ? 'bg-[#4A90E2]' : 'bg-[#F39C12]'
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline de ocupación */}
                <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#1A2A3A] uppercase tracking-wider">
                      {isEs ? 'Ocupación por Hora' : 'Hourly Occupancy'}
                    </h3>
                    <Clock className="w-4 h-4 text-[#4A90E2]" />
                  </div>
                  <div className="flex items-end gap-1 h-24">
                    {timeline.map((slot, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-gradient-to-t from-[#4A90E2]/60 to-[#7BB3F0]/20 rounded-t transition-all hover:from-[#4A90E2]/80"
                          style={{ height: `${slot.occupancy}%` }}
                          title={`${slot.hour}: ${slot.occupancy}%`}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-[9px] font-mono text-[#7B8FA3]">
                    <span>08:00</span>
                    <span>14:00</span>
                    <span>20:00</span>
                  </div>
                </div>

                {/* Aerolíneas top */}
                <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#1A2A3A] uppercase tracking-wider">
                      {isEs ? 'Top Aerolíneas' : 'Top Airlines'}
                    </h3>
                    <BarChart3 className="w-4 h-4 text-[#4A90E2]" />
                  </div>
                  <div className="space-y-2.5">
                    {airlines.slice(0, 5).map((airline) => (
                      <div key={airline.code} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono" style={{ backgroundColor: `${airline.color}20`, color: airline.color, border: `1px solid ${airline.color}40` }}>
                          {airline.code}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-[#1A2A3A] font-medium truncate">{airline.name}</span>
                            <span className="text-xs font-mono text-[#7B8FA3]">{airline.flights}</span>
                          </div>
                          <div className="w-full bg-[#E8EDF2] rounded-full h-1 overflow-hidden">
                            <div
                              className="h-1 rounded-full transition-all"
                              style={{ width: `${airline.efficiency}%`, backgroundColor: airline.color }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-xs font-mono text-[#7B8FA3] w-12 text-right">
                          {airline.efficiency}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alertas */}
                <div className="bg-white border border-[#B8C5D6] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#1A2A3A] uppercase tracking-wider">
                      {isEs ? 'Alertas Activas' : 'Active Alerts'}
                    </h3>
                    <AlertTriangle className="w-4 h-4 text-[#F39C12]" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 p-2 bg-[#F39C12]/5 border border-[#F39C12]/20 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F39C12] mt-1.5 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs text-[#1A2A3A] font-medium">Gate A5</div>
                        <div className="text-[10px] text-[#7B8FA3]">{isEs ? 'Mantenimiento programado' : 'Scheduled maintenance'}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-[#4A90E2]/5 border border-[#4A90E2]/20 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4A90E2] mt-1.5 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs text-[#1A2A3A] font-medium">DL-1567</div>
                        <div className="text-[10px] text-[#7B8FA3]">{isEs ? 'Retraso estimado 8 min' : 'Estimated delay 8 min'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { icon: Target, label: isEs ? 'Eficiencia Global' : 'Global Efficiency', value: '94.7%', delta: '+2.3%', color: 'success' },
                  { icon: Clock, label: isEs ? 'Taxi Time Promedio' : 'Avg Taxi Time', value: '9.8 min', delta: '-10.2 min', color: 'primary' },
                  { icon: Zap, label: isEs ? 'Tiempo de Optimización' : 'Optimization Time', value: '9.83s', delta: '-20s', color: 'secondary' },
                  { icon: DollarSign, label: isEs ? 'Ahorro Combustible' : 'Fuel Savings', value: '$15.5K', delta: '+$2.3K', color: 'warning' }
                ].map((metric, idx) => {
                  const Icon = metric.icon;
                  const colors = colorMap[metric.color];
                  return (
                    <div key={idx} className={`bg-white border ${colors.border} rounded-2xl p-5 shadow-sm`}>
                      <Icon className={`w-5 h-5 ${colors.text} mb-3`} />
                      <div className="text-xs text-[#7B8FA3] uppercase tracking-wider mb-1">{metric.label}</div>
                      <div className={`text-3xl font-bold ${colors.text} font-mono mb-1`}>{metric.value}</div>
                      <div className="text-xs text-[#27AE60] font-mono">{metric.delta}</div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white border border-[#B8C5D6] rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#1A2A3A] mb-4">
                  {isEs ? 'Análisis por Aerolínea' : 'Airline Analysis'}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#B8C5D6]">
                        <th className="text-left py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                          {isEs ? 'Aerolínea' : 'Airline'}
                        </th>
                        <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                          {isEs ? 'Vuelos' : 'Flights'}
                        </th>
                        <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                          {isEs ? 'Pasajeros' : 'Passengers'}
                        </th>
                        <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                          {isEs ? 'Eficiencia' : 'Efficiency'}
                        </th>
                        <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">
                          {isEs ? 'Preferencia Terminal' : 'Terminal Preference'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {airlines.map((airline) => (
                        <tr key={airline.code} className="border-b border-[#B8C5D6]/50 hover:bg-[#E8EDF2]/50 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono" style={{ backgroundColor: `${airline.color}20`, color: airline.color, border: `1px solid ${airline.color}40` }}>
                                {airline.code}
                              </div>
                              <span className="text-sm text-[#1A2A3A] font-medium">{airline.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center text-sm text-[#1A2A3A] font-mono">{airline.flights}</td>
                          <td className="py-3 px-4 text-center text-sm text-[#1A2A3A] font-mono">{airline.passengers.toLocaleString()}</td>
                          <td className="py-3 px-4 text-center">
                            <span className={`text-sm font-bold font-mono ${airline.efficiency > 94 ? 'text-[#27AE60]' : airline.efficiency > 90 ? 'text-[#F39C12]' : 'text-[#E74C3C]'}`}>
                              {airline.efficiency}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="w-full bg-[#E8EDF2] rounded-full h-1.5 overflow-hidden max-w-[100px] mx-auto">
                              <div className="h-1.5 rounded-full" style={{ width: `${airline.efficiency}%`, backgroundColor: airline.color }}></div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: FLIGHTS */}
          {activeTab === 'flights' && (
            <div className="bg-white border border-[#B8C5D6] rounded-2xl overflow-hidden shadow-sm">
              <div className="p-5 border-b border-[#B8C5D6] flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1A2A3A]">
                  {isEs ? 'Todos los Vuelos' : 'All Flights'}
                </h3>
                <span className="text-xs font-mono text-[#7B8FA3]">{gates.filter(g => g.flight).length} {isEs ? 'activos' : 'active'}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#B8C5D6] bg-[#F5F7FA]">
                      <th className="text-left py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">{isEs ? 'Vuelo' : 'Flight'}</th>
                      <th className="text-left py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">{isEs ? 'Aerolínea' : 'Airline'}</th>
                      <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">{isEs ? 'Puerta' : 'Gate'}</th>
                      <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">{isEs ? 'Terminal' : 'Terminal'}</th>
                      <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">ETA</th>
                      <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">PAX</th>
                      <th className="text-center py-3 px-4 text-xs font-mono text-[#7B8FA3] uppercase tracking-wider">{isEs ? 'Estado' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gates.filter(g => g.flight).map((gate, idx) => {
                      const airline = airlines.find(a => a.name === gate.airline);
                      const statusInfo = gateStatusColors[gate.status as keyof typeof gateStatusColors];
                      return (
                        <tr key={idx} className="border-b border-[#B8C5D6]/50 hover:bg-[#E8EDF2]/50 transition-colors">
                          <td className="py-3 px-4">
                            <span className="font-mono font-bold text-[#1A2A3A]">{gate.flight}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: airline?.color }}></div>
                              <span className="text-sm text-[#1A2A3A]">{gate.airline}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="px-2 py-1 bg-[#E8EDF2] border border-[#B8C5D6] rounded text-xs font-mono font-bold text-[#1A2A3A]">
                              {gate.id}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="text-sm text-[#1A2A3A] font-mono">{gate.terminal}</span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="text-sm text-[#1A2A3A] font-mono">{gate.eta}</span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="text-sm text-[#1A2A3A] font-mono">{gate.passengers}</span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${statusInfo.bg} ${statusInfo.border} border ${statusInfo.text}`}>
                              {statusInfo.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="py-16 bg-gradient-to-br from-[#4A90E2] to-[#7BB3F0] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-3xl p-10 hover:bg-white/20 transition-all duration-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 border border-white/30 rounded-2xl mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isEs ? '¿Listo para ver tu aeropuerto en acción?' : 'Ready to see your airport in action?'}
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              {isEs
                ? 'AeroMind te da visibilidad total de tu operación en tiempo real. Open source, listo para producción.'
                : 'AeroMind gives you total visibility of your operation in real time. Open source, production-ready.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl font-semibold transition-all"
              >
                {isEs ? 'Volver al Inicio' : 'Back to Home'}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;