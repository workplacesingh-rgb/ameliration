/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <main className="flex-grow">
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Features />
        <Testimonials />
        <Team />
        <CTA onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      
      <ConsultationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
