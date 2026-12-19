/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, GraduationCap, Heart, Sparkles } from 'lucide-react';

interface CohortFact {
  id: number;
  short: string;
  category: string;
  extended: string;
  noteX: number;
  noteY: number;
  targetX: number;
  targetY: number;
  arrowD: string;
}

interface CohortMember {
  id: string;
  name: string;
  image: string;
  role: string;
  motto: string;
  bio: string;
  chalkboardWatermark: string;
  colorTheme: string;
  facts: CohortFact[];
}

// 2026 team taken down (Dec 2026). Add the 2027 team members here in the same format; until then the section shows "2027 Team Coming Soon!".
const COHORT_DATA: CohortMember[] = [];

export default function CohortSection() {
  const [selectedMemberId, setSelectedMemberId] = useState<string>('ANDREW');
  const [activeFactIndex, setActiveFactIndex] = useState<number>(0);

  const selectedMember = COHORT_DATA.find(m => m.id === selectedMemberId) || COHORT_DATA[0];
  const facts = selectedMember ? selectedMember.facts : [];
  const currentFact = facts[activeFactIndex] || facts[0];

  const handleSelectMember = (id: string) => {
    setSelectedMemberId(id);
    setActiveFactIndex(0);
  };

  return (
    <div id="team-spotlight-section" className="space-y-12 py-16 border-t border-[#EADCC2]/40 bg-zinc-50/10">
      
      {/* Section Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto px-4">
        <span className="inline-flex items-center space-x-2 px-3 py-1 bg-[#9A7D3C]/10 border border-[#9A7D3C]/20 rounded-full text-xs font-bold tracking-widest text-[#9A7D3C] uppercase text-center justify-center">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>The Sovereign Seed</span>
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#1C1917] tracking-tight leading-tight">
          TEAM MEMBERS
        </h2>
        <p className="text-sm md:text-base text-[#1C1917]/70 font-light font-serif">
          Grounded young disciples walking out their calling under shared values, intentional study, and community service.
        </p>
      </div>

      {COHORT_DATA.length === 0 ? (
        /* 2027 team coming soon placeholder */
        <div className="w-full max-w-2xl mx-auto px-4">
          <div className="bg-[#FAF7EF]/40 border border-[#E9D5B8]/60 p-8 md:p-12 rounded-[1.5rem] sm:rounded-[3rem] shadow-2xs text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#9A7D3C]/10 flex items-center justify-center text-[#9A7D3C]">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-[10px] tracking-[0.25em] text-[#9A7D3C] font-black uppercase block">
              The Twelve 2027
            </span>
            <h3 className="font-serif text-2xl md:text-4xl text-[#1C1917] tracking-tight leading-tight">
              2027 Team Coming Soon!
            </h3>
          </div>
        </div>
      ) : (
      <>
      {/* Grid Filter/Selector Tabs for All 8 Members */}
      <div className="w-full max-w-2xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#FAF7EF] border border-[#E9D5B8]/80 rounded-2xl shadow-2xs">
          {COHORT_DATA.map((member) => (
            <button
              key={member.id}
              onClick={() => handleSelectMember(member.id)}
              className={`py-2 px-1 text-center rounded-xl font-serif text-[11px] md:text-xs font-bold tracking-wider uppercase transition-all cursor-pointer truncate ${
                selectedMemberId === member.id
                  ? 'bg-[#1C1917] text-[#FAF7EF] shadow-xs'
                  : 'text-[#1C1917]/75 hover:bg-[#FAF7EF]/60 hover:text-[#1C1917]'
              }`}
            >
              {member.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main interactive spotlight card */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#FAF7EF]/40 border border-[#E9D5B8]/60 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[3rem] shadow-2xs space-y-8">
          
          {/* Header Row of the spotlight */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-6 border-b border-[#E9D5B8]/50">
            
            <div className="md:col-span-4 lg:col-span-3">
              <span className="text-[10px] tracking-[0.25em] text-[#9A7D3C] font-black uppercase block mb-1">
                {selectedMember.role}
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-black text-[#1C1917] leading-none uppercase">
                {selectedMember.name}
              </h3>
              <p className="text-xs text-[#9A7D3C] font-semibold mt-1 italic">
                &ldquo;{selectedMember.motto}&rdquo;
              </p>
            </div>
            
            <div className="md:col-span-8 lg:col-span-9">
              <p className="text-xs md:text-sm text-[#1C1917]/85 font-light leading-relaxed border-l-2 border-[#9A7D3C] pl-6 py-1 font-serif">
                {selectedMember.bio}
              </p>
            </div>
          </div>

          {/* Interactive Fact diagram & selectors */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT SIDE: Words & interactive list */}
            <div className="lg:col-span-4 flex flex-col justify-between py-2 space-y-4">
              <div className="space-y-3">
                <span className="text-[9px] font-black text-[#9A7D3C] tracking-wider uppercase block mb-0.5">MEMBER PROFILE</span>
                <h4 className="font-serif text-lg text-[#1C1917] font-bold uppercase tracking-tight">About {selectedMember.name}</h4>
                <p className="text-xs text-[#1C1917]/80 leading-relaxed font-light">
                  {selectedMember.bio}
                </p>
                <div className="pt-2 border-t border-[#E9D5B8]/40">
                  <span className="text-[8px] font-black text-[#9A7D3C] tracking-wider uppercase block mb-1">INTERACTIVE HIGHLIGHTS</span>
                </div>
              </div>

              {/* Items column list */}
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                {facts.map((fact, idx) => {
                  const isActive = activeFactIndex === idx;
                  return (
                    <button
                      key={fact.id}
                      onClick={() => setActiveFactIndex(idx)}
                      className={`w-full p-3 rounded-xl text-left border text-xs transition-all cursor-pointer flex items-center gap-3 relative overflow-hidden group ${
                        isActive 
                          ? 'bg-[#1C1917] border-[#1C1917] text-[#FAF7EF] shadow-md' 
                          : 'bg-white border-[#E9D5B8]/60 text-[#1C1917]/85 hover:border-[#9A7D3C]/40 hover:bg-[#FAF7EF]/40'
                      }`}
                    >
                      {/* Active indicator bar */}
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isActive ? 'bg-[#9A7D3C]' : 'bg-[#EADCC2]/80 group-hover:bg-[#9A7D3C]'}`} />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                          <span className={`text-[8px] font-black uppercase tracking-wider ${isActive ? 'text-[#9A7D3C]' : 'text-[#1C1917]/50'}`}>
                            {fact.category}
                          </span>
                          {isActive && (
                            <span className="text-[7px] bg-[#9A7D3C]/35 text-[#FDF9F7] px-2 py-0.5 rounded uppercase font-mono leading-none">
                              Active Path
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-normal leading-snug truncate text-[#1C1917]/90">
                          {fact.short}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT SIDE: The High-Fidelity Interactive Visual Board */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
              
              {/* Outer Board Frame */}
              <div className="w-full aspect-[4/5] bg-[#1C1917] border-4 sm:border-8 border-double border-[#9A7D3C] rounded-[1.5rem] sm:rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between p-3 sm:p-4 md:p-6 shadow-lg select-none">
                
                {/* Vintage Sketch Board Background items */}
                <div className="absolute inset-0 bg-radial from-[#B0A170]/10 to-[#807243]/20 pointer-events-none" />
                
                {/* Centered High Resolution portrait */}
                <div className="absolute top-[12%] bottom-[18%] left-[26%] right-[26%] rounded-xl sm:rounded-2xl overflow-hidden border border-dashed border-[#FDFBF7]/30 shadow-2xl z-10 bg-[#FAF7EF]/5 flex flex-col">
                  <div className="flex-1 w-full relative overflow-hidden">
                    <img 
                      src={selectedMember.image}
                      onError={(e) => {
                        // Fallback in case they haven't uploaded images for other members yet
                        (e.target as HTMLImageElement).src = "/assets/images/The_Twelve_Logo preview.png";
                      }}
                      className="w-full h-full object-cover grayscale-[15%] hover:scale-105 transition-transform duration-700" 
                      alt={selectedMember.name} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                  {/* Full Name display centered inside the profile view */}
                  <div className="bg-[#1C1917]/95 text-[#FAF7EF] py-1 md:py-2 px-1 md:px-3 text-center border-t border-[#FAF7EF]/10 font-serif text-[10px] sm:text-xs font-bold uppercase tracking-widest truncate">
                    {selectedMember.name}
                  </div>
                </div>

                {/* SVG Connecting Hand-Drawn Style Curved Arrows Layer */}
                <svg 
                  className="absolute inset-0 w-full h-full pointer-events-none z-20 font-serif" 
                  viewBox="0 0 100 100" 
                  preserveAspectRatio="none"
                >
                  <defs>
                    <marker 
                      id="sketch-team-arrow" 
                      viewBox="0 0 10 10" 
                      refX="6" 
                      refY="5" 
                      markerWidth="7" 
                      markerHeight="7" 
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 9 5 L 0 9 L 2 5 z" fill="#1C1917" />
                    </marker>
                  </defs>

                  {/* Draw arrow matching active selection point */}
                  {activeFactIndex !== null && facts[activeFactIndex] && (
                    <motion.path
                      key={`${selectedMemberId}-${activeFactIndex}`}
                      d={facts[activeFactIndex].arrowD}
                      stroke="#1C1917"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                      markerEnd="url(#sketch-team-arrow)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  )}
                </svg>

                {/* Dynamic Coordinate Highlights on portrait for the selected fact */}
                {activeFactIndex !== null && facts[activeFactIndex] && (
                  <motion.div
                    key={`dot-${selectedMemberId}-${activeFactIndex}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute z-21 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-[#1C1917] rounded-full border border-[#FAF7EF] flex items-center justify-center shadow-lg"
                    style={{ 
                      left: `${facts[activeFactIndex].targetX}%`, 
                      top: `${facts[activeFactIndex].targetY}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#FAF7EF] rounded-full animate-ping" />
                  </motion.div>
                )}

                {/* Draw dynamic buttons surrounding portrait */}
                {facts.map((fact, idx) => {
                  const isActive = activeFactIndex === idx;
                  const isLeft = fact.noteX < 50;
                  return (
                    <button
                      key={`btn-${selectedMemberId}-${fact.id}`}
                      onClick={() => setActiveFactIndex(idx)}
                      className={`absolute z-30 max-w-[70px] sm:max-w-[120px] text-center p-0.5 sm:p-1.5 rounded-md sm:rounded-xl transition-all font-serif font-semibold leading-tight text-[5px] xs:text-[6px] sm:text-[8px] md:text-[9px] cursor-pointer shadow-2xs sm:shadow-xs ${
                        isActive 
                          ? 'bg-[#1C1917] text-[#FAF7EF] scale-105 border border-[#1C1917]' 
                          : 'text-[#1C1917] bg-white/10 hover:bg-white/35'
                      }`}
                      style={{
                        left: isLeft ? `${fact.noteX}%` : 'auto',
                        right: !isLeft ? `${100 - fact.noteX}%` : 'auto',
                        top: `${fact.noteY}%`,
                        transform: 'translateY(-50%)'
                      }}
                    >
                      {fact.short.replace(/ • Proudly South African.*/, "").replace(/ (Matthew.*)/, "").replace(/ • .*/, "")}
                    </button>
                  );
                })}

                {/* Chalkboard Footer Quote reflection display */}
                <div className="w-full relative z-30 bg-[#1C1917]/90 text-[#FDF9F7] backdrop-blur-md p-3 md:p-4 rounded-2xl border border-[#FAF7EF]/20 flex items-center gap-3 shadow-md mt-auto">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#9A7D3C] flex-shrink-0 animate-pulse" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[7.5px] font-black uppercase text-[#9A7D3C] tracking-widest block mb-0.5">
                      {currentFact.category} Detail
                    </span>
                    <p className="font-serif italic text-[10px] md:text-xs text-[#EADCC2] leading-tight font-light truncate md:whitespace-normal">
                      &ldquo;{currentFact.extended}&rdquo;
                    </p>
                  </div>
                </div>

              </div>
              
            </div>

          </div>

        </div>
      </div>
      </>
      )}

    </div>
  );
}
