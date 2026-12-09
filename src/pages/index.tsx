import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';
import HeroPremium from '../components/Hero';
import BentoEnvironments from '../components/BentoEnvironments';
import StickyChallenges from '../components/StickyChallenges';
import FinalCTA from '../components/FinalCTA';
import ValueSection from '../components/ValueSection';
import DataIntelligence from '../components/DataIntelligence';
import Comparison from '../components/Comparison';
import UseCases from '../components/UseCasesSection';
import DualBrain from '../components/DualBrain';
import PlatformCapabilities from '../components/PlatformCapabilities';
import CaseStudy from '../components/CaseStudy';
import Integrations from '../components/Integrations';
import WhyFleetMind from '../components/WhyFleetMind';
import MetricsSection from '../components/MetricsSection';
import ChallengeSection from '../components/ChallengeSection';
import SystemPillarsSection from '../components/SystemPillarsSection';
import WhatIfDemoSection from '../components/WhatIfDemoSection';
import DataFlowSection from '../components/DataFlowSection';
import ComplianceSection from '../components/ComplianceSection';
import MarketComparisonSection from '../components/MarketComparisonSection';
import BiometricSection from '../components/BiometricBoardingSection';
import HumanImpactSection from '../components/HumanImpactSection';

const Home = () => {
  const { language, texts } = useContext(LanguageContext);
  const data = texts?.fleetMind?.[language] || texts?.fleetMind?.es || {};

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-orange-500/30">
      <HeroPremium />
      <HumanImpactSection />
      <ChallengeSection />
      <SystemPillarsSection />
      <MetricsSection />
      <WhatIfDemoSection />  
      <DataFlowSection />
      <BiometricSection />
      <ComplianceSection />
      <MarketComparisonSection />   
    </div>
  );
};

export default Home;