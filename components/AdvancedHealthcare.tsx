'use client';

import React from 'react';
import Link from 'next/link';

export default function AdvancedHealthcare() {
  const highlights = [
    'Modern diagnostic and advanced imaging facilities.',
    'Comprehensive medical and surgical care across multiple specialities.',
    'Experienced medical professionals committed to quality care and continuous clinical advancement.',
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#f8fafc] relative overflow-hidden border-b border-slate-200/80">
      {/* Subtle World Map SVG Background Watermark */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.045] flex items-center justify-end"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1000 500"
          className="w-full max-w-5xl h-auto text-slate-600 translate-x-12"
          fill="currentColor"
        >
          {/* Stylized world continents / network arcs silhouette */}
          <path d="M165,95 Q200,70 245,88 T305,120 Q320,145 280,165 T220,185 Q180,175 155,140 Z" />
          <path d="M235,215 Q265,205 285,245 T275,335 Q250,395 230,370 T215,280 Z" />
          <path d="M440,75 Q520,55 615,75 T765,105 Q845,125 830,175 T730,210 Q645,220 570,195 T455,150 Z" />
          <path d="M465,195 Q525,180 565,220 T555,315 Q520,370 485,345 T455,255 Z" />
          <path d="M645,200 Q720,195 765,245 T735,305 Q685,310 645,260 Z" />
          <path d="M775,305 Q835,295 865,345 T825,405 Q775,395 765,345 Z" />
          <circle cx="500" cy="250" r="220" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <ellipse cx="500" cy="250" rx="340" ry="130" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      </div>

      <div className="w-full max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1760px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: 3-Photo Editorial Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
              {/* Left Stack: 2 staggered images */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-md border border-white aspect-[4/3] bg-slate-200">
                  <img
                    src="/images/bst-blood-bank.jpg"
                    alt="Blood Bank & Apheresis Center at Dr. B. S. Tomar Hospital"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-md border border-white aspect-[4/3] w-[85%] ml-auto bg-slate-200">
                  <img
                    src="/images/bst-diagnostic-lab.jpg"
                    alt="Automated Diagnostic Laboratory at Dr. B. S. Tomar Hospital"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right Tall Image: Doctor & Patient Care */}
              <div className="col-span-7">
                <div className="rounded-lg sm:rounded-xl overflow-hidden shadow-lg border border-white h-[270px] sm:h-[360px] md:h-[420px] bg-slate-200">
                  <img
                    src="/images/bst-doctor-consultation.jpg"
                    alt="Clinical Excellence and Patient Care at Dr. B. S. Tomar Hospital"
                    className="w-full h-full object-cover object-[72%_center] hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <span className="text-[#a82415] font-black tracking-wider text-xs sm:text-sm uppercase block">
              ADVANCED HEALTHCARE &amp; GLOBAL STANDARDS
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-[42px] font-black text-[#111827] leading-[1.15] tracking-tight">
              Bringing Excellence in Healthcare Closer to Every Life
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              Dr. B. S. Tomar Institute of Medical Sciences &amp; Research is committed to advancing healthcare through modern medical technology, clinical expertise and compassionate patient care. With a focus on quality, innovation and international healthcare practices, we strive to deliver comprehensive medical services that prioritise patient safety, clinical excellence and better health outcomes.
            </p>

            <ul className="space-y-2 sm:space-y-2.5 pt-1">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm md:text-base font-medium">
                  <span className="text-[#111827] font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/departments"
                className="inline-flex items-center justify-center bg-[#c83220] hover:bg-[#a82415] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                Discover Our Specialities
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
