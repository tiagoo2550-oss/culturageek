/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NeonStructureBackdrop } from './components/NeonStructureBackdrop';
import { PortfolioSection } from './components/PortfolioSection';

export default function App() {
  return (
    <div className="bg-twilight-canvas relative min-h-screen text-white">
      <NeonStructureBackdrop />
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <PortfolioSection />
          <AboutSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
