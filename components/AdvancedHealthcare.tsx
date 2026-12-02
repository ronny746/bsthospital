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
    <section
      className="py-12 sm:py-16 md:py-20 bg-[#f6f8fa] relative overflow-hidden border-b border-slate-200/80"
    >
      {/* Global Network Globe Background Image */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/images/global-network-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-right-bottom opacity-95"
        />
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

            <div className="w-16 h-[3px] bg-[#c83220] rounded-full"></div>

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
