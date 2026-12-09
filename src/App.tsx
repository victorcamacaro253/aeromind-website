import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/index'; // .tsx extension is optional in imports
import Navbar from './components/navbar';
import Footer from './components/Footer';
import LanguageProvider from './context/languageContext';
import ScrollToTop from './components/ScrollToTop';
import Architecture from './pages/Architecture';
import Simulation from './pages/Simulation';
import Industries from './pages/Industries';
import BiometricBoarding from './pages/BiometricBoarding';
import WhatIf from './pages/WhatIf';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/what-if" element={<WhatIf />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/industries" element={<Industries />} /> {/* <-- NUEVO: Ruta para la página Industries */}
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/simulation" element={<Simulation />} />
              <Route path="/biometric-boarding" element={<BiometricBoarding />} />

            </Routes>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </Router>
  );
}

export default App;