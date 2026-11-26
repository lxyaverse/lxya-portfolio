import React from 'react';
import SectionHeader from './SectionHeader';
import { WireCube } from './three/Extras';
import WinsRing from './three/WinsRing';
import { wins } from '../data/mock';

const Wins = () => {
  return (
    <section id="wins" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <WireCube className="right-[12%] top-32" size={90} delay={-9} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number="05"
          label="Competitive"
          title="Wins"
          watermark="Wins"
          intro="Selections, scores, and certifications, with the issuing body named so any of it can be checked."
        />

        <div className="mt-14 sm:mt-16">
          <WinsRing items={wins} />
        </div>
      </div>
    </section>
  );
};

export default Wins;
