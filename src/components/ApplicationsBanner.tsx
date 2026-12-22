/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

// Add the applications video here once it is ready, e.g. '/assets/Applications_2028_2029.mp4'.
// While this is empty the block shows "Video coming soon" instead.
const APPLICATIONS_VIDEO_URL = '';

interface ApplicationsBannerProps {
  onApply: () => void;
}

export default function ApplicationsBanner({ onApply }: ApplicationsBannerProps) {
  return (
    <div id="applications-banner" className="w-full max-w-7xl mx-auto px-4 md:px-8">
      <div className="bg-[#1C1917] border-2 border-[#9A7D3C]/35 rounded-[2.5rem] p-6 md:p-10 text-[#FDF9F7] shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        <div className="space-y-5 text-center lg:text-left">
          <span className="text-[10px] font-mono text-[#C5A869] font-black uppercase tracking-widest block">
            📅 Applications now open
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Applications for 2028 and 2029 are open!
          </h2>
          <p className="font-serif italic text-stone-300 text-sm md:text-base leading-relaxed">
            &ldquo;The harvest is plentiful but the workers are few.&rdquo; Matthew 9:37
          </p>
          <button
            onClick={onApply}
            className="w-full sm:w-auto py-4 px-10 rounded-full bg-[#9A7D3C] hover:bg-[#7D642D] text-white text-xs md:text-sm tracking-[0.2em] uppercase font-bold transition-all shadow-xl cursor-pointer inline-flex items-center justify-center gap-3"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#9A7D3C]/40 bg-[#292523]">
          {APPLICATIONS_VIDEO_URL ? (
            <video
              src={APPLICATIONS_VIDEO_URL}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full border border-[#9A7D3C]/60 flex items-center justify-center text-[#C5A869]">
                <Play className="w-6 h-6" />
              </div>
              <span className="text-[10px] tracking-widest text-white/60 font-bold uppercase">Video coming soon</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
