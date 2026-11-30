'use client';

import React from 'react';

export default function ChairmanMessage() {
  const fellowships = [
    {
      title: 'Pediatric Hepatology',
      subtitle: "King's College Hospital, London (U.K.)",
    },
    {
      title: 'Pediatric Gastroenterology',
      subtitle: 'Harvard University, USA',
    },
    {
      title: 'WHO Fellow',
      subtitle: 'Child Health & Nutrition (USA & Geneva)',
    },
    {
      title: 'Commonwealth Medical Fellow',
      subtitle: 'London (England)',
    },
  ];

  return (
    <section className="py-8 sm:py-14 bg-white relative overflow-hidden" id="about">
      <div className="w-full max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1760px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10 space-y-8 sm:space-y-12">
        
        {/* ========================================================
            PART 1: CARE WITHOUT COMPROMISE (VISION & MISSION)
            ======================================================== */}
        <div className="bg-gradient-to-r from-[#172a34] via-[#0f232e] to-[#791017] rounded-3xl p-6 sm:p-10 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-3xl mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-3 leading-tight tracking-tight">
              Care without Compromise
            </h2>
            <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              With a focus on patient-centered healthcare, medical education and global research, this institution aims to bring together clinical expertise, modern healthcare and empathetic, compassionate service.
            </p>
          </div>

          {/* Vision & Mission Cards Grid */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {/* OUR VISION */}
            <div className="bg-white/10 backdrop-blur-md p-5 sm:p-7 rounded-2xl border border-white/15 shadow-inner flex flex-col justify-start">
              <div className="flex items-center gap-2.5 mb-3 text-emerald-400 font-black text-xs sm:text-sm uppercase tracking-wider">
                <span className="text-base sm:text-xl">👁️</span>
                <span>OUR VISION</span>
              </div>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                To be trusted leader in medical education, research, and patient care and to be known for excellence and compassion
              </p>
            </div>

            {/* OUR MISSION */}
            <div className="bg-white/10 backdrop-blur-md p-5 sm:p-7 rounded-2xl border border-white/15 shadow-inner relative overflow-hidden">
              <div className="flex items-center gap-2.5 mb-3 text-amber-300 font-black text-xs sm:text-sm uppercase tracking-wider">
                <span className="text-base sm:text-xl">🎯</span>
                <span>OUR MISSION</span>
              </div>
              <ul className="text-slate-200 text-xs sm:text-sm leading-relaxed space-y-2 relative z-10">
                <li className="flex items-start gap-2">
                  <span className="text-amber-300 font-bold mt-0.5">•</span>
                  <span>To Educate future doctors with skill, compassion and ethics.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-300 font-bold mt-0.5">•</span>
                  <span>To provide high-quality, patient - centered healthcare for our Community.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-300 font-bold mt-0.5">•</span>
                  <span>To encourage research and innovation that improves medicine and saves lives.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-300 font-bold mt-0.5">•</span>
                  <span>To create a safe, respectful, and supportive environment for learning and healing.</span>
                </li>
              </ul>
              {/* Doctor watermark icon */}
              <div className="absolute -bottom-6 -right-6 text-white/5 text-9xl select-none pointer-events-none">
                🩺
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            PART 2: FOUNDER & CHANCELLOR CARD
            ======================================================== */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Portrait Photo with Dark Border Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-3xl border-6 sm:border-8 border-[#172a34] overflow-hidden shadow-2xl bg-slate-100">
                <img
                  src="/images/resource/Balvir.webp"
                  alt="Prof. (Dr.) Balvir S. Tomar - Founder & Chancellor"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.src = '/images/BST-Chairman.png';
                  }}
                />
              </div>
            </div>

            {/* Right Column: Details & 4 Red Fellowships Badges */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              <div>
                <span className="text-[#c83220] font-black uppercase tracking-widest text-[11px] sm:text-xs block mb-1">
                  FOUNDER &amp; CHANCELLOR
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#172a34] leading-tight">
                  Prof. (Dr.) Balvir S. Tomar
                </h3>
                <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1 leading-snug">
                  MBBS, MD, MCH (USA), FIAP, FICA, FAMS (Vienna), FIAP, FAAP (USA), FICP, FAGE, FIMSA (London)
                </p>
              </div>

              <div className="w-full h-px bg-slate-200 my-1"></div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-justify">
                With a steadfast vision to elevate healthcare to global standards in Jaipur &amp; Rajasthan, combining world-class quaternary clinical infrastructure, affordable community healthcare, and groundbreaking pedagogical research. Dr. B. S. Tomar Institute of Medical Sciences, Research &amp; Hospital in Jagatpura, Jaipur carries forward this mission to deliver 650+ beds, 24/7 Level-1 trauma response, and medical education to Jaipur.
              </p>

              {/* 4 Red Badges (2x2 Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {fellowships.map((f, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#c83220] hover:bg-[#a82415] text-white rounded-2xl p-3.5 shadow-sm transition-all"
                  >
                    <div className="font-black text-xs sm:text-sm leading-snug">{f.title}</div>
                    <div className="text-[11px] text-red-100 font-medium mt-0.5">{f.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            PART 3: DEDICATED MAROON QUOTE CARD
            ======================================================== */}
        <div className="bg-gradient-to-r from-[#660e14] via-[#550b10] to-[#791017] rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-lg border-l-8 border-[#c83220]">
          <div className="space-y-4 text-xs sm:text-sm md:text-base leading-relaxed text-slate-100">
            <p>
              &ldquo;At Dr. B. S. Tomar Institute of Medical Sciences, Research &amp; Hospital, we believe that healthcare is not merely about treating illness; it is about caring for people, restoring hope and improving quality of life. Every patient deserves to be treated with dignity, empathy, respect and access to quality medical care.
            </p>
            <p>
              Our commitment is to build a healthcare institution where clinical expertise, modern technology, medical innovation and compassionate service come together to make a meaningful difference in people&apos;s lives. We strive to maintain high standards of patient care while continuously improving our clinical practices, strengthening our clinical practices and embracing advancements in healthcare.
            </p>
            <p>
              We recognize that trust is the foundation of every doctor-patient relationship. Our doctors, nurses and healthcare professionals work with dedication to ensure that every patient receives effective care, clear guidance and support throughout their healthcare journey.&rdquo;
            </p>
          </div>
          <div className="mt-5 text-right font-black text-amber-300 text-sm sm:text-base tracking-wide">
            — Prof. (Dr.) Balvir S. Tomar
          </div>
        </div>

      </div>
    </section>
  );
}
