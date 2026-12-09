import { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Plane,
  Brain,
  Activity,
  ScanFace,
  Zap
} from 'lucide-react';
import { LanguageContext } from '../context/languageContext';

const Navbar = () => {
  const { language } = useContext(LanguageContext);
  const isEs = language === 'es';
  
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: isEs ? 'Inicio' : 'Home', icon: Plane },
    { path: '/biometric-boarding', label: isEs ? 'Biometría' : 'Biometrics', icon: ScanFace },
    { path: '/what-if', label: 'What-If', icon: Zap },
    { path: '/architecture', label: isEs ? 'Arquitectura' : 'Architecture', icon: Brain },
    { path: '/dashboard', label: isEs ? 'Dashboard' : 'Dashboard', icon: Activity }
  ];

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.hash === path);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-[#B8C5D6]/50' 
          : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            
            {/* LOGO: Imagen + subtítulo en 2 líneas finas */}
            <Link to="/" className="flex items-center gap-4 group flex-shrink-0">
              <img 
                src="/images/aeromind_logo.png" 
                alt="AeroMind" 
                className="h-16 md:h-18 w-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300" 
              />
              {/* Separador vertical sutil */}
              <div className="hidden sm:block w-px h-10 bg-[#B8C5D6]/60"></div>
              {/* Subtítulo en DOS líneas, fuente ultra-fina */}
              <div className="hidden sm:flex flex-col leading-[1.4]">
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-[#4A90E2] font-medium">
                  {isEs ? 'Sistema Inteligente' : 'Intelligent System'}
                </span>
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-[#7B8FA3] font-medium">
                  {isEs ? 'de Puertas' : 'for Airport Gates'}
                </span>
              </div>
            </Link>

            {/* DESKTOP MENU: centrado para equilibrar el espacio */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link 
                    key={link.path} 
                    to={link.path} 
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                      active 
                        ? 'text-white bg-[#4A90E2] shadow-sm' 
                        : 'text-[#7B8FA3] hover:text-[#1A2A3A] hover:bg-[#E8EDF2]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors ${active ? 'text-white' : 'text-[#7B8FA3]'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden relative p-2 rounded-lg bg-[#E8EDF2] border border-[#B8C5D6] text-[#1A2A3A] hover:bg-[#B8C5D6]/30 transition-colors" aria-label="Toggle menu">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white border-t border-[#B8C5D6] px-4 py-6 space-y-3 shadow-lg">
            
            {/* Logo en mobile */}
            <div className="flex items-center justify-center gap-3 mb-4 pb-4 border-b border-[#B8C5D6]/50">
              <img 
                src="/images/aeromind_logo.png" 
                alt="AeroMind" 
                className="h-12 w-auto object-contain" 
              />
              <div className="flex flex-col leading-[1.4]">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#4A90E2] font-extralight">
                  {isEs ? 'Sistema Inteligente' : 'Intelligent System'}
                </span>
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#7B8FA3] font-extralight">
                  {isEs ? 'de Puertas' : 'for Airport Gates'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-3 mb-4 bg-[#4A90E2]/10 rounded-xl border border-[#4A90E2]/20">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4A90E2] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4A90E2]"></span>
                </span>
                <span className="text-xs font-mono font-semibold text-[#4A90E2]">SYSTEM ONLINE</span>
              </div>
              <Plane className="w-4 h-4 text-[#4A90E2] transform -rotate-45" />
            </div>
            
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link key={link.path} to={link.path} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  active 
                    ? 'bg-[#4A90E2] text-white shadow-sm' 
                    : 'text-[#7B8FA3] hover:bg-[#E8EDF2] hover:text-[#1A2A3A] border border-transparent'
                }`}>
                  <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-[#7B8FA3]'}`} />
                  <span className="font-medium">{link.label}</span>
                  {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></span>}
                </Link>
              );
            })}

            {/* Botón GitHub en mobile */}
            <a 
              href="https://github.com/victorcamacaro253/aeromind"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 mt-4 px-5 py-3 bg-[#1A2A3A] hover:bg-[#2C3E50] text-white font-semibold rounded-xl shadow-md transition-all active:scale-95"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </nav>
      
      {/* Spacer: ahora coincide con h-24 */}
      <div className="h-24"></div>
    </>
  );
};

export default Navbar;