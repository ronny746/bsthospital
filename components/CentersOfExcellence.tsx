'use client';

import React from 'react';
import {
  AnesthesiaIcon,
  CriticalCareIcon,
  GeneralMedicineIcon,
  GeneralSurgeryIcon,
  OrthopedicIcon,
  ENTIcon,
  DermatologyIcon,
  OphthalmologyIcon,
  GynaecologyIcon,
  PaediatricIcon,
  PsychiatryIcon,
  PhysiotherapyIcon,
} from './DepartmentIcons';

export default function CentersOfExcellence() {
  const departments = [
    {
      name: 'Anesthesia',
      kind: 'SURGICAL CARE',
      description: 'General, regional & local anesthesia for complex surgical interventions & pain management.',
      iconComponent: AnesthesiaIcon,
      iconBg: 'bg-[#e0f2fe] text-[#0284c7] border-[#bae6fd]',
    },
    {
      name: 'Critical Care',
      kind: '24/7 ICU & HDU',
      description: '24/7 Level-1 ICU, HDU, multi-organ failure support & advanced mechanical ventilation.',
      iconComponent: CriticalCareIcon,
      iconBg: 'bg-[#ffe4e6] text-[#e11d48] border-[#fecdd3]',
    },
    {
      name: 'General Medicine',
      kind: 'CLINICAL CARE',
      description: 'Adult internal medicine, metabolic disorders, multi-system illness & preventive care.',
      iconComponent: GeneralMedicineIcon,
      iconBg: 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]',
    },
    {
      name: 'General Surgery',
      kind: 'SURGICAL CARE',
      description: 'Advanced laparoscopic surgery, trauma surgery, hernia, abdominal & GI procedures.',
      iconComponent: GeneralSurgeryIcon,
      iconBg: 'bg-[#f3e8ff] text-[#9333ea] border-[#e9d5ff]',
    },
    {
      name: 'Orthopedic',
      kind: 'BONE & JOINT',
      description: 'Total knee & hip replacement, complex trauma fracture care, arthroscopy & spine surgery.',
      iconComponent: OrthopedicIcon,
      iconBg: 'bg-[#fef3c7] text-[#d97706] border-[#fde68a]',
    },
    {
      name: 'ENT',
      kind: 'EAR, NOSE & THROAT',
      description: 'Microscopic ear surgery, endoscopic sinus surgery, throat & voice clinical care.',
      iconComponent: ENTIcon,
      iconBg: 'bg-[#ccfbf1] text-[#0d9488] border-[#99f6e4]',
    },
    {
      name: 'Dermatology',
      kind: 'SKIN & HAIR CARE',
      description: 'Clinical dermatology, skin disorders, laser therapies & pediatric dermatological care.',
      iconComponent: DermatologyIcon,
      iconBg: 'bg-[#ffedd5] text-[#ea580c] border-[#fed7aa]',
    },
    {
      name: 'Ophthalmology',
      kind: 'EYE CARE & VISION',
      description: 'Comprehensive eye care, cataract microsurgery, glaucoma & refractive screening.',
      iconComponent: OphthalmologyIcon,
      iconBg: 'bg-[#e0f2fe] text-[#0284c7] border-[#bae6fd]',
    },
    {
      name: 'Obs and Gynaecology',
      kind: 'MATERNAL HEALTH',
      description: 'High-risk pregnancy care, painless delivery, laparoscopy & women health.',
      iconComponent: GynaecologyIcon,
      iconBg: 'bg-[#e0e7ff] text-[#4f46e5] border-[#c7d2fe]',
    },
    {
      name: 'Paediatric',
      kind: 'CHILD & NICU',
      description: 'Child health, newborn intensive care NICU/PICU, vaccinations & pediatric nutrition.',
      iconComponent: PaediatricIcon,
      iconBg: 'bg-[#ede9fe] text-[#7c3aed] border-[#ddd6fe]',
    },
    {
      name: 'Psychiatry',
      kind: 'MENTAL WELLNESS',
      description: 'Behavioral health, stress management, counseling, neuropsychiatry & wellness.',
      iconComponent: PsychiatryIcon,
      iconBg: 'bg-[#f1f5f9] text-[#475569] border-[#cbd5e1]',
    },
    {
      name: 'Physiotherapy',
      kind: 'REHAB & MOBILITY',
      description: 'Post-operative rehabilitation, sports injury recovery, neuro-rehab & mobility.',
      iconComponent: PhysiotherapyIcon,
      iconBg: 'bg-[#ecfccb] text-[#65a30d] border-[#d9f99d]',
    },
  ];

  const pillars = [
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: '24/7 Critical Care',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: 'Multidisciplinary Team',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 3v18" />
          <path d="M15 3v18" />
          <path d="M3 9h18" />
          <path d="M3 15h18" />
        </svg>
      ),
      title: 'Advanced Infrastructure',
    },
    {
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      title: 'Comprehensive Follow-up',
    },
  ];

  return (
    <section className="py-8 sm:py-16 md:py-20 bg-slate-50 w-full" id="departments">
      {/* Full width container utilizing screen space */}
      <div className="w-full max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1760px] mx-auto px-2 sm:px-4 lg:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 border-b border-slate-200 pb-4 sm:pb-6 gap-3 sm:gap-4">
          <div className="max-w-2xl">
            <span className="text-[#c83220] font-black tracking-widest text-[11px] sm:text-xs uppercase mb-1 sm:mb-2 block">
              CENTERS OF CLINICAL EXCELLENCE
            </span>
            <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-[#172a34] leading-tight">
              Comprehensive Super-Specialty Departments
            </h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md font-medium">
            35+ clinical departments equipped with modular operation theatres, modern intensive care units, and experienced specialists.
          </p>
        </div>

        {/* 12 Department Cards Grid (3 Rows x 4 Columns per Figma) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 xl:gap-6">
          {departments.map((dept, idx) => {
            const whatsappUrl = `https://wa.me/919216076757?text=${encodeURIComponent(
              `Hello Dr. B. S. Tomar Hospital, I would like to consult with the ${dept.name} department.`
            )}`;
            const Icon = dept.iconComponent;

            return (
              <div 
                key={idx}
                className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Section: Name + Figma Style Circular Medical Vector Icon */}
                <div className="p-4 sm:p-5 flex items-center justify-between bg-white border-b border-slate-100 min-h-[76px]">
                  <h3 className="text-sm sm:text-base font-black text-[#172a34]">
                    {dept.name}
                  </h3>
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center border ${dept.iconBg} shadow-xs shrink-0 transition-transform group-hover:scale-105`}>
                    <Icon className="w-6 h-6" size={26} />
                  </div>
                </div>

                {/* Bottom Section: Navy Blue Box */}
                <div className="p-4 sm:p-5 bg-[#0a3854] text-white flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-cyan-300 font-black tracking-wider text-[10px] sm:text-[11px] uppercase block mb-1.5">
                      {dept.kind}
                    </span>
                    <p className="text-slate-200 text-xs leading-relaxed mb-4">
                      {dept.description}
                    </p>
                  </div>

                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-full bg-white hover:bg-slate-100 text-[#0a3854] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>Book Consultation</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore All Departments Button */}
        <div className="mt-8 sm:mt-12 text-center">
          <a 
            href="/departments" 
            className="inline-flex items-center gap-2 bg-[#0a3854] hover:bg-[#07283d] text-white font-bold text-xs sm:text-sm px-6 sm:px-8 py-2.5 sm:py-3 rounded-md transition-all shadow-md hover:scale-105"
          >
            <span>Explore All Departments</span>
            <span>→</span>
          </a>
        </div>

        {/* 4-Pillars Dark Navy Strip (Per Figma) */}
        <div className="mt-10 sm:mt-14 bg-[#0a2f47] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-700/50">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
            {pillars.map((pillar, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col items-center justify-center p-3 sm:p-4 ${
                  idx % 2 === 1 && 'max-md:border-l max-md:border-white/10'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white mb-2 sm:mb-3 shadow-inner">
                  {pillar.icon}
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
                  {pillar.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
